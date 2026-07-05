import { User } from '../../shared/types/auth';
import { USER_ROLES } from '../../shared/constants/roles';
export type { User };

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

class AuthService {
  private static instance: AuthService;
  private tokenKey = 'attf_access_token';
  private refreshTokenKey = 'attf_refresh_token';
  private userKey = 'attf_user';

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  // Store tokens and user data
  public setAuthData(token: { access_token: string; refresh_token: string; token_type: string }, user: User): void {
    localStorage.setItem(this.tokenKey, token.access_token);
    localStorage.setItem(this.refreshTokenKey, token.refresh_token);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  // Clear auth data
  public clearAuthData(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.userKey);
  }

  // Get stored token
  public getAccessToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  // Get stored user
  public getCurrentUser(): User | null {
    const userJson = localStorage.getItem(this.userKey);
    return userJson ? JSON.parse(userJson) : null;
  }

  // Check if user is authenticated
  public isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  // Check if user has specific role
  public hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user ? user.roles.includes(role) : false;
  }

  // Check if user has any of the specified roles
  public hasAnyRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.some(role => user.roles.includes(role)) : false;
  }

  // Login
  async login(credentials: { email: string; password: string }): Promise<{ user: User; tokens: { access_token: string; refresh_token: string; token_type: string } }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      }

      const data = await response.json();
      const tokens = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        token_type: data.token_type
      };

      // Get user info
      const userResponse = await fetch(`${API_BASE_URL}/users/me`, {
        headers: {
          'Authorization': `Bearer ${tokens.access_token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!userResponse.ok) {
        throw new Error('Failed to fetch user info');
      }

      const user = await userResponse.json();
      this.setAuthData(tokens, user);

      return { user, tokens };
    } catch (error) {
      throw error;
    }
  }

  // Register
  async register(userData: { email: string; username: string; password: string; full_name?: string }): Promise<User> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Registration failed');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  // Refresh token
  async refreshToken(): Promise<{ access_token: string; refresh_token: string; token_type: string }> {
    try {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        this.clearAuthData();
        throw new Error('Failed to refresh token');
      }

      const data = await response.json();
      const tokens = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        token_type: data.token_type
      };

      // Update stored tokens
      const user = this.getCurrentUser();
      if (user) {
        this.setAuthData(tokens, user);
      }

      return tokens;
    } catch (error) {
      throw error;
    }
  }

  // Logout
  logout(): void {
    this.clearAuthData();
  }

  // Get authorization header
  getAuthHeaders(): HeadersInit {
    const token = this.getAccessToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
}

export const authService = AuthService.getInstance();
import Layout from '../components/layout';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { authService } from '../lib/auth';
import { useForm } from 'react-hook-form';

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aiApiUrl, setAiApiUrl] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    try {
      if (aiApiUrl.trim()) {
        localStorage.setItem('attf_ai_api_url', aiApiUrl.trim());
      } else {
        localStorage.removeItem('attf_ai_api_url');
      }

      await authService.login({
        email: data.email,
        password: data.password
      });

      // Check if we came from a protected route
      const redirect = router.query.redirect || '/';
      // Prevent redirecting to login page itself
      if (redirect !== '/login' && redirect !== '/register') {
        router.push(redirect);
      } else {
        router.push('/');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Don't have an account yet?
            <a href="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
              Sign up
            </a>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$|$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              name="email"
              autoComplete="email"
              required
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.email ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters'
                }
              })}
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className={`
                block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm
                ring-1 border-inside border-gray-300 placeholder:text-gray-400
                focus:ring-2 focus:ring-inside focus:ring-indigo-600 sm:text-sm sm:leading-6
                ${errors.password ? 'border-red-300 focus:ring-red-500' : ''}
              `}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          <div className="rounded-md border border-gray-200 bg-gray-50 p-3">
            <label htmlFor="aiApiUrl" className="block text-sm font-medium text-gray-700">
              Optional AI API URL
            </label>
            <input
              id="aiApiUrl"
              type="url"
              value={aiApiUrl}
              onChange={(e) => setAiApiUrl(e.target.value)}
              placeholder="https://your-ai-endpoint.example"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            <p className="mt-1 text-xs text-gray-500">
              Leave empty to use the built-in local assistant.
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember_me"
                name="remember_me"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="/forgot-password" className="font-medium text-indigo-600 hover:text-indigo-500">
                Forgot password?
              </a>
            </div>
          </div>

          <div className="flex">
            <button
              type="submit"
              disabled={loading}
              className={`
                group relative w-full flex justify-center py-2 px-4 border border-transparent
                text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                disabled:opacity-50 disabled:cursor-not-allowed
                ${loading ? 'opacity-75' : ''}
              `}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </form>
      </div>
    </Layout>
  );
}
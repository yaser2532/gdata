// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  DATA_SCIENTIST: 'data_scientist',
  VIEWER: 'viewer'
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

// Role descriptions
export const ROLE_DESCRIPTIONS = {
  [USER_ROLES.ADMIN]: 'Administrator with full access',
  [USER_ROLES.DATA_SCIENTIST]: 'Data scientist with experiment and pipeline access',
  [USER_ROLES.VIEWER]: 'Viewer with read-only access'
};
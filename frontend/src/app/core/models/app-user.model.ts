export type UserRole = 'client' | 'admin' | 'super_admin';

export interface AppUser {
  id?: string | number;
  name: string;
  email: string;
  password?: string;
  role?: UserRole;
}

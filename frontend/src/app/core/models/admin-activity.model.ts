export interface AdminActivity {
  id?: string | number;
  adminId: string | number;
  adminEmail: string;
  adminName: string;
  action: string;
  targetType: string;
  targetId?: string;
  details?: string;
  createdAt: string;
}

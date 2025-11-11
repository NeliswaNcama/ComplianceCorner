import type { Role } from '@/types';

export const ROLES: Role[] = [
  {
    key: 'employee',
    label: 'Employee',
    permissions: ['view_own_profile'],
  },
  {
    key: 'manager',
    label: 'Manager',
    permissions: ['view_own_profile', 'view_team_profiles', 'export_team_reports'],
  },
  {
    key: 'head_of_compliance',
    label: 'Head of Compliance',
    permissions: [
      'view_own_profile',
      'view_all_profiles',
      'edit_compliance_data',
      'add_regulations',
      'configure_settings',
      'export_all_reports',
      'view_analytics',
    ],
  },
];

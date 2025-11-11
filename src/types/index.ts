// User Roles
export type RoleKey = 'employee' | 'manager' | 'head_of_compliance';

export interface Role {
  key: RoleKey;
  label: string;
  permissions: string[];
}

// Compliance Status
export type ComplianceStatus = 'compliant' | 'action_required' | 'overdue';

// User/Employee
export interface Employee {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  department: string;
  managerId?: string;
  employeeSince: string;
  status: ComplianceStatus;
  lastUpdated: string;
  isRegulatoryRole: boolean;
  regulatoryType?: 'FAIS' | 'POPIA' | 'AML';
}

// Declarations
export interface Declaration {
  id: string;
  employeeId: string;
  type: string;
  status: 'submitted' | 'pending' | 'expired';
  submittedAt?: string;
  nextDueDate: string;
  documentUrl?: string;
}

// Breaches
export interface Breach {
  id: string;
  employeeId: string;
  type: string;
  status: 'open' | 'under_review' | 'closed';
  reportedDate: string;
  closedDate?: string;
  description: string;
  assignedTo: string;
  outcome?: string;
}

// Training
export interface Training {
  id: string;
  employeeId: string;
  courseName: string;
  status: 'completed' | 'in_progress' | 'overdue' | 'not_started';
  dueDate: string;
  completedDate?: string;
  certificateUrl?: string;
  progress?: number;
}

// CPD Activity
export interface CPDActivity {
  id: string;
  employeeId: string;
  activityName: string;
  hours: number;
  date: string;
  category: string;
}

// Regulatory Requirements
export interface RegulatoryRequirement {
  id: string;
  employeeId: string;
  regulation: 'FAIS' | 'POPIA' | 'AML';
  roleType: string;
  requirements: RequirementItem[];
  overallStatus: ComplianceStatus;
  lastVerified: string;
}

export interface RequirementItem {
  name: string;
  status: ComplianceStatus;
  details: string;
  dueDate?: string;
  documentUrl?: string;
}

// Navigation
export type RouteKey =
  | 'login'
  | 'employee-dashboard'
  | 'manager-dashboard'
  | 'hoc-dashboard'
  | 'hoc-settings'
  | 'employee-profile';

export interface RouteParams {
  employeeId?: string;
  tab?: 'declarations' | 'breaches' | 'training' | 'regulatory';
}

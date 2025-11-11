import type {
  Employee,
  Declaration,
  Breach,
  Training,
  CPDActivity,
  RegulatoryRequirement,
  ComplianceStatus,
} from '@/types';

// Helper function to calculate status
function calculateStatus(items: any[]): ComplianceStatus {
  const hasOverdue = items.some((item) => item.status === 'overdue' || item.status === 'open');
  const hasActionRequired = items.some(
    (item) => item.status === 'in_progress' || item.status === 'under_review' || item.status === 'pending'
  );

  if (hasOverdue) return 'overdue';
  if (hasActionRequired) return 'action_required';
  return 'compliant';
}

// Mock Employees
export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp-001',
    name: 'John Doe',
    email: 'john.doe@absa.co.za',
    role: 'employee',
    department: 'Sales',
    managerId: 'emp-009',
    employeeSince: '2020-01-15',
    status: 'compliant',
    lastUpdated: '2025-01-15',
    isRegulatoryRole: true,
    regulatoryType: 'FAIS',
  },
  {
    id: 'emp-002',
    name: 'Jane Smith',
    email: 'jane.smith@absa.co.za',
    role: 'employee',
    department: 'Operations',
    managerId: 'emp-009',
    employeeSince: '2019-03-20',
    status: 'action_required',
    lastUpdated: '2025-01-10',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-003',
    name: 'Mike Jones',
    email: 'mike.jones@absa.co.za',
    role: 'employee',
    department: 'Sales',
    managerId: 'emp-009',
    employeeSince: '2021-06-10',
    status: 'overdue',
    lastUpdated: '2025-01-02',
    isRegulatoryRole: true,
    regulatoryType: 'FAIS',
  },
  {
    id: 'emp-004',
    name: 'Lisa Brown',
    email: 'lisa.brown@absa.co.za',
    role: 'employee',
    department: 'IT',
    managerId: 'emp-009',
    employeeSince: '2018-09-01',
    status: 'compliant',
    lastUpdated: '2025-01-01',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-005',
    name: 'Tom Wilson',
    email: 'tom.wilson@absa.co.za',
    role: 'employee',
    department: 'Finance',
    managerId: 'emp-009',
    employeeSince: '2020-11-15',
    status: 'action_required',
    lastUpdated: '2024-12-28',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-006',
    name: 'Emma Davis',
    email: 'emma.davis@absa.co.za',
    role: 'employee',
    department: 'HR',
    managerId: 'emp-009',
    employeeSince: '2019-07-20',
    status: 'compliant',
    lastUpdated: '2024-12-20',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-007',
    name: 'Chris Lee',
    email: 'chris.lee@absa.co.za',
    role: 'employee',
    department: 'Marketing',
    managerId: 'emp-009',
    employeeSince: '2021-02-10',
    status: 'compliant',
    lastUpdated: '2024-12-18',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-008',
    name: 'Anna White',
    email: 'anna.white@absa.co.za',
    role: 'employee',
    department: 'Legal',
    managerId: 'emp-009',
    employeeSince: '2017-04-05',
    status: 'compliant',
    lastUpdated: '2024-12-15',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-009',
    name: 'Sarah Smith',
    email: 'sarah.smith@absa.co.za',
    role: 'manager',
    department: 'Sales',
    employeeSince: '2015-05-12',
    status: 'compliant',
    lastUpdated: '2025-01-14',
    isRegulatoryRole: false,
  },
  {
    id: 'emp-010',
    name: 'Alex Johnson',
    email: 'alex.johnson@absa.co.za',
    role: 'head_of_compliance',
    department: 'Compliance',
    employeeSince: '2012-01-10',
    status: 'compliant',
    lastUpdated: '2025-01-15',
    isRegulatoryRole: false,
  },
];

// Mock Declarations
export const MOCK_DECLARATIONS: Declaration[] = [
  {
    id: 'dec-001',
    employeeId: 'emp-001',
    type: 'Conflict of Interest',
    status: 'submitted',
    submittedAt: '2025-01-15',
    nextDueDate: '2026-01-15',
    documentUrl: '/documents/coi-001.pdf',
  },
  {
    id: 'dec-002',
    employeeId: 'emp-001',
    type: 'Gift & Entertainment',
    status: 'submitted',
    submittedAt: '2025-01-01',
    nextDueDate: '2026-01-01',
  },
  {
    id: 'dec-003',
    employeeId: 'emp-001',
    type: 'Outside Business Activities',
    status: 'submitted',
    submittedAt: '2025-01-15',
    nextDueDate: '2026-01-15',
  },
  {
    id: 'dec-004',
    employeeId: 'emp-002',
    type: 'Conflict of Interest',
    status: 'pending',
    nextDueDate: '2025-02-01',
  },
];

// Mock Breaches
export const MOCK_BREACHES: Breach[] = [
  {
    id: 'breach-001',
    employeeId: 'emp-001',
    type: 'Policy Violation',
    status: 'under_review',
    reportedDate: '2025-01-08',
    description: 'Late submission of client report',
    assignedTo: 'Sarah Smith (Manager)',
  },
  {
    id: 'breach-002',
    employeeId: 'emp-001',
    type: 'Administrative Error',
    status: 'closed',
    reportedDate: '2024-11-15',
    closedDate: '2024-11-20',
    description: 'Incorrect data entry in system',
    assignedTo: 'Sarah Smith (Manager)',
    outcome: 'Verbal warning issued',
  },
  {
    id: 'breach-003',
    employeeId: 'emp-002',
    type: 'Policy Violation',
    status: 'open',
    reportedDate: '2025-01-12',
    description: 'Failure to complete mandatory training',
    assignedTo: 'Alex Johnson (HoC)',
  },
];

// Mock Training
export const MOCK_TRAINING: Training[] = [
  {
    id: 'train-001',
    employeeId: 'emp-001',
    courseName: 'Anti-Money Laundering (AML) 2025',
    status: 'overdue',
    dueDate: '2025-01-20',
  },
  {
    id: 'train-002',
    employeeId: 'emp-001',
    courseName: 'POPIA Refresher Course',
    status: 'in_progress',
    dueDate: '2025-01-31',
    progress: 30,
  },
  {
    id: 'train-003',
    employeeId: 'emp-001',
    courseName: 'Code of Conduct 2025',
    status: 'completed',
    dueDate: '2025-01-10',
    completedDate: '2025-01-05',
    certificateUrl: '/certificates/coc-001.pdf',
  },
  {
    id: 'train-004',
    employeeId: 'emp-002',
    courseName: 'Anti-Money Laundering (AML) 2025',
    status: 'overdue',
    dueDate: '2025-01-15',
  },
  {
    id: 'train-005',
    employeeId: 'emp-002',
    courseName: 'Data Privacy Training',
    status: 'in_progress',
    dueDate: '2025-02-28',
    progress: 65,
  },
];

// Mock CPD Activities
export const MOCK_CPD_ACTIVITIES: CPDActivity[] = [
  {
    id: 'cpd-001',
    employeeId: 'emp-001',
    activityName: 'Webinar: Compliance Trends',
    hours: 2,
    date: '2025-01-10',
    category: 'Professional Development',
  },
  {
    id: 'cpd-002',
    employeeId: 'emp-001',
    activityName: 'Workshop: Risk Management',
    hours: 6,
    date: '2025-01-03',
    category: 'Technical Skills',
  },
];

// Mock Regulatory Requirements
export const MOCK_REGULATORY: RegulatoryRequirement[] = [
  {
    id: 'reg-001',
    employeeId: 'emp-001',
    regulation: 'FAIS',
    roleType: 'Key Individual',
    overallStatus: 'compliant',
    lastVerified: '2025-01-15',
    requirements: [
      {
        name: 'Qualifications',
        status: 'compliant',
        details: 'RE5 License - Valid until 31 Dec 2026',
        documentUrl: '/documents/re5-certificate.pdf',
      },
      {
        name: 'CPD Hours (Annual)',
        status: 'action_required',
        details: '8 / 30 hours completed (27%)',
        dueDate: '2025-12-31',
      },
      {
        name: 'Integrity & Honesty Proof',
        status: 'compliant',
        details: 'Criminal Record Check: Clear (15 Jan 2025)',
        dueDate: '2026-01-15',
        documentUrl: '/documents/criminal-check.pdf',
      },
      {
        name: 'Operational Ability',
        status: 'compliant',
        details: 'Last Review: Dec 2024 (Meets Expectations)',
        documentUrl: '/documents/performance-review.pdf',
      },
      {
        name: 'Financial Soundness',
        status: 'compliant',
        details: 'Credit Check: Clear (1 Jan 2025). No adverse findings',
        documentUrl: '/documents/credit-check.pdf',
      },
    ],
  },
  {
    id: 'reg-002',
    employeeId: 'emp-003',
    regulation: 'FAIS',
    roleType: 'Key Individual',
    overallStatus: 'overdue',
    lastVerified: '2024-12-10',
    requirements: [
      {
        name: 'Qualifications',
        status: 'compliant',
        details: 'RE5 License - Valid until 30 Jun 2026',
      },
      {
        name: 'CPD Hours (Annual)',
        status: 'overdue',
        details: '5 / 30 hours completed (17%)',
        dueDate: '2025-12-31',
      },
      {
        name: 'Integrity & Honesty Proof',
        status: 'action_required',
        details: 'Criminal Record Check expires in 30 days',
        dueDate: '2025-02-15',
      },
      {
        name: 'Operational Ability',
        status: 'compliant',
        details: 'Last Review: Nov 2024 (Meets Expectations)',
      },
      {
        name: 'Financial Soundness',
        status: 'compliant',
        details: 'Credit Check: Clear (1 Dec 2024)',
      },
    ],
  },
];

// Helper functions to get data by employee
export function getEmployeeById(id: string): Employee | undefined {
  return MOCK_EMPLOYEES.find((emp) => emp.id === id);
}

export function getDeclarationsByEmployee(employeeId: string): Declaration[] {
  return MOCK_DECLARATIONS.filter((dec) => dec.employeeId === employeeId);
}

export function getBreachesByEmployee(employeeId: string): Breach[] {
  return MOCK_BREACHES.filter((breach) => breach.employeeId === employeeId);
}

export function getTrainingByEmployee(employeeId: string): Training[] {
  return MOCK_TRAINING.filter((training) => training.employeeId === employeeId);
}

export function getCPDByEmployee(employeeId: string): CPDActivity[] {
  return MOCK_CPD_ACTIVITIES.filter((cpd) => cpd.employeeId === employeeId);
}

export function getRegulatoryByEmployee(employeeId: string): RegulatoryRequirement | undefined {
  return MOCK_REGULATORY.find((reg) => reg.employeeId === employeeId);
}

export function getTeamMembers(managerId: string): Employee[] {
  return MOCK_EMPLOYEES.filter((emp) => emp.managerId === managerId);
}

export function getAllEmployeesExceptRole(excludeRole: string): Employee[] {
  return MOCK_EMPLOYEES.filter((emp) => emp.role !== excludeRole);
}

// Current logged-in user (for demo purposes)
export const CURRENT_USER = MOCK_EMPLOYEES[0]; // John Doe (Employee)
export const CURRENT_MANAGER = MOCK_EMPLOYEES[8]; // Sarah Smith (Manager)
export const CURRENT_HOC = MOCK_EMPLOYEES[9]; // Alex Johnson (HoC)

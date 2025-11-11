import React, { useState } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DeclarationForm, type DeclarationFormData } from '@/components/ui/DeclarationForm';
import type { ComplianceStatus } from '@/types';
import {
  CURRENT_USER,
  getDeclarationsByEmployee,
  getBreachesByEmployee,
  getTrainingByEmployee,
  getRegulatoryByEmployee,
} from '@/data/mockData';
import { FileText, AlertTriangle, GraduationCap, Shield } from 'lucide-react';

export default function EmployeeDashboard() {
  const { navigateTo } = useNavigation();
  const [showDeclarationForm, setShowDeclarationForm] = useState(false);

  const handleDeclarationSubmit = (data: DeclarationFormData) => {
    console.log('Declaration submitted:', data);
    alert(
      `Declaration Submitted Successfully!\n\nTitle: ${data.title}\nDate: ${data.date}\nFiles: ${data.files.length}\n\nYour declaration has been submitted and will be reviewed by the compliance team.`
    );
  };

  const declarations = getDeclarationsByEmployee(CURRENT_USER.id);
  const breaches = getBreachesByEmployee(CURRENT_USER.id);
  const training = getTrainingByEmployee(CURRENT_USER.id);
  const regulatory = getRegulatoryByEmployee(CURRENT_USER.id);

  const declarationsStatus = declarations.some((d) => d.status === 'pending')
    ? 'action_required'
    : 'compliant';
  const breachesStatus = breaches.some((b) => b.status === 'open') ? 'overdue' : 'compliant';
  const trainingStatus = training.some((t) => t.status === 'overdue')
    ? 'overdue'
    : training.some((t) => t.status === 'in_progress')
    ? 'action_required'
    : 'compliant';
  const regulatoryStatus = regulatory?.overallStatus || 'compliant';

  const stats: Array<{
    id: string;
    title: string;
    icon: JSX.Element;
    status: ComplianceStatus;
    count: number;
    message: string;
    onClick: () => void;
  }> = [
    {
      id: 'declarations',
      title: 'Declarations',
      icon: <FileText className="w-6 h-6" />,
      status: declarationsStatus as ComplianceStatus,
      count: declarations.length,
      message:
        declarationsStatus === 'compliant' ? 'Up to date' : `${declarations.filter((d) => d.status === 'pending').length} pending`,
      onClick: () => navigateTo('employee-profile', { employeeId: CURRENT_USER.id, tab: 'declarations' }),
    },
    {
      id: 'breaches',
      title: 'Breaches',
      icon: <AlertTriangle className="w-6 h-6" />,
      status: breachesStatus,
      count: breaches.filter((b) => b.status !== 'closed').length,
      message: breaches.filter((b) => b.status !== 'closed').length > 0 ? 'Open issues' : 'No issues',
      onClick: () => navigateTo('employee-profile', { employeeId: CURRENT_USER.id, tab: 'breaches' }),
    },
    {
      id: 'training',
      title: 'Training',
      icon: <GraduationCap className="w-6 h-6" />,
      status: trainingStatus,
      count: training.filter((t) => t.status === 'overdue').length,
      message:
        training.filter((t) => t.status === 'overdue').length > 0
          ? `${training.filter((t) => t.status === 'overdue').length} overdue`
          : 'On track',
      onClick: () => navigateTo('employee-profile', { employeeId: CURRENT_USER.id, tab: 'training' }),
    },
    {
      id: 'regulatory',
      title: 'Regulatory',
      icon: <Shield className="w-6 h-6" />,
      status: regulatoryStatus,
      count: 0,
      message: CURRENT_USER.isRegulatoryRole ? `${CURRENT_USER.regulatoryType}: Current` : 'N/A',
      onClick: () => navigateTo('employee-profile', { employeeId: CURRENT_USER.id, tab: 'regulatory' }),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Compliance Overview</h1>
        <p className="mt-2 text-gray-600">Welcome back, {CURRENT_USER.name}</p>
      </div>

      {/* Overall Status */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Overall Status</h2>
              <p className="text-sm text-gray-600 mt-1">Last updated: {CURRENT_USER.lastUpdated}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusIndicator status={CURRENT_USER.status} size="lg" />
              <Badge status={CURRENT_USER.status} variant="outline">
                {CURRENT_USER.status === 'compliant' && 'Compliant'}
                {CURRENT_USER.status === 'action_required' && 'Action Required'}
                {CURRENT_USER.status === 'overdue' && 'Overdue'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card
            key={stat.id}
            className="bg-gradient-to-br from-absa-red via-absa-red-bright to-absa-orange border-2 border-white/30 hover:shadow-2xl hover:scale-105 transition-all duration-200 cursor-pointer"
            onClick={stat.onClick}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                  {React.cloneElement(stat.icon, { className: 'w-6 h-6 text-white' })}
                </div>
                <StatusIndicator status={stat.status} size="md" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1 drop-shadow">{stat.title}</h3>
              <p className="text-sm text-white/90 font-semibold">{stat.message}</p>
              <Button variant="secondary" className="mt-4 w-full text-sm bg-white text-absa-red hover:bg-gray-100 font-bold">
                View Details →
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="secondary"
              onClick={() => setShowDeclarationForm(true)}
            >
              📄 Submit Declaration
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigateTo('employee-profile', { employeeId: CURRENT_USER.id, tab: 'training' })}
            >
              🎓 View Training
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigateTo('employee-profile', { employeeId: CURRENT_USER.id, tab: 'regulatory' })}
            >
              🏛 Regulatory Status
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Declaration Form Modal */}
      {showDeclarationForm && (
        <DeclarationForm
          onClose={() => setShowDeclarationForm(false)}
          onSubmit={handleDeclarationSubmit}
        />
      )}
    </div>
  );
}

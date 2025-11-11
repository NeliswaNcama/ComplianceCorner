import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigation } from '@/contexts/NavigationContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Users, Shield } from 'lucide-react';
import type { RoleKey } from '@/types';

export default function LoginScreen() {
  const { login } = useAuth();
  const { navigateTo } = useNavigation();

  const handleRoleSelect = (role: RoleKey) => {
    login(role);

    // Navigate to appropriate dashboard
    if (role === 'employee') {
      navigateTo('employee-dashboard');
    } else if (role === 'manager') {
      navigateTo('manager-dashboard');
    } else if (role === 'head_of_compliance') {
      navigateTo('hoc-dashboard');
    }
  };

  const roles = [
    {
      key: 'employee' as RoleKey,
      title: 'Employee',
      description: 'View your personal compliance status',
      icon: <User className="w-12 h-12 text-white" />,
      color: 'border-blue-200 hover:border-absa-red',
    },
    {
      key: 'manager' as RoleKey,
      title: 'Manager',
      description: 'View and manage your team',
      icon: <Users className="w-12 h-12 text-white" />,
      color: 'border-green-200 hover:border-absa-red',
    },
    {
      key: 'head_of_compliance' as RoleKey,
      title: 'Head of Compliance',
      description: 'Organization-wide compliance oversight',
      icon: <Shield className="w-12 h-12 text-white" />,
      color: 'border-purple-200 hover:border-absa-red',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-absa-red via-absa-red-bright to-absa-orange flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-lg break-words px-2">
            ComplianceCorner
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white font-semibold drop-shadow px-2">Interactive Demo - Select a Role to Continue</p>
          <div className="mt-6 inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-6 py-3">
            <p className="text-sm text-white font-medium">
              💡 This is a demo. Click any role to explore the system from that perspective.
            </p>
          </div>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role) => (
            <Card
              key={role.key}
              className="border-2 border-white/30 bg-gradient-to-br from-absa-red/90 via-absa-red-bright/90 to-absa-red/80 backdrop-blur-sm transition-all duration-200 cursor-pointer hover:shadow-2xl hover:scale-105 hover:border-white/50"
              onClick={() => handleRoleSelect(role.key)}
            >
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
                    {role.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 drop-shadow">{role.title}</h3>
                <p className="text-white/90 mb-6 font-medium">{role.description}</p>
                <Button variant="secondary" className="w-full bg-white text-absa-red hover:bg-gray-100 font-bold shadow-lg">
                  Login as {role.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

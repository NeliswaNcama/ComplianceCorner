import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigation } from '@/contexts/NavigationContext';
import { LogOut, User } from 'lucide-react';
import { ROLES } from '@/constants/roles';

export default function TopNav() {
  const { activeRole, logout } = useAuth();
  const { navigateTo } = useNavigation();

  const role = ROLES.find((r) => r.key === activeRole);

  const handleLogout = () => {
    logout();
    navigateTo('login');
  };

  const handleLogoClick = () => {
    if (activeRole === 'employee') {
      navigateTo('employee-dashboard');
    } else if (activeRole === 'manager') {
      navigateTo('manager-dashboard');
    } else if (activeRole === 'head_of_compliance') {
      navigateTo('hoc-dashboard');
    }
  };

  return (
    <header className="bg-absa-red shadow-absa sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={handleLogoClick}
              className="text-white font-bold text-xl hover:text-gray-100 transition-colors"
            >
              ComplianceCorner
            </button>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white">
              <User className="w-5 h-5" />
              <div className="text-sm">
                <div className="font-medium">{role?.label}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-white hover:bg-absa-red-bright rounded-lg transition-colors text-sm"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

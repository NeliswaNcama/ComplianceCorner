import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useNavigation } from '@/contexts/NavigationContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { ROLES } from '@/constants/roles';
import { X } from 'lucide-react';
import type { RoleKey } from '@/types';

export default function RoleSwitcher() {
  const { activeRole, setActiveRole } = useAuth();
  const { roleSwitcherOpen, setRoleSwitcherOpen } = useAppState();
  const { navigateTo } = useNavigation();

  const currentRole = ROLES.find((r) => r.key === activeRole);

  const handleRoleChange = (newRole: RoleKey) => {
    setActiveRole(newRole);

    // Navigate to appropriate dashboard
    if (newRole === 'employee') {
      navigateTo('employee-dashboard');
    } else if (newRole === 'manager') {
      navigateTo('manager-dashboard');
    } else if (newRole === 'head_of_compliance') {
      navigateTo('hoc-dashboard');
    }

    setTimeout(() => setRoleSwitcherOpen(false), 100);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setRoleSwitcherOpen(true)}
        className="role-switcher"
        title="Switch Role"
      >
        Role: {currentRole?.label}
      </button>

      {/* Side Panel */}
      <Sheet open={roleSwitcherOpen} onOpenChange={setRoleSwitcherOpen}>
        <SheetContent side="right">
          <SheetHeader>
            <div className="flex items-center justify-between">
              <SheetTitle>Switch Role</SheetTitle>
              <button
                onClick={() => setRoleSwitcherOpen(false)}
                className="rounded-full p-1 hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </SheetHeader>

          <div className="mt-6 space-y-3">
            <p className="text-sm text-gray-600 mb-4">
              Select a role to switch your view:
            </p>

            {ROLES.map((role) => (
              <button
                key={role.key}
                onClick={() => handleRoleChange(role.key)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  activeRole === role.key
                    ? 'border-absa-red bg-red-50'
                    : 'border-gray-200 hover:border-absa-red hover:bg-gray-50'
                }`}
              >
                <div className="font-semibold text-gray-900">{role.label}</div>
                {activeRole === role.key && (
                  <div className="text-xs text-absa-red mt-1">✓ Current Role</div>
                )}
              </button>
            ))}

            <div className="pt-4 text-xs text-gray-500 border-t">
              💡 Role switching is for demo purposes only. In production, roles are assigned based
              on user authentication.
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

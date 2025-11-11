import React, { useState } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SendReminderModal, type ReminderData } from '@/components/ui/SendReminderModal';
import { CURRENT_MANAGER, getTeamMembers } from '@/data/mockData';
import { Search, Download, Eye, Bell } from 'lucide-react';
import type { Employee } from '@/types';

export default function ManagerDashboard() {
  const { navigateTo } = useNavigation();
  const [searchTerm, setSearchTerm] = useState('');
  const [reminderEmployee, setReminderEmployee] = useState<Employee | null>(null);

  const teamMembers = getTeamMembers(CURRENT_MANAGER.id);

  const filteredTeam = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const compliantCount = teamMembers.filter((m) => m.status === 'compliant').length;
  const actionRequiredCount = teamMembers.filter((m) => m.status === 'action_required').length;
  const overdueCount = teamMembers.filter((m) => m.status === 'overdue').length;

  const handleExport = () => {
    alert('Exporting team report to PDF...\n\nIn production, this would download a comprehensive compliance report for all team members.');
  };

  const handleSendReminder = (data: ReminderData) => {
    console.log('Reminder sent:', data);
    alert(
      `Reminder Sent Successfully!\n\nTo: ${data.employeeName}\nType: ${data.reminderType}\n\nThe employee will receive an email notification shortly.`
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Team</h1>
        <p className="mt-2 text-gray-600">
          {teamMembers.length} team members
        </p>
      </div>

      {/* Export Button */}
      <div className="mb-6">
        <Button onClick={handleExport} variant="secondary">
          <Download className="w-4 h-4 mr-2" />
          Export Team Report
        </Button>
      </div>

      {/* Team Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Compliant</p>
                <p className="text-3xl font-bold text-status-success">{compliantCount}</p>
              </div>
              <StatusIndicator status="compliant" size="lg" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Action Required</p>
                <p className="text-3xl font-bold text-orange-600">{actionRequiredCount}</p>
              </div>
              <StatusIndicator status="action_required" size="lg" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overdue</p>
                <p className="text-3xl font-bold text-status-error">{overdueCount}</p>
              </div>
              <StatusIndicator status="overdue" size="lg" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
            />
          </div>
        </CardContent>
      </Card>

      {/* Team Members Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-absa-red via-absa-red-bright to-absa-red">
                <tr>
                  <th className="text-left py-4 px-4 font-bold text-white">Status</th>
                  <th className="text-left py-4 px-4 font-bold text-white">Name</th>
                  <th className="text-left py-4 px-4 font-bold text-white">Department</th>
                  <th className="text-left py-4 px-4 font-bold text-white">Last Updated</th>
                  <th className="text-right py-4 px-4 font-bold text-white">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeam.map((member) => (
                  <tr
                    key={member.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <StatusIndicator status={member.status} size="md" />
                        <Badge status={member.status} variant="outline">
                          {member.status === 'compliant' && 'Compliant'}
                          {member.status === 'action_required' && 'Action Required'}
                          {member.status === 'overdue' && 'Overdue'}
                        </Badge>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{member.name}</div>
                        <div className="text-sm text-gray-500">{member.email}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{member.department}</td>
                    <td className="py-3 px-4 text-gray-700">{member.lastUpdated}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex gap-2 justify-end">
                        {member.status !== 'compliant' && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={(e) => {
                              e.stopPropagation();
                              setReminderEmployee(member);
                            }}
                            className="bg-orange-100 text-orange-700 hover:bg-orange-200"
                          >
                            <Bell className="w-4 h-4 mr-1" />
                            Remind
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => navigateTo('employee-profile', { employeeId: member.id })}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTeam.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No team members found matching "{searchTerm}"
            </div>
          )}
        </CardContent>
      </Card>

      {/* Send Reminder Modal */}
      {reminderEmployee && (
        <SendReminderModal
          employee={reminderEmployee}
          onClose={() => setReminderEmployee(null)}
          onSend={handleSendReminder}
        />
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MOCK_EMPLOYEES, MOCK_BREACHES, MOCK_TRAINING } from '@/data/mockData';
import { Search, Download, Eye, AlertCircle, Settings } from 'lucide-react';

export default function HoCDashboard() {
  const { navigateTo } = useNavigation();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter out HoC and Manager roles from employee list
  const allEmployees = MOCK_EMPLOYEES.filter(
    (emp) => emp.role !== 'head_of_compliance'
  );

  const filteredEmployees = allEmployees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalEmployees = allEmployees.length;
  const compliantCount = allEmployees.filter((e) => e.status === 'compliant').length;
  const actionRequiredCount = allEmployees.filter((e) => e.status === 'action_required').length;
  const overdueCount = allEmployees.filter((e) => e.status === 'overdue').length;

  const overdueTraining = MOCK_TRAINING.filter((t) => t.status === 'overdue').length;
  const openBreaches = MOCK_BREACHES.filter((b) => b.status !== 'closed').length;

  const compliantPercentage = Math.round((compliantCount / totalEmployees) * 100);
  const actionPercentage = Math.round((actionRequiredCount / totalEmployees) * 100);
  const overduePercentage = Math.round((overdueCount / totalEmployees) * 100);

  const handleExport = () => {
    alert(
      'Exporting organization-wide compliance report to PDF...\n\nIn production, this would download a comprehensive report with all employees, trends, and analytics.'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Organization Compliance Overview</h1>
          <p className="mt-2 text-gray-600">Monitoring {totalEmployees} employees</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => navigateTo('hoc-settings')} variant="secondary">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button onClick={handleExport} variant="primary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Organization Stats */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Compliance Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusIndicator status="compliant" size="md" />
                <span className="text-sm font-medium text-gray-700">Compliant</span>
              </div>
              <div className="text-3xl font-bold text-status-success">{compliantCount}</div>
              <div className="text-sm text-gray-600">({compliantPercentage}%)</div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusIndicator status="action_required" size="md" />
                <span className="text-sm font-medium text-gray-700">Action Required</span>
              </div>
              <div className="text-3xl font-bold text-orange-600">{actionRequiredCount}</div>
              <div className="text-sm text-gray-600">({actionPercentage}%)</div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusIndicator status="overdue" size="md" />
                <span className="text-sm font-medium text-gray-700">Overdue</span>
              </div>
              <div className="text-3xl font-bold text-status-error">{overdueCount}</div>
              <div className="text-sm text-gray-600">({overduePercentage}%)</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <span className="text-sm text-orange-800">
                {overdueTraining} employees with overdue training
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-blue-800">
                {openBreaches} new breach reports awaiting review
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
            />
          </div>
        </CardContent>
      </Card>

      {/* All Employees Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Employees</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-absa-red via-absa-red-bright to-absa-red">
                <tr>
                  <th className="text-left py-4 px-4 font-bold text-white">Name</th>
                  <th className="text-left py-4 px-4 font-bold text-white">Department</th>
                  <th className="text-left py-4 px-4 font-bold text-white">Role Status</th>
                  <th className="text-left py-4 px-4 font-bold text-white">Last Update</th>
                  <th className="text-right py-4 px-4 font-bold text-white">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.slice(0, 10).map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{employee.name}</div>
                        <div className="text-sm text-gray-500">{employee.email}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{employee.department}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <StatusIndicator status={employee.status} size="md" />
                        {employee.isRegulatoryRole && (
                          <Badge variant="outline">
                            {employee.regulatoryType}
                          </Badge>
                        )}
                        <Badge status={employee.status} variant="outline">
                          {employee.status === 'compliant' && 'Compliant'}
                          {employee.status === 'action_required' && 'Action'}
                          {employee.status === 'overdue' && 'Overdue'}
                        </Badge>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{employee.lastUpdated}</td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => navigateTo('employee-profile', { employeeId: employee.id })}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No employees found matching "{searchTerm}"
            </div>
          )}

          {filteredEmployees.length > 10 && (
            <div className="mt-4 text-center text-sm text-gray-500">
              Showing 10 of {filteredEmployees.length} employees
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

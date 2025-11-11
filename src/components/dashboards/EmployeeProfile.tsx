import React, { useState } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import {
  getEmployeeById,
  getDeclarationsByEmployee,
  getBreachesByEmployee,
  getTrainingByEmployee,
  getCPDByEmployee,
  getRegulatoryByEmployee,
} from '@/data/mockData';
import { ArrowLeft, FileText, AlertTriangle, GraduationCap, Shield, Download, ExternalLink } from 'lucide-react';

export default function EmployeeProfile() {
  const { routeParams, goBack } = useNavigation();
  const { hasPermission } = useAuth();
  const employeeId = routeParams.employeeId || 'emp-001';
  const [activeTab, setActiveTab] = useState(routeParams.tab || 'declarations');

  const employee = getEmployeeById(employeeId);
  const declarations = getDeclarationsByEmployee(employeeId);
  const breaches = getBreachesByEmployee(employeeId);
  const training = getTrainingByEmployee(employeeId);
  const cpdActivities = getCPDByEmployee(employeeId);
  const regulatory = getRegulatoryByEmployee(employeeId);

  const canEdit = hasPermission('edit_compliance_data');

  if (!employee) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Employee Not Found</h2>
          <Button className="mt-4" onClick={goBack}>
                Go Back
          </Button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'declarations', label: 'Declarations', icon: '📄' },
    { id: 'breaches', label: 'Breaches', icon: '⚠️' },
    { id: 'training', label: 'Training', icon: '🎓' },
    { id: 'regulatory', label: 'Regulatory', icon: '🏛' },
  ];

  const totalCPDHours = cpdActivities.reduce((sum, activity) => sum + activity.hours, 0);
  const requiredCPDHours = 30;
  const cpdProgress = Math.round((totalCPDHours / requiredCPDHours) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={goBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      {/* Employee Header */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
              <p className="text-gray-600 mt-1">
                {employee.department} | Employee Since: {employee.employeeSince} | ID: {employee.id}
              </p>
              {employee.isRegulatoryRole && (
                <div className="mt-2">
                  <Badge variant="outline">
                    {employee.regulatoryType} - Key Individual
                  </Badge>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <StatusIndicator status={employee.status} size="lg" />
              <Badge status={employee.status}>
                {employee.status === 'compliant' && 'Compliant'}
                {employee.status === 'action_required' && 'Action Required'}
                {employee.status === 'overdue' && 'Overdue'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={(tabId) => setActiveTab(tabId as typeof activeTab)}>
        {/* DECLARATIONS TAB */}
        {activeTab === 'declarations' && (
          <div className="space-y-4">
            {declarations.map((declaration) => (
              <Card key={declaration.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{declaration.type}</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p>
                          Status:{' '}
                          <Badge status={declaration.status === 'submitted' ? 'compliant' : 'action_required'}>
                            {declaration.status === 'submitted' ? 'Submitted' : 'Pending'}
                          </Badge>
                        </p>
                        {declaration.submittedAt && <p>Submitted: {declaration.submittedAt}</p>}
                        <p>Next Due: {declaration.nextDueDate}</p>
                      </div>
                    </div>
                    {declaration.documentUrl && (
                      <Button size="sm" variant="ghost">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        View Document
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            {canEdit && (
              <Button variant="primary" className="mt-4">
                + Add Declaration
              </Button>
            )}
          </div>
        )}

        {/* BREACHES TAB */}
        {activeTab === 'breaches' && (
          <div className="space-y-4">
            {breaches.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center text-gray-500">
                  No breaches on record
                </CardContent>
              </Card>
            ) : (
              breaches.map((breach) => (
                <Card key={breach.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {breach.status === 'open' ? '⚠️' : breach.status === 'under_review' ? '⚠️' : '✅'} {breach.type}
                        </h3>
                        <Badge
                          status={
                            breach.status === 'closed' ? 'compliant' : breach.status === 'open' ? 'overdue' : 'action_required'
                          }
                        >
                          {breach.status === 'open' && 'Open'}
                          {breach.status === 'under_review' && 'Under Review'}
                          {breach.status === 'closed' && 'Closed'}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        <strong>Description:</strong> {breach.description}
                      </p>
                      <p>
                        <strong>Reported:</strong> {breach.reportedDate}
                      </p>
                      {breach.closedDate && (
                        <p>
                          <strong>Closed:</strong> {breach.closedDate}
                        </p>
                      )}
                      <p>
                        <strong>Assigned To:</strong> {breach.assignedTo}
                      </p>
                      {breach.outcome && (
                        <p>
                          <strong>Outcome:</strong> {breach.outcome}
                        </p>
                      )}
                    </div>
                    {canEdit && breach.status !== 'closed' && (
                      <div className="mt-4 flex gap-2">
                        <Button size="sm" variant="secondary">
                          Add Note
                        </Button>
                        <Button size="sm" variant="ghost">
                          View Full Details
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
            {canEdit && (
              <Button variant="primary" className="mt-4">
                + Log New Breach
              </Button>
            )}
          </div>
        )}

        {/* TRAINING TAB */}
        {activeTab === 'training' && (
          <div className="space-y-6">
            {/* Mandatory Training */}
            <Card>
              <CardHeader>
                <CardTitle>Mandatory Training</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {training.map((course) => (
                    <div key={course.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-2">
                            {course.status === 'completed' ? '✅' : course.status === 'overdue' ? '❌' : '⚠️'}{' '}
                            {course.courseName}
                          </h4>
                          <div className="space-y-1 text-sm">
                            <div>
                              Status:{' '}
                              <Badge
                                status={
                                  course.status === 'completed'
                                    ? 'compliant'
                                    : course.status === 'overdue'
                                    ? 'overdue'
                                    : 'action_required'
                                }
                              >
                                {course.status === 'completed' && 'Completed'}
                                {course.status === 'overdue' && 'OVERDUE'}
                                {course.status === 'in_progress' && 'In Progress'}
                                {course.status === 'not_started' && 'Not Started'}
                              </Badge>
                            </div>
                            <div className="text-gray-600">
                              Due: {course.dueDate}
                              {course.completedDate && ` | Completed: ${course.completedDate}`}
                            </div>
                            {course.progress !== undefined && (
                              <div className="mt-2">
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-absa-red h-2 rounded-full"
                                    style={{ width: `${course.progress}%` }}
                                  ></div>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">{course.progress}% complete</div>
                              </div>
                            )}
                          </div>
                        </div>
                        {course.certificateUrl && (
                          <Button size="sm" variant="ghost">
                            <Download className="w-4 h-4 mr-1" />
                            Certificate
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CPD Section */}
            <Card>
              <CardHeader>
                <CardTitle>CPD (Continuous Professional Development)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">2025 Progress</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {totalCPDHours} / {requiredCPDHours} hours required
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-absa-gold h-3 rounded-full transition-all"
                      style={{ width: `${cpdProgress}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{cpdProgress}%</div>
                </div>

                <h4 className="font-semibold text-gray-900 mb-3">Recent Activities</h4>
                <div className="space-y-3">
                  {cpdActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{activity.activityName}</div>
                        <div className="text-sm text-gray-600">
                          {activity.category} | {activity.date}
                        </div>
                      </div>
                      <div className="text-lg font-semibold text-absa-red">{activity.hours}h</div>
                    </div>
                  ))}
                </div>

                {canEdit && (
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="secondary">
                      Add CPD Activity
                    </Button>
                    <Button size="sm" variant="ghost">
                      View Full Log
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {canEdit && (
              <Button variant="primary">+ Assign Training</Button>
            )}
          </div>
        )}

        {/* REGULATORY TAB */}
        {activeTab === 'regulatory' && (
          <div className="space-y-6">
            {employee.isRegulatoryRole && regulatory ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      📋 {regulatory.regulation} - {regulatory.roleType}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-900">Overall FAIS Compliance:</span>
                        <Badge status={regulatory.overallStatus} variant="outline">
                          {regulatory.overallStatus === 'compliant' && '✅ COMPLIANT'}
                          {regulatory.overallStatus === 'action_required' && '⚠️ ACTION REQUIRED'}
                          {regulatory.overallStatus === 'overdue' && '❌ NON-COMPLIANT'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Last Verified: {regulatory.lastVerified}</p>
                    </div>

                    <h4 className="font-semibold text-gray-900 mb-4">Fit & Proper Requirements</h4>
                    <div className="space-y-4">
                      {regulatory.requirements.map((req, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <StatusIndicator status={req.status} size="md" />
                              <h5 className="font-semibold text-gray-900">{req.name}</h5>
                            </div>
                          </div>
                          <p className="text-sm text-gray-700 mb-1">{req.details}</p>
                          {req.dueDate && (
                            <p className="text-sm text-gray-500">
                              {req.status === 'overdue' ? 'Due' : 'Next Due'}: {req.dueDate}
                            </p>
                          )}
                          {req.documentUrl && (
                            <Button size="sm" variant="ghost" className="mt-2">
                              <ExternalLink className="w-4 h-4 mr-1" />
                              View Document
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>📋 Other Regulatory Frameworks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-900">POPIA</span>
                        <Badge status="compliant">✅ Compliant</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-900">AML/CFT</span>
                        <Badge status="compliant">✅ Compliant</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {canEdit && (
                  <div className="flex gap-2">
                    <Button variant="primary">+ Add Regulation</Button>
                    <Button variant="secondary">✏️ Edit Checklist</Button>
                    <Button variant="secondary">🔔 Set Reminder</Button>
                  </div>
                )}
              </>
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-gray-500">
                  <p>This employee does not have a designated regulatory role.</p>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </Tabs>
    </div>
  );
}

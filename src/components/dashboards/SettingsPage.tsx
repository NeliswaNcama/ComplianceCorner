import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';

interface RegulatoryFramework {
  id: string;
  name: string;
  description: string;
  active: boolean;
  checklist: string[];
}

export default function SettingsPage() {
  const [regulations, setRegulations] = useState<RegulatoryFramework[]>([
    {
      id: 'fais',
      name: 'FAIS',
      description: 'Financial Advisory & Intermediary Services',
      active: true,
      checklist: [
        'RE5 License - Valid until expiry',
        'CPD Hours (30 hours annually)',
        'Integrity & Honesty Proof',
        'Operational Ability',
        'Financial Soundness',
      ],
    },
    {
      id: 'popia',
      name: 'POPIA',
      description: 'Protection of Personal Information Act',
      active: true,
      checklist: [
        'Data Protection Training',
        'Consent Management',
        'Data Security Measures',
        'Privacy Policy Acknowledgment',
      ],
    },
    {
      id: 'aml',
      name: 'AML/CFT',
      description: 'Anti-Money Laundering / Counter Financing of Terrorism',
      active: true,
      checklist: [
        'AML Training Completion',
        'KYC Documentation',
        'Transaction Monitoring',
        'Suspicious Activity Reporting',
      ],
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRegulation, setNewRegulation] = useState({
    name: '',
    description: '',
    checklist: [''],
  });

  const [notificationSettings, setNotificationSettings] = useState({
    cpdHours: 14,
    training: 7,
    declarations: 30,
    certificates: 60,
  });

  const handleAddRegulation = () => {
    if (newRegulation.name && newRegulation.description) {
      const newReg: RegulatoryFramework = {
        id: newRegulation.name.toLowerCase().replace(/\s+/g, '-'),
        name: newRegulation.name,
        description: newRegulation.description,
        active: true,
        checklist: newRegulation.checklist.filter((item) => item.trim() !== ''),
      };
      setRegulations([...regulations, newReg]);
      setNewRegulation({ name: '', description: '', checklist: [''] });
      setShowAddForm(false);
      alert(`Regulatory framework "${newReg.name}" added successfully!`);
    }
  };

  const handleDeleteRegulation = (id: string) => {
    if (confirm('Are you sure you want to delete this regulatory framework?')) {
      setRegulations(regulations.filter((reg) => reg.id !== id));
      alert('Regulatory framework deleted successfully!');
    }
  };

  const handleSaveNotifications = () => {
    alert(
      `Notification settings saved!\n\nCPD Hours: ${notificationSettings.cpdHours} days\nTraining: ${notificationSettings.training} days\nDeclarations: ${notificationSettings.declarations} days\nCertificates: ${notificationSettings.certificates} days`
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">System Configuration</h1>
        <p className="mt-2 text-gray-600">Manage regulatory frameworks and notification settings</p>
      </div>

      {/* Regulatory Frameworks */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Regulatory Frameworks</CardTitle>
            <Button onClick={() => setShowAddForm(!showAddForm)} variant="primary">
              <Plus className="w-4 h-4 mr-2" />
              Add New Regulation
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Add New Form */}
          {showAddForm && (
            <div className="mb-6 p-6 bg-gray-50 rounded-lg border-2 border-absa-red">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Regulatory Framework</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Framework Name
                  </label>
                  <input
                    type="text"
                    value={newRegulation.name}
                    onChange={(e) => setNewRegulation({ ...newRegulation, name: e.target.value })}
                    placeholder="e.g., FICA"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    value={newRegulation.description}
                    onChange={(e) => setNewRegulation({ ...newRegulation, description: e.target.value })}
                    placeholder="e.g., Financial Intelligence Centre Act"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Checklist Items
                  </label>
                  {newRegulation.checklist.map((item, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const newChecklist = [...newRegulation.checklist];
                          newChecklist[index] = e.target.value;
                          setNewRegulation({ ...newRegulation, checklist: newChecklist });
                        }}
                        placeholder="Checklist item..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                      />
                      {index === newRegulation.checklist.length - 1 && (
                        <Button
                          onClick={() =>
                            setNewRegulation({
                              ...newRegulation,
                              checklist: [...newRegulation.checklist, ''],
                            })
                          }
                          variant="secondary"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button onClick={handleAddRegulation} variant="primary">
                    <Save className="w-4 h-4 mr-2" />
                    Save Framework
                  </Button>
                  <Button
                    onClick={() => {
                      setShowAddForm(false);
                      setNewRegulation({ name: '', description: '', checklist: [''] });
                    }}
                    variant="ghost"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Existing Regulations */}
          <div className="space-y-4">
            {regulations.map((regulation) => (
              <div
                key={regulation.id}
                className="p-6 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{regulation.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{regulation.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => alert(`Edit functionality for ${regulation.name}`)}
                    >
                      <Edit2 className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteRegulation(regulation.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>

                {/* Checklist */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Compliance Checklist:</p>
                  <ul className="space-y-1">
                    {regulation.checklist.map((item, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-absa-red mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-6">
            Configure how many days before a deadline employees should receive reminder notifications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                CPD Hours Reminder
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={notificationSettings.cpdHours}
                  onChange={(e) =>
                    setNotificationSettings({
                      ...notificationSettings,
                      cpdHours: parseInt(e.target.value),
                    })
                  }
                  className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                />
                <span className="text-sm text-gray-600">days before deadline</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Training Reminder
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={notificationSettings.training}
                  onChange={(e) =>
                    setNotificationSettings({
                      ...notificationSettings,
                      training: parseInt(e.target.value),
                    })
                  }
                  className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                />
                <span className="text-sm text-gray-600">days before deadline</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Declarations Reminder
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={notificationSettings.declarations}
                  onChange={(e) =>
                    setNotificationSettings({
                      ...notificationSettings,
                      declarations: parseInt(e.target.value),
                    })
                  }
                  className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                />
                <span className="text-sm text-gray-600">days before deadline</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Certificates Reminder
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={notificationSettings.certificates}
                  onChange={(e) =>
                    setNotificationSettings({
                      ...notificationSettings,
                      certificates: parseInt(e.target.value),
                    })
                  }
                  className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-transparent"
                />
                <span className="text-sm text-gray-600">days before expiry</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Button onClick={handleSaveNotifications} variant="primary">
              <Save className="w-4 h-4 mr-2" />
              Save Notification Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

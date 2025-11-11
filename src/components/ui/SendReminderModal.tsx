import React, { useState } from 'react';
import { Button } from './Button';
import { X, Bell, AlertCircle } from 'lucide-react';
import type { Employee } from '@/types';

interface SendReminderModalProps {
  employee: Employee;
  onClose: () => void;
  onSend: (data: ReminderData) => void;
}

export interface ReminderData {
  employeeId: string;
  employeeName: string;
  reminderType: string;
  customMessage: string;
}

export function SendReminderModal({ employee, onClose, onSend }: SendReminderModalProps) {
  const [reminderType, setReminderType] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  const reminderOptions = [
    { value: 'declarations', label: 'Pending Declarations', icon: '📄' },
    { value: 'training', label: 'Overdue Training', icon: '🎓' },
    { value: 'breaches', label: 'Open Breach Review', icon: '⚠️' },
    { value: 'regulatory', label: 'Regulatory Compliance', icon: '🏛' },
    { value: 'general', label: 'General Reminder', icon: '📢' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend({
      employeeId: employee.id,
      employeeName: employee.name,
      reminderType,
      customMessage,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-absa-red via-absa-red-bright to-absa-red p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">Send Reminder</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Employee Info */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Sending reminder to:</p>
            <p className="font-bold text-gray-900 text-lg">{employee.name}</p>
            <p className="text-sm text-gray-600">{employee.email}</p>
            <p className="text-sm text-gray-600">{employee.department}</p>
          </div>

          {/* Reminder Type */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">
              Reminder Type <span className="text-red-600">*</span>
            </label>
            <div className="space-y-2">
              {reminderOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    reminderType === option.value
                      ? 'border-absa-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="reminderType"
                    value={option.value}
                    checked={reminderType === option.value}
                    onChange={(e) => setReminderType(e.target.value)}
                    className="w-4 h-4 text-absa-red focus:ring-absa-red"
                    required
                  />
                  <span className="text-2xl">{option.icon}</span>
                  <span className="font-semibold text-gray-900">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Custom Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
              Additional Message (Optional)
            </label>
            <textarea
              id="message"
              rows={4}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Add any specific instructions or details..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-absa-red transition-all resize-none"
            />
          </div>

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> The employee will receive an email notification with your reminder.
                A copy will also be sent to their manager and logged in the system.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1 bg-absa-red-bright hover:bg-absa-red">
              <Bell className="w-4 h-4 mr-2" />
              Send Reminder
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

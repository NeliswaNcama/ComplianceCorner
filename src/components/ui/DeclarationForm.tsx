import React, { useState } from 'react';
import { Button } from './Button';
import { X, Upload, FileText } from 'lucide-react';

interface DeclarationFormProps {
  onClose: () => void;
  onSubmit: (data: DeclarationFormData) => void;
}

export interface DeclarationFormData {
  title: string;
  description: string;
  date: string;
  files: File[];
}

export function DeclarationForm({ onClose, onSubmit }: DeclarationFormProps) {
  const [formData, setFormData] = useState<DeclarationFormData>({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    files: [],
  });

  const [fileNames, setFileNames] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFormData({ ...formData, files: filesArray });
      setFileNames(filesArray.map((f) => f.name));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-absa-red via-absa-red-bright to-absa-red p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-bold text-white">Submit Declaration</h2>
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
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-2">
              Declaration Title <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Conflict of Interest Declaration"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-absa-red transition-all"
            />
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="block text-sm font-bold text-gray-700 mb-2">
              Date <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              id="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-absa-red transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2">
              Description <span className="text-red-600">*</span>
            </label>
            <textarea
              id="description"
              required
              rows={6}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide detailed information about this declaration..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-absa-red focus:border-absa-red transition-all resize-none"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Supporting Documents
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-absa-red transition-colors">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-2">
                Upload JPG, PNG, PDF, or DOCX files
              </p>
              <input
                type="file"
                id="file-upload"
                multiple
                accept=".jpg,.jpeg,.png,.pdf,.docx,.doc"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors font-medium"
              >
                Choose Files
              </label>
            </div>

            {/* Selected Files */}
            {fileNames.length > 0 && (
              <div className="mt-3 space-y-2">
                <p className="text-sm font-semibold text-gray-700">Selected files:</p>
                {fileNames.map((name, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-2 rounded"
                  >
                    <FileText className="w-4 h-4 text-absa-red" />
                    {name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> All declarations will be reviewed by your manager and the compliance team.
              You will receive a confirmation email once your submission is processed.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1 bg-absa-red-bright hover:bg-absa-red">
              Submit Declaration
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

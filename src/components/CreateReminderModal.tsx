import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface CreateReminderModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateReminderModal({ onClose, onSuccess }: CreateReminderModalProps) {
  const createReminder = useMutation(api.reminders.createReminder);
  const templates = useQuery(api.reminders.getReminderTemplates);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "general",
    frequency: "monthly",
    customFrequencyDays: "",
    nextDueDate: "",
    reminderModes: [] as string[],
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [useTemplate, setUseTemplate] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const handleTemplateSelect = (templateId: string) => {
    const template = templates?.find(t => t._id === templateId);
    if (template) {
      setFormData({
        title: template.title,
        description: template.description || "",
        category: template.category,
        frequency: template.frequency,
        customFrequencyDays: template.customFrequencyDays?.toString() || "",
        nextDueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow
        reminderModes: template.reminderModes,
        notes: template.notes || "",
      });
    }
  };

  const handleReminderModeToggle = (mode: string) => {
    setFormData(prev => ({
      ...prev,
      reminderModes: prev.reminderModes.includes(mode)
        ? prev.reminderModes.filter(m => m !== mode)
        : [...prev.reminderModes, mode]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error("Please enter a title");
      return;
    }
    
    if (!formData.nextDueDate) {
      toast.error("Please select a due date");
      return;
    }

    if (formData.reminderModes.length === 0) {
      toast.error("Please select at least one reminder mode");
      return;
    }

    setIsSubmitting(true);
    try {
      await createReminder({
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        category: formData.category,
        frequency: formData.frequency,
        customFrequencyDays: formData.frequency === "custom" && formData.customFrequencyDays 
          ? parseInt(formData.customFrequencyDays) 
          : undefined,
        nextDueDate: new Date(formData.nextDueDate).getTime(),
        reminderModes: formData.reminderModes,
        notes: formData.notes.trim() || undefined,
      });
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || "Failed to create reminder");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Create New Reminder</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Template Selection */}
          <div>
            <label className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                checked={useTemplate}
                onChange={(e) => setUseTemplate(e.target.checked)}
                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700">Start from template</span>
            </label>
            
            {useTemplate && templates && (
              <select
                value={selectedTemplate}
                onChange={(e) => {
                  setSelectedTemplate(e.target.value);
                  if (e.target.value) handleTemplateSelect(e.target.value);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Select a template...</option>
                {templates.map(template => (
                  <option key={template._id} value={template._id}>
                    {template.title}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., Change HVAC Filter"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              rows={3}
              placeholder="Optional description..."
            />
          </div>

          {/* Category and Frequency */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="general">General</option>
                <option value="hvac">HVAC</option>
                <option value="water">Water System</option>
                <option value="sump">Sump Pump</option>
                <option value="septic">Septic System</option>
                <option value="ro">RO Filter</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Frequency
              </label>
              <select
                value={formData.frequency}
                onChange={(e) => setFormData(prev => ({ ...prev, frequency: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="biannually">Biannually</option>
                <option value="annually">Annually</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          {/* Custom Frequency */}
          {formData.frequency === "custom" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Frequency (days)
              </label>
              <input
                type="number"
                value={formData.customFrequencyDays}
                onChange={(e) => setFormData(prev => ({ ...prev, customFrequencyDays: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="e.g., 45"
                min="1"
              />
            </div>
          )}

          {/* Next Due Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Next Due Date *
            </label>
            <input
              type="date"
              value={formData.nextDueDate}
              onChange={(e) => setFormData(prev => ({ ...prev, nextDueDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>

          {/* Reminder Modes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Reminder Methods *
            </label>
            <div className="space-y-2">
              {[
                { key: 'notification', label: 'Push Notification', desc: 'Browser notification' },
                { key: 'email', label: 'Email Reminder', desc: 'Send email reminder' },
                { key: 'calendar', label: 'Calendar Event', desc: 'Add to calendar' },
              ].map(mode => (
                <label key={mode.key} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.reminderModes.includes(mode.key)}
                    onChange={() => handleReminderModeToggle(mode.key)}
                    className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{mode.label}</div>
                    <div className="text-sm text-gray-500">{mode.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              rows={3}
              placeholder="Additional notes or instructions..."
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? "Creating..." : "Create Reminder"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

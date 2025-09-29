import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";
import { CreateReminderModal } from "./CreateReminderModal";
import { EditReminderModal } from "./EditReminderModal";

export function RemindersScreen() {
  const reminders = useQuery(api.reminders.getUserReminders);
  const userProfile = useQuery(api.users.getUserProfile);
  const completeReminder = useMutation(api.reminders.completeReminder);
  const deleteReminder = useMutation(api.reminders.deleteReminder);
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingReminder, setEditingReminder] = useState<any>(null);
  const [filter, setFilter] = useState<'all' | 'due' | 'upcoming'>('all');

  const handleCompleteReminder = async (reminderId: string) => {
    try {
      await completeReminder({ id: reminderId as any });
      toast.success("Reminder completed! Next due date updated.");
    } catch (error) {
      toast.error("Failed to complete reminder");
    }
  };

  const handleDeleteReminder = async (reminderId: string) => {
    if (!confirm("Are you sure you want to delete this reminder?")) return;
    
    try {
      await deleteReminder({ id: reminderId as any });
      toast.success("Reminder deleted");
    } catch (error) {
      toast.error("Failed to delete reminder");
    }
  };

  const filteredReminders = reminders?.filter(reminder => {
    if (filter === 'all') return true;
    
    const dueDate = new Date(reminder.nextDueDate);
    const now = new Date();
    const daysDiff = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (filter === 'due') return daysDiff <= 0;
    if (filter === 'upcoming') return daysDiff > 0 && daysDiff <= 7;
    
    return true;
  }) || [];

  const canCreateMore = userProfile?.isPro || userProfile?.lifetimeAccess || (reminders?.length || 0) < 5;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-amber-800">My Reminders</h1>
            <p className="text-gray-600 mt-1">
              Manage your home maintenance reminders
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            disabled={!canCreateMore}
            className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            + New Reminder
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg p-1 mb-6 shadow-sm border border-amber-200 inline-flex">
          {[
            { key: 'all', label: 'All', count: reminders?.length || 0 },
            { key: 'due', label: 'Due/Overdue', count: filteredReminders.filter(r => {
              const daysDiff = Math.ceil((new Date(r.nextDueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              return daysDiff <= 0;
            }).length },
            { key: 'upcoming', label: 'This Week', count: filteredReminders.filter(r => {
              const daysDiff = Math.ceil((new Date(r.nextDueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              return daysDiff > 0 && daysDiff <= 7;
            }).length },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === tab.key
                  ? 'bg-amber-100 text-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Reminders Grid */}
        {filteredReminders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReminders.map((reminder) => {
              const dueDate = new Date(reminder.nextDueDate);
              const now = new Date();
              const daysDiff = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
              const isOverdue = daysDiff < 0;
              const isDueToday = daysDiff === 0;
              const isDueSoon = daysDiff > 0 && daysDiff <= 3;

              return (
                <div
                  key={reminder._id}
                  className={`bg-white rounded-xl shadow-lg border-l-4 overflow-hidden ${
                    isOverdue
                      ? 'border-red-500'
                      : isDueToday
                      ? 'border-yellow-500'
                      : isDueSoon
                      ? 'border-orange-500'
                      : 'border-green-500'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">
                          {reminder.title}
                        </h3>
                        {reminder.description && (
                          <p className="text-sm text-gray-600 mb-2">
                            {reminder.description}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-1 ml-2">
                        <button
                          onClick={() => setEditingReminder(reminder)}
                          className="p-1 text-gray-400 hover:text-amber-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDeleteReminder(reminder._id)}
                          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className={`text-sm font-medium ${
                        isOverdue
                          ? 'text-red-600'
                          : isDueToday
                          ? 'text-yellow-600'
                          : isDueSoon
                          ? 'text-orange-600'
                          : 'text-green-600'
                      }`}>
                        {isOverdue
                          ? `Overdue by ${Math.abs(daysDiff)} day${Math.abs(daysDiff) !== 1 ? 's' : ''}`
                          : isDueToday
                          ? 'Due today'
                          : daysDiff <= 7
                          ? `Due in ${daysDiff} day${daysDiff !== 1 ? 's' : ''}`
                          : `Due ${dueDate.toLocaleDateString()}`
                        }
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded-full capitalize">
                          {reminder.frequency}
                        </span>
                        <span className="bg-gray-100 px-2 py-1 rounded-full capitalize">
                          {reminder.category}
                        </span>
                      </div>

                      {reminder.reminderModes.length > 0 && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <span>Reminders:</span>
                          {reminder.reminderModes.map(mode => (
                            <span key={mode} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                              {mode}
                            </span>
                          ))}
                        </div>
                      )}

                      {reminder.notes && (
                        <p className="text-xs text-gray-500 italic">
                          {reminder.notes}
                        </p>
                      )}

                      <button
                        onClick={() => handleCompleteReminder(reminder._id)}
                        className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                      >
                        Mark Complete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {filter === 'all' ? 'No reminders yet' : `No ${filter} reminders`}
            </h3>
            <p className="text-gray-500 mb-6">
              {filter === 'all' 
                ? 'Create your first reminder to get started'
                : 'Try changing the filter to see other reminders'
              }
            </p>
            {filter === 'all' && canCreateMore && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Create Your First Reminder
              </button>
            )}
          </div>
        )}

        {/* Usage Limit Warning */}
        {!userProfile?.isPro && !userProfile?.lifetimeAccess && (reminders?.length || 0) >= 4 && (
          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="text-amber-600">⚠️</div>
              <div>
                <p className="text-amber-800 font-medium">
                  You're using {reminders?.length || 0} of 5 free reminders
                </p>
                <p className="text-amber-700 text-sm">
                  Upgrade to Pro for unlimited reminders and advanced features
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreateReminderModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            toast.success("Reminder created successfully!");
          }}
        />
      )}

      {editingReminder && (
        <EditReminderModal
          reminder={editingReminder}
          onClose={() => setEditingReminder(null)}
          onSuccess={() => {
            setEditingReminder(null);
            toast.success("Reminder updated successfully!");
          }}
        />
      )}
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { 
  CheckSquare, 
  Plus, 
  User, 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  Filter, 
  Calendar
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TaskStatus, TaskPriority } from '../types';

export const TaskBoardView: React.FC = () => {
  const { 
    tasks, 
    updateTaskStatus, 
    addTask, 
    deleteTask, 
    opportunities, 
    volunteerProfile 
  } = useApp();

  const [selectedProject, setSelectedProject] = useState<string>('All');
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);

  // New task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskOppId, setTaskOppId] = useState(opportunities[0]?.id || '');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('medium');
  const [taskDueDate, setTaskDueDate] = useState('2026-11-25');

  const filteredTasks = useMemo(() => {
    if (selectedProject === 'All') return tasks;
    return tasks.filter(t => t.opportunityId === selectedProject);
  }, [tasks, selectedProject]);

  const columns: { id: TaskStatus; title: string; color: string; badgeColor: string }[] = [
    { id: 'todo', title: 'To Do', color: 'border-slate-300', badgeColor: 'bg-slate-100 text-slate-700' },
    { id: 'in-progress', title: 'In Progress', color: 'border-blue-400', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'review', title: 'Under Review', color: 'border-amber-400', badgeColor: 'bg-amber-100 text-amber-700' },
    { id: 'done', title: 'Completed', color: 'border-emerald-400', badgeColor: 'bg-emerald-100 text-emerald-800' },
  ];

  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case 'high':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">HIGH PRIORITY</span>;
      case 'medium':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">MEDIUM</span>;
      case 'low':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">LOW</span>;
    }
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    const opp = opportunities.find(o => o.id === taskOppId);
    addTask({
      opportunityId: taskOppId,
      opportunityTitle: opp ? opp.title : 'General Community Project',
      title: taskTitle,
      description: taskDesc,
      assignedToVolunteerId: volunteerProfile.id,
      assignedToVolunteerName: volunteerProfile.name,
      assignedToVolunteerAvatar: volunteerProfile.avatar,
      status: 'todo',
      priority: taskPriority,
      dueDate: taskDueDate,
    });

    setTaskTitle('');
    setTaskDesc('');
    setIsNewTaskModalOpen(false);
  };

  const getNextStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'todo') return 'in-progress';
    if (current === 'in-progress') return 'review';
    if (current === 'review') return 'done';
    return null;
  };

  const getPrevStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'done') return 'review';
    if (current === 'review') return 'in-progress';
    if (current === 'in-progress') return 'todo';
    return null;
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-800">
              <CheckSquare className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Community Project Task Board
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Track volunteer assignments, lesson prep, food drive logistics, and deliverables across all active projects.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Project Filter */}
          <div className="flex items-center gap-1.5 text-xs bg-slate-100 px-3 py-2 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedProject}
              onChange={e => setSelectedProject(e.target.value)}
              className="bg-transparent border-none text-xs font-semibold text-slate-700 focus:outline-hidden"
            >
              <option value="All">All Opportunities ({tasks.length} tasks)</option>
              {opportunities.map(opp => (
                <option key={opp.id} value={opp.id}>
                  {opp.title.slice(0, 32)}...
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setIsNewTaskModalOpen(true)}
            className="px-4 py-2 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-xs hover:shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map(col => {
          const colTasks = filteredTasks.filter(t => t.status === col.id);

          return (
            <div
              key={col.id}
              className="bg-slate-100/70 rounded-2xl p-4 border border-slate-200/80 flex flex-col min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                    {col.title}
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${col.badgeColor}`}>
                    {colTasks.length}
                  </span>
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {colTasks.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-400 border border-dashed border-slate-300 rounded-xl">
                    No tasks in this lane
                  </div>
                ) : (
                  colTasks.map(task => {
                    const next = getNextStatus(task.status);
                    const prev = getPrevStatus(task.status);

                    return (
                      <div
                        key={task.id}
                        className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-3 group"
                      >
                        {/* Top: Project pill & Priority */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md truncate max-w-[140px] border border-slate-100">
                            {task.opportunityTitle}
                          </span>
                          {getPriorityBadge(task.priority)}
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 leading-snug">
                            {task.title}
                          </h4>
                          {task.description && (
                            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                              {task.description}
                            </p>
                          )}
                        </div>

                        {/* Assignee & Due Date */}
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                          <div className="flex items-center gap-1.5">
                            {task.assignedToVolunteerAvatar ? (
                              <img
                                src={task.assignedToVolunteerAvatar}
                                alt="Assignee"
                                className="w-5 h-5 rounded-full object-cover"
                              />
                            ) : (
                              <User className="w-4 h-4 text-slate-400" />
                            )}
                            <span className="truncate max-w-[90px] font-medium text-slate-700">
                              {task.assignedToVolunteerName || 'Unassigned'}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-slate-600 font-medium">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{task.dueDate}</span>
                          </div>
                        </div>

                        {/* Card Movement Action Bar */}
                        <div className="flex items-center justify-between pt-1">
                          <div>
                            {prev && (
                              <button
                                onClick={() => updateTaskStatus(task.id, prev)}
                                className="text-[11px] text-slate-500 hover:text-slate-800 p-1 rounded-md hover:bg-slate-100 transition-colors flex items-center gap-1"
                                title="Move backwards"
                              >
                                <ArrowLeft className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          <button
                            onClick={() => deleteTask(task.id)}
                            className="text-slate-300 hover:text-rose-500 p-1 transition-colors"
                            title="Delete task"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div>
                            {next && (
                              <button
                                onClick={() => updateTaskStatus(task.id, next)}
                                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 px-2 py-1 rounded-md transition-colors flex items-center gap-1 cursor-pointer"
                                title="Advance status"
                              >
                                <span>Advance</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* New Task Modal */}
      {isNewTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Create Volunteer Task</h3>
            <p className="text-xs text-slate-500 mb-4">Assign work or deliverables for this opportunity.</p>

            <form onSubmit={handleCreateTask} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Opportunity</label>
                <select
                  value={taskOppId}
                  onChange={e => setTaskOppId(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500"
                >
                  {opportunities.map(opp => (
                    <option key={opp.id} value={opp.id}>{opp.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Set up laptop stations & test Python environment"
                  value={taskTitle}
                  onChange={e => setTaskTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Provide instructions or checklist..."
                  value={taskDesc}
                  onChange={e => setTaskDesc(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={e => setTaskPriority(e.target.value as TaskPriority)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Due Date</label>
                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={e => setTaskDueDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(false)}
                  className="w-1/3 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-colors"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

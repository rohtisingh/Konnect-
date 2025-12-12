import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { generateId } from '@/utils';

interface TimelineTask {
  id: string;
  title: string;
  weeksBefore: number;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  description?: string;
}

const MovingTimeline: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<TimelineTask[]>('moving-tasks', [
    { id: '1', title: 'Research moving companies and get quotes', weeksBefore: 8, priority: 'high', status: 'pending' },
    { id: '2', title: 'Book your moving company and confirm dates', weeksBefore: 6, priority: 'high', status: 'pending' },
    { id: '3', title: 'Start packing non-essential items', weeksBefore: 4, priority: 'medium', status: 'pending' },
    { id: '4', title: 'Notify utilities and change address', weeksBefore: 2, priority: 'high', status: 'pending' }
  ]);

  const [newTask, setNewTask] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<'high' | 'medium' | 'low'>('medium');

  const addTask = () => {
    if (newTask.trim()) {
      const task: TimelineTask = {
        id: generateId(),
        title: newTask,
        weeksBefore: 4, // Default to 4 weeks
        priority: selectedPriority,
        status: 'pending'
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  const updateTaskStatus = (taskId: string, newStatus: TimelineTask['status']) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const completedCount = tasks.filter(task => task.status === 'completed').length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  const priorityColors = {
    high: 'border-red-200 bg-red-50 text-red-700',
    medium: 'border-yellow-200 bg-yellow-50 text-yellow-700',
    low: 'border-green-200 bg-green-50 text-green-700'
  };

  const statusColors = {
    pending: 'bg-gray-100 text-gray-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700'
  };

  return (
    <section id="moving-timeline" className="section bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Moving Timeline Planner
          </motion.h2>
          <motion.p 
            className="text-lg text-secondary-700 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Plan your move with our interactive timeline. Never miss important tasks again.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="card-header">
                <h3 className="text-xl font-semibold text-secondary-900">Your Moving Timeline</h3>
              </div>
              <div className="card-content space-y-4">
                {tasks
                  .sort((a, b) => b.weeksBefore - a.weeksBefore)
                  .map((task, index) => (
                    <motion.div
                      key={task.id}
                      className={`p-4 rounded-lg border-2 ${priorityColors[task.priority]}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-medium">
                            {task.weeksBefore} Weeks Before
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${statusColors[task.status]}`}>
                            {task.status.replace('-', ' ')}
                          </span>
                        </div>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                          aria-label="Delete task"
                        >
                          ✕
                        </button>
                      </div>
                      <h4 className="font-medium mb-2">{task.title}</h4>
                      <div className="flex gap-2">
                        <select
                          value={task.status}
                          onChange={(e) => updateTaskStatus(task.id, e.target.value as TimelineTask['status'])}
                          className="text-xs border rounded px-2 py-1"
                          aria-label="Update task status"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>

          {/* Task Manager */}
          <div className="space-y-6">
            {/* Progress */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Progress</h3>
              </div>
              <div className="card-content">
                <div className="mb-2">
                  <div className="flex justify-between text-sm text-secondary-600 mb-1">
                    <span>{completedCount} of {tasks.length} tasks completed</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Task */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Add New Task</h3>
              </div>
              <div className="card-content space-y-4">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Enter task description"
                  className="w-full px-3 py-2 border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  aria-label="New task description"
                />
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value as 'high' | 'medium' | 'low')}
                  className="w-full px-3 py-2 border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  aria-label="Task priority level"
                >
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
                <button
                  onClick={addTask}
                  disabled={!newTask.trim()}
                  className="w-full btn-primary"
                  aria-label="Add new task"
                >
                  Add Task
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Quick Actions</h3>
              </div>
              <div className="card-content space-y-3">
                <button className="w-full btn-secondary text-left flex items-center gap-2">
                  📦 Create packing checklist
                </button>
                <button className="w-full btn-secondary text-left flex items-center gap-2">
                  📋 Download moving checklist
                </button>
                <button className="w-full btn-secondary text-left flex items-center gap-2">
                  📅 Set reminders
                </button>
                <button className="w-full btn-secondary text-left flex items-center gap-2">
                  📞 Contact utilities
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MovingTimeline;
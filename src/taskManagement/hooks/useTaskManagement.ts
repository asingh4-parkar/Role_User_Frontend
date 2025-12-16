// import { useState, useCallback } from 'react';
// import { taskAPI } from '../services/apiServices';
// import type { Task, TaskFilters } from '../types/task.types';

// export const useTaskManagement = () => {
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string>('');

//   const fetchTasks = useCallback(async (filters?: TaskFilters) => {
//     setLoading(true);
//     setError('');
//     const { data, error: apiError } = await taskAPI.getTasks(filters);

//     if (data) {
//       setTasks(data.data || []);
//     } else {
//       setError(apiError || 'Failed to fetch tasks');
//     }
//     setLoading(false);
//   }, []);

//   const createTask = useCallback(async (taskData: any) => {
//     setLoading(true);
//     const { data, error: apiError } = await taskAPI.createTask(taskData);
    
//     if (data) {
//       setTasks([data.data, ...tasks]);
//       return { success: true, data: data.data };
//     } else {
//       setError(apiError || 'Failed to create task');
//       return { success: false, error: apiError };
//     }
//   }, [tasks]);

//   const updateTask = useCallback(async (id: string, updates: any) => {
//     const { data, error: apiError } = await taskAPI.updateTask(id, updates);
    
//     if (data) {
//       setTasks(tasks.map(t => t._id === id ? data.data : t));
//       return { success: true, data: data.data };
//     } else {
//       setError(apiError || 'Failed to update task');
//       return { success: false, error: apiError };
//     }
//   }, [tasks]);

//   const deleteTask = useCallback(async (id: string) => {
//     const { error: apiError } = await taskAPI.deleteTask(id);
    
//     if (!apiError) {
//       setTasks(tasks.filter(t => t._id !== id));
//       return { success: true };
//     } else {
//       setError(apiError || 'Failed to delete task');
//       return { success: false, error: apiError };
//     }
//   }, [tasks]);

//   return {
//     tasks,
//     loading,
//     error,
//     fetchTasks,
//     createTask,
//     updateTask,
//     deleteTask,
//     setTasks,
//   };
// };

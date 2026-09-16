import React, { createContext, useContext, useState, useEffect } from 'react';
import { getApiUrl } from '../config/api';

const AppContext = createContext(null);

export const initialNotifications = [
  { id: 1, title: 'Calculus III Midterm Schedule Released', time: '10 mins ago', type: 'Exams', priority: 'High', unread: true, message: 'Your Calculus III Midterm examination is scheduled for March 15 at 09:00 AM in Room 302.' },
  { id: 2, title: 'Physics Lab Report #4 Submission Due', time: '1 hour ago', type: 'Assignments', priority: 'Urgent', unread: true, message: 'Don\'t forget to submit your lab report on Electromagnetic Induction before 11:59 PM today.' },
  { id: 3, title: 'AI Study Assistant Recommendation', time: '3 hours ago', type: 'System', priority: 'Normal', unread: true, message: 'New practice flashcards generated for Organic Chemistry based on your last quiz results.' },
  { id: 4, title: 'Weekly Performance Report Ready', time: 'Yesterday', type: 'System', priority: 'Normal', unread: true, message: 'Great job! Your study consistency score increased by +14% this week.' },
  { id: 5, title: 'Robotics Club Meeting Location Changed', time: '2 days ago', type: 'Events', priority: 'Normal', unread: false, message: 'Today\'s robotics club workshop moved to Innovation Lab B.' },
];

export const initialTasks = [
  { id: 1, title: 'Complete Physics Ch. 8 Exercises', subject: 'Physics', dueDate: 'Today, 8:00 PM', priority: 'Urgent', completed: false, category: 'Homework' },
  { id: 2, title: 'Draft Literature Review Essay', subject: 'English', dueDate: 'Tomorrow, 5:00 PM', priority: 'High', completed: false, category: 'Assignment' },
  { id: 3, title: 'Review Calculus Derivative Shortcuts', subject: 'Mathematics', dueDate: 'Mar 12', priority: 'Normal', completed: true, category: 'Study' },
  { id: 4, title: 'Prepare Chemistry Lab Equipment List', subject: 'Chemistry', dueDate: 'Mar 14', priority: 'Normal', completed: false, category: 'Lab' },
  { id: 5, title: 'Update Student Resume Projects Section', subject: 'Career', dueDate: 'Mar 18', priority: 'Low', completed: false, category: 'Personal' },
];

export const AppProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [is3DActive, setIs3DActive] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [notifications, setNotifications] = useState(initialNotifications);
  const [tasks, setTasks] = useState(initialTasks);
  const [backendConnected, setBackendConnected] = useState(false);

  const [user, setUser] = useState({
    name: 'Alex Rivera',
    id: 'STU-2026-8942',
    grade: 'Grade 11-A',
    stream: 'Advanced Science & Tech',
    rank: '#3 in Class',
    gpa: '3.92',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    email: 'alex.rivera@eschool.edu',
    attendance: '96.8%'
  });

  const [aiMessages, setAiMessages] = useState([
    { sender: 'assistant', text: 'Hello Alex! I am your AI Academic Assistant. How can I help you prepare for your classes or assignments today?' }
  ]);

  // Sync state from FastAPI backend on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check health & tasks
        const tasksRes = await fetch(getApiUrl('/api/tasks'));
        if (tasksRes.ok) {
          const tasksData = await tasksRes.json();
          if (Array.isArray(tasksData) && tasksData.length > 0) {
            setTasks(tasksData);
          }
          setBackendConnected(true);
        }

        // Fetch notifications
        const notifRes = await fetch(getApiUrl('/api/notifications'));
        if (notifRes.ok) {
          const notifData = await notifRes.json();
          if (Array.isArray(notifData) && notifData.length > 0) {
            setNotifications(notifData);
          }
        }

        // Fetch user profile
        const userRes = await fetch(getApiUrl('/api/user'));
        if (userRes.ok) {
          const userData = await userRes.json();
          if (userData && userData.name) {
            setUser(userData);
          }
        }
      } catch (error) {
        // Backend not reachable yet (uses initial mock state seamlessly)
        console.log('Backend API sync notice: Using client state (Backend URL:', getApiUrl('/api/health'), ')');
        setBackendConnected(false);
      }
    };

    fetchData();
  }, []);

  const markAllNotificationsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    try {
      await fetch(getApiUrl('/api/notifications/read-all'), { method: 'PATCH' });
    } catch (e) {
      // Graceful fallback
    }
  };

  const toggleNotificationRead = async (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: !n.unread } : n));
    try {
      await fetch(getApiUrl(`/api/notifications/${id}/toggle`), { method: 'PATCH' });
    } catch (e) {
      // Graceful fallback
    }
  };

  const toggleTaskCompletion = async (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    try {
      await fetch(getApiUrl(`/api/tasks/${id}/toggle`), { method: 'PATCH' });
    } catch (e) {
      // Graceful fallback
    }
  };

  const addTask = async (newTask) => {
    const tempId = Date.now();
    const taskToAdd = { ...newTask, id: tempId, completed: false };
    setTasks(prev => [taskToAdd, ...prev]);

    try {
      const res = await fetch(getApiUrl('/api/tasks'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTask.title,
          subject: newTask.subject,
          dueDate: newTask.dueDate,
          priority: newTask.priority,
          category: newTask.category
        })
      });
      if (res.ok) {
        const savedTask = await res.json();
        setTasks(prev => prev.map(t => t.id === tempId ? savedTask : t));
      }
    } catch (e) {
      // Graceful fallback
    }
  };

  const updateUserProfile = async (updatedUser) => {
    setUser(updatedUser);
    try {
      await fetch(getApiUrl('/api/user'), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser)
      });
    } catch (e) {
      // Graceful fallback
    }
  };

  const unreadNotificationsCount = notifications.filter(n => n.unread).length;

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        is3DActive,
        setIs3DActive,
        mobileNavOpen,
        setMobileNavOpen,
        searchQuery,
        setSearchQuery,
        notifications,
        setNotifications,
        unreadNotificationsCount,
        markAllNotificationsRead,
        toggleNotificationRead,
        tasks,
        setTasks,
        toggleTaskCompletion,
        addTask,
        user,
        setUser: updateUserProfile,
        aiMessages,
        setAiMessages,
        backendConnected
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getApiUrl } from '../config/api';

const AppContext = createContext(null);

const STORAGE_ACCOUNTS_KEY = 'eschool_accounts_v3';
const STORAGE_SESSION_KEY = 'eschool_current_session_v3';

export const emptyStudentProfile = {
  name: '',
  id: '',
  grade: '',
  stream: '',
  rank: 'Active Student',
  gpa: 'N/A',
  avatar: '',
  email: '',
  attendance: '100%',
  weeklyFocusHours: '0.0',
  phone: '',
  guardianName: '',
  guardianPhone: '',
  subscriptionPlan: 'free',
  billingCycle: 'monthly'
};

// Helper to get local accounts registry (clean, no fake pre-filled accounts)
const getLocalAccounts = () => {
  try {
    const raw = localStorage.getItem(STORAGE_ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Clean up any legacy demo accounts
      if (parsed['alex.rivera@eschool.edu']) {
        delete parsed['alex.rivera@eschool.edu'];
        localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (e) {
    console.error('Error reading local accounts', e);
  }
  return {};
};

// Helper to save local accounts registry
const saveLocalAccounts = (accounts) => {
  try {
    localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (e) {
    console.error('Error saving local accounts', e);
  }
};

export const AppProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [is3DActive, setIs3DActive] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedSession = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        // Exclude legacy demo accounts
        if (parsed.email === 'alex.rivera@eschool.edu') {
          localStorage.removeItem(STORAGE_SESSION_KEY);
          return null;
        }
        return parsed;
      }
    } catch (e) {}
    return null;
  });

  const [authToken, setAuthToken] = useState(() => {
    try {
      return localStorage.getItem('eschool_auth_token') || '';
    } catch (e) {
      return '';
    }
  });

  // Tasks, notifications, courses, and timetable start empty, populated only by student's real data
  const [notifications, setNotifications] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [backendConnected, setBackendConnected] = useState(false);

  const [aiMessages, setAiMessages] = useState([
    { sender: 'assistant', text: 'Hello! I am your AI Academic Assistant. How can I help you prepare for your classes, tests, or assignments today?' }
  ]);

  // Load student-specific data (tasks, notifications, profile)
  const loadUserData = useCallback(async (userObj) => {
    if (!userObj || !userObj.email) return;
    const email = userObj.email.toLowerCase();

    // 1. First, check local accounts registry for this student
    const accounts = getLocalAccounts();
    const localData = accounts[email];
    if (localData) {
      setTasks(Array.isArray(localData.tasks) ? localData.tasks : []);
      setNotifications(Array.isArray(localData.notifications) ? localData.notifications : []);
      setCourses(Array.isArray(localData.courses) ? localData.courses : []);
      setTimetable(Array.isArray(localData.timetable) ? localData.timetable : []);
      if (localData.profile) {
        setCurrentUser(localData.profile);
      }
    } else {
      // Initialize clean empty container for this student
      const welcomeNotification = {
        id: Date.now(),
        title: `Welcome to ESchool, ${userObj.name || 'Student'}!`,
        time: 'Just now',
        type: 'System',
        priority: 'High',
        unread: true,
        message: `Your student performance portal is active. You can now add your assignments, check your schedule, and track your grades.`
      };
      const newLocal = {
        password: '',
        profile: userObj,
        tasks: [],
        notifications: [welcomeNotification],
        courses: [],
        timetable: []
      };
      accounts[email] = newLocal;
      saveLocalAccounts(accounts);
      setTasks([]);
      setNotifications([welcomeNotification]);
      setCourses([]);
      setTimetable([]);
    }

    // 2. Sync from FastAPI Backend if available
    try {
      const headers = {
        'Content-Type': 'application/json',
        'X-User-Email': email
      };

      // Fetch student tasks from backend
      const tasksRes = await fetch(getApiUrl(`/api/tasks?user_email=${encodeURIComponent(email)}`), { headers });
      if (tasksRes.ok) {
        const tasksData = await tasksRes.json();
        if (Array.isArray(tasksData)) {
          setTasks(tasksData);
          const accs = getLocalAccounts();
          if (accs[email]) {
            accs[email].tasks = tasksData;
            saveLocalAccounts(accs);
          }
        }
        setBackendConnected(true);
      }

      // Fetch student notifications from backend
      const notifRes = await fetch(getApiUrl(`/api/notifications?user_email=${encodeURIComponent(email)}`), { headers });
      if (notifRes.ok) {
        const notifData = await notifRes.json();
        if (Array.isArray(notifData) && notifData.length > 0) {
          setNotifications(notifData);
          const accs = getLocalAccounts();
          if (accs[email]) {
            accs[email].notifications = notifData;
            saveLocalAccounts(accs);
          }
        }
      }

      // Fetch student courses from backend
      const coursesRes = await fetch(getApiUrl(`/api/academics/courses?user_email=${encodeURIComponent(email)}`), { headers });
      if (coursesRes.ok) {
        const coursesData = await coursesRes.json();
        if (Array.isArray(coursesData)) {
          setCourses(coursesData);
          const accs = getLocalAccounts();
          if (accs[email]) {
            accs[email].courses = coursesData;
            saveLocalAccounts(accs);
          }
        }
      }

      // Fetch student timetable from backend
      const timetableRes = await fetch(getApiUrl(`/api/academics/timetable?user_email=${encodeURIComponent(email)}`), { headers });
      if (timetableRes.ok) {
        const timetableData = await timetableRes.json();
        if (Array.isArray(timetableData)) {
          setTimetable(timetableData);
          const accs = getLocalAccounts();
          if (accs[email]) {
            accs[email].timetable = timetableData;
            saveLocalAccounts(accs);
          }
        }
      }

      // Fetch student profile from backend
      const userRes = await fetch(getApiUrl(`/api/user?email=${encodeURIComponent(email)}`), { headers });
      if (userRes.ok) {
        const profileData = await userRes.json();
        if (profileData && profileData.name) {
          setCurrentUser(profileData);
          localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(profileData));
        }
      }
    } catch (e) {
      console.log('Backend sync offline: using persisted student data.');
      setBackendConnected(false);
    }
  }, []);

  // Sync when session changes
  useEffect(() => {
    if (currentUser) {
      loadUserData(currentUser);
    }
  }, [currentUser?.email, loadUserData]);

  // LOGIN FUNCTION
  const login = async (identifier, password) => {
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPw = (password || '').trim();

    if (!cleanId || !cleanPw) {
      throw new Error('Please enter both your email/student ID and password.');
    }

    let authenticatedUser = null;
    let token = '';
    let serverErrorMessage = '';

    // Step A: Attempt backend API authentication
    try {
      const res = await fetch(getApiUrl('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanId, password: cleanPw })
      });

      if (res.ok) {
        const data = await res.json();
        authenticatedUser = data.user;
        token = data.token;
        setBackendConnected(true);
      } else {
        const errData = await res.json().catch(() => ({}));
        serverErrorMessage = errData.detail || '';
      }
    } catch (networkOrApiErr) {
      console.log('Backend unreachable during login, attempting local account fallback');
    }

    // Step B: Local storage fallback if backend didn't authenticate
    if (!authenticatedUser) {
      const accounts = getLocalAccounts();
      const matchingKey = Object.keys(accounts).find(key => {
        const acc = accounts[key];
        return key.toLowerCase() === cleanId || 
               (acc.profile && acc.profile.id && acc.profile.id.toLowerCase() === cleanId);
      });

      if (matchingKey) {
        const localAcc = accounts[matchingKey];
        if (localAcc.password && localAcc.password !== cleanPw) {
          throw new Error('Incorrect password. Please verify your password and try again.');
        }
        authenticatedUser = localAcc.profile;
        token = 'local_token_' + Date.now();
      } else {
        throw new Error(
          serverErrorMessage || 
          "No student account found with this email or Student ID. Please click 'Create Account' to sign up first."
        );
      }
    }

    // Persist authenticated state
    setCurrentUser(authenticatedUser);
    setAuthToken(token);
    try {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(authenticatedUser));
      localStorage.setItem('eschool_auth_token', token);
    } catch (e) {}

    // Load data for this user
    await loadUserData(authenticatedUser);
    return authenticatedUser;
  };

  // REGISTER / CREATE ACCOUNT FUNCTION
  const register = async (formData) => {
    const cleanEmail = (formData.email || '').trim().toLowerCase();
    const cleanName = (formData.name || '').trim();
    const cleanPw = (formData.password || '').trim();

    if (!cleanName) throw new Error('Please enter your full name.');
    if (!cleanEmail || !cleanEmail.includes('@')) throw new Error('Please enter a valid school email address.');
    if (!formData.grade) throw new Error('Please select your Grade / Class.');
    if (!formData.stream) throw new Error('Please select your Academic Stream.');
    if (!cleanPw || cleanPw.length < 6) throw new Error('Password must be at least 6 characters.');

    const accounts = getLocalAccounts();
    if (accounts[cleanEmail]) {
      throw new Error('An account with this email already exists. Please log in.');
    }

    const studentId = formData.id || `STU-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const avatar = formData.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName)}&backgroundColor=bdf532,7b5cff,49fbeb`;

    // Only student's real information is used
    const newProfile = {
      name: cleanName,
      id: studentId,
      grade: formData.grade,
      stream: formData.stream,
      rank: 'Active Student',
      gpa: 'N/A',
      avatar: avatar,
      email: cleanEmail,
      attendance: '100%',
      weeklyFocusHours: '0.0',
      phone: '',
      guardianName: '',
      guardianPhone: '',
      subscriptionPlan: 'free',
      billingCycle: 'monthly'
    };

    let token = 'token_' + Date.now();

    // 1. Try FastAPI registration
    try {
      const res = await fetch(getApiUrl('/api/auth/register'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          password: cleanPw,
          grade: newProfile.grade,
          stream: newProfile.stream,
          id: studentId
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          Object.assign(newProfile, data.user);
        }
        if (data.token) {
          token = data.token;
        }
        setBackendConnected(true);
      } else {
        const errData = await res.json().catch(() => ({}));
        if (res.status === 400) {
          throw new Error(errData.detail || 'Registration failed. Email may already be in use.');
        }
      }
    } catch (apiErr) {
      if (apiErr.message && !apiErr.message.includes('fetch')) {
        throw apiErr;
      }
      console.log('Backend offline during registration, saving account locally');
    }

    // 2. Persist in local accounts registry with clean student tasks & welcome notification
    const studentTasks = [];
    const studentNotifs = [
      {
        id: Date.now(),
        title: `Welcome, ${cleanName}!`,
        time: 'Just now',
        type: 'System',
        priority: 'High',
        unread: true,
        message: `Your student portal is ready for ${newProfile.grade} (${newProfile.stream}). Add your tasks and assignments to get started.`
      }
    ];

    accounts[cleanEmail] = {
      password: cleanPw,
      profile: newProfile,
      tasks: studentTasks,
      notifications: studentNotifs
    };
    saveLocalAccounts(accounts);

    // 3. Set active session
    setCurrentUser(newProfile);
    setAuthToken(token);
    setTasks(studentTasks);
    setNotifications(studentNotifs);

    try {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(newProfile));
      localStorage.setItem('eschool_auth_token', token);
    } catch (e) {}

    return newProfile;
  };

  // LOGOUT FUNCTION
  const logout = () => {
    try {
      localStorage.removeItem(STORAGE_SESSION_KEY);
      localStorage.removeItem('eschool_auth_token');
    } catch (e) {}
    setCurrentUser(null);
    setAuthToken('');
    setTasks([]);
    setNotifications([]);
    setCourses([]);
    setTimetable([]);
    setActiveTab('dashboard');
  };

  // NOTIFICATION ACTIONS (scoped to user)
  const markAllNotificationsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    
    if (currentUser?.email) {
      const accs = getLocalAccounts();
      if (accs[currentUser.email.toLowerCase()]) {
        accs[currentUser.email.toLowerCase()].notifications = (accs[currentUser.email.toLowerCase()].notifications || []).map(n => ({ ...n, unread: false }));
        saveLocalAccounts(accs);
      }
    }

    try {
      await fetch(getApiUrl(`/api/notifications/read-all?user_email=${encodeURIComponent(currentUser?.email || '')}`), {
        method: 'PATCH',
        headers: { 'X-User-Email': currentUser?.email || '' }
      });
    } catch (e) {}
  };

  const toggleNotificationRead = async (id) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, unread: !n.unread } : n);
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].notifications = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      await fetch(getApiUrl(`/api/notifications/${id}/toggle`), { method: 'PATCH' });
    } catch (e) {}
  };

  // TASK ACTIONS (scoped to user)
  const toggleTaskCompletion = async (id) => {
    setTasks(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].tasks = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      await fetch(getApiUrl(`/api/tasks/${id}/toggle`), {
        method: 'PATCH',
        headers: { 'X-User-Email': currentUser?.email || '' }
      });
    } catch (e) {}
  };

  const addTask = async (newTask) => {
    const tempId = Date.now();
    const taskToAdd = {
      ...newTask,
      id: tempId,
      completed: false,
      user_email: currentUser?.email || ''
    };

    setTasks(prev => {
      const updated = [taskToAdd, ...prev];
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].tasks = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      const res = await fetch(getApiUrl('/api/tasks'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-Email': currentUser?.email || ''
        },
        body: JSON.stringify({
          title: newTask.title,
          subject: newTask.subject,
          dueDate: newTask.dueDate,
          priority: newTask.priority,
          category: newTask.category,
          user_email: currentUser?.email || ''
        })
      });
      if (res.ok) {
        const savedTask = await res.json();
        setTasks(prev => prev.map(t => t.id === tempId ? savedTask : t));
      }
    } catch (e) {}
  };

  const deleteTask = async (id) => {
    setTasks(prev => {
      const updated = prev.filter(t => t.id !== id);
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].tasks = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      await fetch(getApiUrl(`/api/tasks/${id}`), {
        method: 'DELETE',
        headers: { 'X-User-Email': currentUser?.email || '' }
      });
    } catch (e) {}
  };

  // COURSE ACTIONS (scoped to student)
  const addCourse = async (newCourse) => {
    const tempId = Date.now();
    const courseObj = {
      ...newCourse,
      id: tempId,
      progress: parseInt(newCourse.progress || newCourse.grade) || 85,
      user_email: currentUser?.email || ''
    };
    setCourses(prev => {
      const updated = [...prev, courseObj];
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].courses = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      const res = await fetch(getApiUrl('/api/academics/courses'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-Email': currentUser?.email || ''
        },
        body: JSON.stringify(courseObj)
      });
      if (res.ok) {
        const saved = await res.json();
        setCourses(prev => prev.map(c => c.id === tempId ? saved : c));
      }
    } catch (e) {}
  };

  const deleteCourse = async (courseId) => {
    setCourses(prev => {
      const updated = prev.filter(c => c.id !== courseId);
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].courses = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      await fetch(getApiUrl(`/api/academics/courses/${courseId}`), {
        method: 'DELETE',
        headers: { 'X-User-Email': currentUser?.email || '' }
      });
    } catch (e) {}
  };

  // TIMETABLE ACTIONS (scoped to student)
  const addTimetableItem = async (newItem) => {
    const tempId = Date.now();
    const itemObj = {
      ...newItem,
      id: tempId,
      user_email: currentUser?.email || ''
    };
    setTimetable(prev => {
      const updated = [...prev, itemObj];
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].timetable = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      const res = await fetch(getApiUrl('/api/academics/timetable'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-Email': currentUser?.email || ''
        },
        body: JSON.stringify(itemObj)
      });
      if (res.ok) {
        const saved = await res.json();
        setTimetable(prev => prev.map(i => i.id === tempId ? saved : i));
      }
    } catch (e) {}
  };

  const deleteTimetableItem = async (itemId) => {
    setTimetable(prev => {
      const updated = prev.filter(i => i.id !== itemId);
      if (currentUser?.email) {
        const accs = getLocalAccounts();
        if (accs[currentUser.email.toLowerCase()]) {
          accs[currentUser.email.toLowerCase()].timetable = updated;
          saveLocalAccounts(accs);
        }
      }
      return updated;
    });

    try {
      await fetch(getApiUrl(`/api/academics/timetable/${itemId}`), {
        method: 'DELETE',
        headers: { 'X-User-Email': currentUser?.email || '' }
      });
    } catch (e) {}
  };

  // USER PROFILE UPDATE (scoped to user)
  const updateUserProfile = async (updatedFields) => {
    const mergedUser = { ...(currentUser || emptyStudentProfile), ...updatedFields };
    setCurrentUser(mergedUser);

    try {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(mergedUser));
    } catch (e) {}

    // Save in local registry
    if (mergedUser.email) {
      const accs = getLocalAccounts();
      if (accs[mergedUser.email.toLowerCase()]) {
        accs[mergedUser.email.toLowerCase()].profile = mergedUser;
        saveLocalAccounts(accs);
      }
    }

    // Sync to backend
    try {
      await fetch(getApiUrl('/api/user'), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-User-Email': mergedUser.email || ''
        },
        body: JSON.stringify(mergedUser)
      });
    } catch (e) {}
  };

  const calculatedGpa = React.useMemo(() => {
    if (!courses || courses.length === 0) {
      if (currentUser?.gpa && currentUser.gpa !== '4.00' && currentUser.gpa !== 'N/A' && currentUser.gpa !== '') {
        return currentUser.gpa;
      }
      return 'N/A';
    }
    let totalPoints = 0;
    let totalCredits = 0;
    for (const c of courses) {
      const cred = Number(c.credits) || 3;
      const score = parseFloat(c.grade) || (c.letter === 'A+' ? 97 : c.letter === 'A' ? 93 : c.letter === 'B' ? 83 : 80);
      let pt = 4.0;
      if (score >= 93) pt = 4.0;
      else if (score >= 90) pt = 3.7;
      else if (score >= 87) pt = 3.3;
      else if (score >= 83) pt = 3.0;
      else if (score >= 80) pt = 2.7;
      else if (score >= 75) pt = 2.3;
      else if (score >= 70) pt = 2.0;
      else pt = 1.0;
      totalPoints += pt * cred;
      totalCredits += cred;
    }
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 'N/A';
  }, [courses, currentUser?.gpa]);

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
        // Auth state & actions
        currentUser,
        user: currentUser || emptyStudentProfile,
        calculatedGpa,
        isAuthenticated: !!currentUser,
        login,
        register,
        logout,
        authToken,
        // Tasks & Notifications (real student data only)
        notifications,
        setNotifications,
        unreadNotificationsCount,
        markAllNotificationsRead,
        toggleNotificationRead,
        tasks,
        setTasks,
        toggleTaskCompletion,
        addTask,
        deleteTask,
        // Courses & Timetable (real student data only)
        courses,
        setCourses,
        addCourse,
        deleteCourse,
        timetable,
        setTimetable,
        addTimetableItem,
        deleteTimetableItem,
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

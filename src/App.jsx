import React, { useState, useEffect, useRef, useMemo } from 'react';

// ============ DATA & CONSTANTS ============
const INITIAL_TASKS = [
  { id: 1, title: 'Review trading strategy', completed: false, priority: 'high', timeEstimate: 45, timeSpent: 0, category: 'work' },
  { id: 2, title: 'Morning exercise', completed: false, priority: 'medium', timeEstimate: 30, timeSpent: 0, category: 'health' },
];

const INITIAL_HABITS = [
  { id: 1, name: 'Morning meditation', icon: '🧘', streak: 5, completedToday: false },
  { id: 2, name: 'Read 30 minutes', icon: '📚', streak: 12, completedToday: false },
  { id: 3, name: 'No social media before noon', icon: '📵', streak: 3, completedToday: false },
  { id: 4, name: 'Review daily goals', icon: '🎯', streak: 8, completedToday: false },
];

const INITIAL_TIME_BLOCKS = [
  { id: 1, title: 'Deep Work', start: '09:00', end: '11:00', color: '#3B82F6', category: 'work' },
  { id: 2, title: 'Lunch & Rest', start: '12:00', end: '13:00', color: '#10B981', category: 'break' },
  { id: 3, title: 'Meetings', start: '14:00', end: '15:30', color: '#F59E0B', category: 'work' },
  { id: 4, title: 'Learning', start: '16:00', end: '17:00', color: '#8B5CF6', category: 'growth' },
];

const AMBIENT_SOUNDS = [
  { id: 'rain', name: 'Rain', icon: '🌧️' },
  { id: 'forest', name: 'Forest', icon: '🌲' },
  { id: 'ocean', name: 'Ocean', icon: '🌊' },
  { id: 'fire', name: 'Fireplace', icon: '🔥' },
  { id: 'cafe', name: 'Café', icon: '☕' },
  { id: 'white', name: 'White Noise', icon: '📻' },
];

const WEEK_ANALYTICS = [
  { day: 'Mon', focused: 4.5, breaks: 1, tasks: 8 },
  { day: 'Tue', focused: 5.2, breaks: 1.5, tasks: 12 },
  { day: 'Wed', focused: 3.8, breaks: 0.8, tasks: 6 },
  { day: 'Thu', focused: 6.1, breaks: 1.2, tasks: 15 },
  { day: 'Fri', focused: 4.0, breaks: 1, tasks: 9 },
  { day: 'Sat', focused: 2.5, breaks: 0.5, tasks: 4 },
  { day: 'Sun', focused: 1.2, breaks: 0.3, tasks: 2 },
];

// ============ ICONS ============
const Icons = {
  Play: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>,
  Pause: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>,
  Reset: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>,
  Check: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>,
  Plus: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>,
  Trash: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>,
  Volume: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg>,
  Mute: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"/></svg>,
  Focus: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Close: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  Timer: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
  Calendar: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  Chart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  List: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  Flame: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 23c-3.6 0-6.5-2.8-6.5-6.2 0-2.5 1.5-4.5 2.8-6.3.5-.6.9-1.2 1.2-1.8.3-.5.5-1 .6-1.5.1-.4.5-.7.9-.7s.8.3.9.7c.1.5.3 1 .6 1.5.3.6.7 1.2 1.2 1.8 1.3 1.8 2.8 3.8 2.8 6.3 0 3.4-2.9 6.2-6.5 6.2z"/></svg>,
};

// ============ MAIN APP ============
export default function FocusApp() {
  // Navigation
  const [activeTab, setActiveTab] = useState('timer');
  
  // Pomodoro State
  const [timerMode, setTimerMode] = useState('work'); // work, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  
  // Tasks State
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('medium');
  
  // Time Blocks State
  const [timeBlocks, setTimeBlocks] = useState(INITIAL_TIME_BLOCKS);
  const [newBlock, setNewBlock] = useState({ title: '', start: '09:00', end: '10:00', color: '#3B82F6' });
  
  // Habits State
  const [habits, setHabits] = useState(INITIAL_HABITS);
  
  // Focus Mode State
  const [focusModeActive, setFocusModeActive] = useState(false);
  const [activeSound, setActiveSound] = useState(null);
  const [volume, setVolume] = useState(50);
  const [currentTask, setCurrentTask] = useState(null);
  
  // Timer durations
  const TIMER_DURATIONS = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  // Timer Effect
  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    if (timerMode === 'work') {
      setSessionsCompleted(prev => prev + 1);
      if (currentTask) {
        setTasks(tasks.map(t => 
          t.id === currentTask.id 
            ? { ...t, timeSpent: t.timeSpent + TIMER_DURATIONS.work / 60 }
            : t
        ));
      }
      // Auto switch to break
      if ((sessionsCompleted + 1) % 4 === 0) {
        setTimerMode('longBreak');
        setTimeLeft(TIMER_DURATIONS.longBreak);
      } else {
        setTimerMode('shortBreak');
        setTimeLeft(TIMER_DURATIONS.shortBreak);
      }
    } else {
      setTimerMode('work');
      setTimeLeft(TIMER_DURATIONS.work);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(TIMER_DURATIONS[timerMode]);
  };

  const switchTimerMode = (mode) => {
    setTimerMode(mode);
    setTimeLeft(TIMER_DURATIONS[mode]);
    setIsRunning(false);
  };

  // Task Functions
  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      completed: false,
      priority: selectedPriority,
      timeEstimate: 30,
      timeSpent: 0,
      category: 'work',
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Habit Functions
  const toggleHabit = (id) => {
    setHabits(habits.map(h => {
      if (h.id === id) {
        return {
          ...h,
          completedToday: !h.completedToday,
          streak: !h.completedToday ? h.streak + 1 : h.streak - 1,
        };
      }
      return h;
    }));
  };

  // Time Block Functions
  const addTimeBlock = () => {
    if (!newBlock.title.trim()) return;
    setTimeBlocks([...timeBlocks, { ...newBlock, id: Date.now(), category: 'work' }]);
    setNewBlock({ title: '', start: '09:00', end: '10:00', color: '#3B82F6' });
  };

  const deleteTimeBlock = (id) => {
    setTimeBlocks(timeBlocks.filter(b => b.id !== id));
  };

  // Analytics calculations
  const totalFocusTime = WEEK_ANALYTICS.reduce((sum, d) => sum + d.focused, 0);
  const totalTasks = WEEK_ANALYTICS.reduce((sum, d) => sum + d.tasks, 0);
  const avgFocusTime = (totalFocusTime / 7).toFixed(1);
  const completedHabits = habits.filter(h => h.completedToday).length;
  const completedTasks = tasks.filter(t => t.completed).length;

  // Progress percentage for timer
  const timerProgress = ((TIMER_DURATIONS[timerMode] - timeLeft) / TIMER_DURATIONS[timerMode]) * 100;

  // Current time for time blocks
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  // ============ STYLES ============
  const styles = {
    app: {
      fontFamily: "'DM Sans', -apple-system, sans-serif",
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      minHeight: '100vh',
      color: '#E2E8F0',
    },
    container: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '24px',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 32,
      paddingBottom: 24,
      borderBottom: '1px solid rgba(255,255,255,0.1)',
    },
    logo: {
      fontSize: 28,
      fontWeight: 700,
      background: 'linear-gradient(135deg, #60A5FA, #A78BFA)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      letterSpacing: -1,
    },
    nav: {
      display: 'flex',
      gap: 8,
      background: 'rgba(255,255,255,0.05)',
      padding: 6,
      borderRadius: 12,
    },
    navBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 16px',
      border: 'none',
      background: 'transparent',
      color: '#94A3B8',
      fontSize: 14,
      fontWeight: 500,
      cursor: 'pointer',
      borderRadius: 8,
      transition: 'all 0.2s',
      fontFamily: 'inherit',
    },
    navBtnActive: {
      background: 'rgba(96, 165, 250, 0.2)',
      color: '#60A5FA',
    },
    focusBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 20px',
      border: 'none',
      background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
      color: '#fff',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer',
      borderRadius: 10,
      transition: 'all 0.2s',
      fontFamily: 'inherit',
    },
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 380px',
      gap: 24,
    },
    card: {
      background: 'rgba(255,255,255,0.03)',
      borderRadius: 16,
      border: '1px solid rgba(255,255,255,0.06)',
      padding: 24,
    },
    cardTitle: {
      fontSize: 14,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: 1,
      color: '#64748B',
      marginBottom: 20,
    },
    // Timer styles
    timerContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 0',
    },
    timerModes: {
      display: 'flex',
      gap: 8,
      marginBottom: 40,
      background: 'rgba(0,0,0,0.2)',
      padding: 6,
      borderRadius: 10,
    },
    timerModeBtn: {
      padding: '10px 20px',
      border: 'none',
      background: 'transparent',
      color: '#64748B',
      fontSize: 13,
      fontWeight: 500,
      cursor: 'pointer',
      borderRadius: 6,
      transition: 'all 0.2s',
      fontFamily: 'inherit',
    },
    timerModeBtnActive: {
      background: timerMode === 'work' ? '#3B82F6' : '#10B981',
      color: '#fff',
    },
    timerCircle: {
      position: 'relative',
      width: 280,
      height: 280,
      marginBottom: 32,
    },
    timerSvg: {
      transform: 'rotate(-90deg)',
      width: '100%',
      height: '100%',
    },
    timerDisplay: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    timerTime: {
      fontSize: 64,
      fontWeight: 300,
      fontFamily: "'JetBrains Mono', monospace",
      letterSpacing: -2,
    },
    timerLabel: {
      fontSize: 14,
      color: '#64748B',
      textTransform: 'uppercase',
      letterSpacing: 2,
    },
    timerControls: {
      display: 'flex',
      gap: 16,
      alignItems: 'center',
    },
    playBtn: {
      width: 64,
      height: 64,
      borderRadius: '50%',
      border: 'none',
      background: timerMode === 'work' ? '#3B82F6' : '#10B981',
      color: '#fff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
      boxShadow: `0 8px 32px ${timerMode === 'work' ? 'rgba(59,130,246,0.4)' : 'rgba(16,185,129,0.4)'}`,
    },
    resetBtn: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      border: '1px solid rgba(255,255,255,0.1)',
      background: 'transparent',
      color: '#64748B',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    sessions: {
      marginTop: 24,
      display: 'flex',
      gap: 8,
    },
    sessionDot: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.1)',
    },
    sessionDotActive: {
      background: '#3B82F6',
    },
    // Task styles
    taskInput: {
      display: 'flex',
      gap: 8,
      marginBottom: 20,
    },
    input: {
      flex: 1,
      padding: '12px 16px',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 8,
      background: 'rgba(0,0,0,0.2)',
      color: '#E2E8F0',
      fontSize: 14,
      outline: 'none',
      fontFamily: 'inherit',
    },
    addBtn: {
      padding: '12px 16px',
      border: 'none',
      borderRadius: 8,
      background: '#3B82F6',
      color: '#fff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    taskList: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    },
    taskItem: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 16px',
      background: 'rgba(0,0,0,0.2)',
      borderRadius: 10,
      transition: 'all 0.2s',
    },
    checkbox: {
      width: 22,
      height: 22,
      borderRadius: 6,
      border: '2px solid',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    taskTitle: {
      flex: 1,
      fontSize: 14,
    },
    priorityDot: {
      width: 8,
      height: 8,
      borderRadius: '50%',
    },
    deleteBtn: {
      padding: 6,
      border: 'none',
      background: 'transparent',
      color: '#64748B',
      cursor: 'pointer',
      opacity: 0.5,
      transition: 'opacity 0.2s',
    },
    prioritySelect: {
      padding: '8px 12px',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 6,
      background: 'rgba(0,0,0,0.2)',
      color: '#E2E8F0',
      fontSize: 13,
      outline: 'none',
      fontFamily: 'inherit',
    },
    // Habit styles
    habitGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 12,
    },
    habitCard: {
      padding: 16,
      background: 'rgba(0,0,0,0.2)',
      borderRadius: 12,
      cursor: 'pointer',
      transition: 'all 0.2s',
      border: '2px solid transparent',
    },
    habitCardCompleted: {
      borderColor: '#10B981',
      background: 'rgba(16, 185, 129, 0.1)',
    },
    habitIcon: {
      fontSize: 24,
      marginBottom: 8,
    },
    habitName: {
      fontSize: 13,
      fontWeight: 500,
      marginBottom: 4,
    },
    habitStreak: {
      fontSize: 12,
      color: '#64748B',
      display: 'flex',
      alignItems: 'center',
      gap: 4,
    },
    // Time block styles
    timeBlockContainer: {
      position: 'relative',
      height: 400,
      background: 'rgba(0,0,0,0.2)',
      borderRadius: 12,
      overflow: 'hidden',
    },
    timeGrid: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
    },
    timeSlot: {
      flex: 1,
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      paddingLeft: 8,
      fontSize: 11,
      color: '#64748B',
      display: 'flex',
      alignItems: 'flex-start',
      paddingTop: 4,
    },
    timeBlock: {
      position: 'absolute',
      left: 50,
      right: 8,
      borderRadius: 6,
      padding: '8px 10px',
      fontSize: 12,
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    blockInput: {
      display: 'grid',
      gridTemplateColumns: '1fr auto auto auto',
      gap: 8,
      marginTop: 16,
    },
    timeInput: {
      padding: '8px 12px',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 6,
      background: 'rgba(0,0,0,0.2)',
      color: '#E2E8F0',
      fontSize: 13,
      outline: 'none',
      fontFamily: 'inherit',
      width: 90,
    },
    // Analytics styles
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16,
      marginBottom: 24,
    },
    statCard: {
      padding: 20,
      background: 'rgba(0,0,0,0.2)',
      borderRadius: 12,
      textAlign: 'center',
    },
    statValue: {
      fontSize: 32,
      fontWeight: 700,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: '#64748B',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    chartContainer: {
      height: 200,
      display: 'flex',
      alignItems: 'flex-end',
      gap: 12,
      padding: '20px 0',
    },
    chartBar: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
    },
    barFill: {
      width: '100%',
      borderRadius: 4,
      transition: 'height 0.3s ease',
    },
    barLabel: {
      fontSize: 12,
      color: '#64748B',
    },
    // Focus mode styles
    focusOverlay: {
      position: 'fixed',
      inset: 0,
      background: 'linear-gradient(135deg, #0F172A 0%, #1E1E2E 100%)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
    },
    focusClose: {
      position: 'absolute',
      top: 24,
      right: 24,
      background: 'rgba(255,255,255,0.1)',
      border: 'none',
      color: '#94A3B8',
      padding: 12,
      borderRadius: 10,
      cursor: 'pointer',
    },
    focusTimer: {
      marginBottom: 60,
    },
    focusTime: {
      fontSize: 120,
      fontWeight: 200,
      fontFamily: "'JetBrains Mono', monospace",
      letterSpacing: -4,
      background: 'linear-gradient(135deg, #60A5FA, #A78BFA)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    focusTaskLabel: {
      fontSize: 18,
      color: '#64748B',
      marginBottom: 48,
    },
    soundGrid: {
      display: 'flex',
      gap: 12,
      marginBottom: 32,
    },
    soundBtn: {
      padding: '16px 24px',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 12,
      color: '#94A3B8',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      fontSize: 24,
      fontFamily: 'inherit',
    },
    soundBtnActive: {
      background: 'rgba(96, 165, 250, 0.2)',
      borderColor: '#3B82F6',
      color: '#60A5FA',
    },
    volumeControl: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
    },
    volumeSlider: {
      width: 200,
      height: 4,
      borderRadius: 2,
      background: 'rgba(255,255,255,0.1)',
      appearance: 'none',
      cursor: 'pointer',
    },
    sidebar: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
    },
  };

  // Priority colors
  const priorityColors = {
    high: '#EF4444',
    medium: '#F59E0B',
    low: '#10B981',
  };

  // Calculate time block positions
  const getBlockPosition = (start, end) => {
    const startParts = start.split(':');
    const endParts = end.split(':');
    const startHour = parseInt(startParts[0]) + parseInt(startParts[1]) / 60;
    const endHour = parseInt(endParts[0]) + parseInt(endParts[1]) / 60;
    const displayStart = 8; // 8 AM
    const displayEnd = 20; // 8 PM
    const totalHours = displayEnd - displayStart;
    
    const top = ((startHour - displayStart) / totalHours) * 100;
    const height = ((endHour - startHour) / totalHours) * 100;
    
    return { top: `${Math.max(0, top)}%`, height: `${Math.min(100 - top, height)}%` };
  };

  // Hours for display
  const displayHours = Array.from({ length: 12 }, (_, i) => i + 8);

  // ============ RENDER ============
  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@200;300;400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: #64748B; }
        button:hover { filter: brightness(1.1); }
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #60A5FA;
          cursor: pointer;
        }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>

      {/* Focus Mode Overlay */}
      {focusModeActive && (
        <div style={styles.focusOverlay}>
          <button style={styles.focusClose} onClick={() => setFocusModeActive(false)}>
            <Icons.Close />
          </button>
          
          <div style={styles.focusTimer}>
            <div style={styles.focusTime}>{formatTime(timeLeft)}</div>
          </div>
          
          {currentTask && (
            <div style={styles.focusTaskLabel}>Working on: {currentTask.title}</div>
          )}
          
          <div style={styles.soundGrid}>
            {AMBIENT_SOUNDS.map(sound => (
              <button
                key={sound.id}
                style={{
                  ...styles.soundBtn,
                  ...(activeSound === sound.id ? styles.soundBtnActive : {}),
                }}
                onClick={() => setActiveSound(activeSound === sound.id ? null : sound.id)}
              >
                <span>{sound.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 500 }}>{sound.name}</span>
              </button>
            ))}
          </div>
          
          <div style={styles.volumeControl}>
            {volume > 0 ? <Icons.Volume /> : <Icons.Mute />}
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              style={styles.volumeSlider}
            />
          </div>
          
          <div style={{ ...styles.timerControls, marginTop: 48 }}>
            <button style={styles.resetBtn} onClick={resetTimer}>
              <Icons.Reset />
            </button>
            <button style={styles.playBtn} onClick={() => setIsRunning(!isRunning)}>
              {isRunning ? <Icons.Pause /> : <Icons.Play />}
            </button>
          </div>
        </div>
      )}

      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.logo}>FOCUS</div>
          
          <nav style={styles.nav}>
            {[
              { id: 'timer', icon: <Icons.Timer />, label: 'Timer' },
              { id: 'tasks', icon: <Icons.List />, label: 'Tasks' },
              { id: 'schedule', icon: <Icons.Calendar />, label: 'Schedule' },
              { id: 'analytics', icon: <Icons.Chart />, label: 'Analytics' },
            ].map(tab => (
              <button
                key={tab.id}
                style={{
                  ...styles.navBtn,
                  ...(activeTab === tab.id ? styles.navBtnActive : {}),
                }}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
          
          <button style={styles.focusBtn} onClick={() => setFocusModeActive(true)}>
            <Icons.Focus />
            Focus Mode
          </button>
        </header>

        {/* Main Content */}
        <div style={styles.mainGrid}>
          {/* Left Column - Main Content */}
          <div>
            {activeTab === 'timer' && (
              <div style={styles.card}>
                <div style={styles.timerContainer}>
                  {/* Timer Mode Selector */}
                  <div style={styles.timerModes}>
                    {[
                      { id: 'work', label: 'Focus' },
                      { id: 'shortBreak', label: 'Short Break' },
                      { id: 'longBreak', label: 'Long Break' },
                    ].map(mode => (
                      <button
                        key={mode.id}
                        style={{
                          ...styles.timerModeBtn,
                          ...(timerMode === mode.id ? styles.timerModeBtnActive : {}),
                        }}
                        onClick={() => switchTimerMode(mode.id)}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>

                  {/* Timer Circle */}
                  <div style={styles.timerCircle}>
                    <svg style={styles.timerSvg} viewBox="0 0 280 280">
                      <circle
                        cx="140"
                        cy="140"
                        r="130"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="140"
                        cy="140"
                        r="130"
                        fill="none"
                        stroke={timerMode === 'work' ? '#3B82F6' : '#10B981'}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 130}
                        strokeDashoffset={2 * Math.PI * 130 * (1 - timerProgress / 100)}
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                      />
                    </svg>
                    <div style={styles.timerDisplay}>
                      <div style={styles.timerTime}>{formatTime(timeLeft)}</div>
                      <div style={styles.timerLabel}>
                        {timerMode === 'work' ? 'Focus Time' : 'Break Time'}
                      </div>
                    </div>
                  </div>

                  {/* Controls */}
                  <div style={styles.timerControls}>
                    <button style={styles.resetBtn} onClick={resetTimer}>
                      <Icons.Reset />
                    </button>
                    <button style={styles.playBtn} onClick={() => setIsRunning(!isRunning)}>
                      {isRunning ? <Icons.Pause /> : <Icons.Play />}
                    </button>
                  </div>

                  {/* Session Dots */}
                  <div style={styles.sessions}>
                    {[1, 2, 3, 4].map(i => (
                      <div
                        key={i}
                        style={{
                          ...styles.sessionDot,
                          ...(i <= sessionsCompleted % 4 || (sessionsCompleted > 0 && sessionsCompleted % 4 === 0 && i === 4) ? styles.sessionDotActive : {}),
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tasks' && (
              <div style={styles.card}>
                <div style={styles.cardTitle}>Tasks</div>
                
                <div style={styles.taskInput}>
                  <input
                    type="text"
                    placeholder="Add a new task..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTask()}
                    style={styles.input}
                  />
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    style={styles.prioritySelect}
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <button style={styles.addBtn} onClick={addTask}>
                    <Icons.Plus />
                  </button>
                </div>

                <div style={styles.taskList}>
                  {tasks.map(task => (
                    <div key={task.id} style={styles.taskItem}>
                      <div
                        style={{
                          ...styles.checkbox,
                          borderColor: priorityColors[task.priority],
                          background: task.completed ? priorityColors[task.priority] : 'transparent',
                        }}
                        onClick={() => toggleTask(task.id)}
                      >
                        {task.completed && <Icons.Check />}
                      </div>
                      <span style={{
                        ...styles.taskTitle,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        opacity: task.completed ? 0.5 : 1,
                      }}>
                        {task.title}
                      </span>
                      <div style={{ ...styles.priorityDot, background: priorityColors[task.priority] }} />
                      <button
                        style={styles.deleteBtn}
                        onClick={() => deleteTask(task.id)}
                      >
                        <Icons.Trash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'schedule' && (
              <div style={styles.card}>
                <div style={styles.cardTitle}>Today's Schedule</div>
                
                <div style={styles.timeBlockContainer}>
                  <div style={styles.timeGrid}>
                    {displayHours.map(hour => (
                      <div key={hour} style={styles.timeSlot}>
                        {hour}:00
                      </div>
                    ))}
                  </div>
                  
                  {timeBlocks.map(block => {
                    const pos = getBlockPosition(block.start, block.end);
                    return (
                      <div
                        key={block.id}
                        style={{
                          ...styles.timeBlock,
                          ...pos,
                          background: `${block.color}22`,
                          borderLeft: `3px solid ${block.color}`,
                          color: block.color,
                        }}
                        onClick={() => deleteTimeBlock(block.id)}
                      >
                        {block.title}
                        <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>
                          {block.start} - {block.end}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={styles.blockInput}>
                  <input
                    type="text"
                    placeholder="Block name..."
                    value={newBlock.title}
                    onChange={(e) => setNewBlock({ ...newBlock, title: e.target.value })}
                    style={styles.input}
                  />
                  <input
                    type="time"
                    value={newBlock.start}
                    onChange={(e) => setNewBlock({ ...newBlock, start: e.target.value })}
                    style={styles.timeInput}
                  />
                  <input
                    type="time"
                    value={newBlock.end}
                    onChange={(e) => setNewBlock({ ...newBlock, end: e.target.value })}
                    style={styles.timeInput}
                  />
                  <button style={styles.addBtn} onClick={addTimeBlock}>
                    <Icons.Plus />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div style={styles.card}>
                <div style={styles.cardTitle}>Weekly Overview</div>
                
                <div style={styles.statsGrid}>
                  <div style={styles.statCard}>
                    <div style={{ ...styles.statValue, color: '#3B82F6' }}>{totalFocusTime.toFixed(1)}h</div>
                    <div style={styles.statLabel}>Total Focus</div>
                  </div>
                  <div style={styles.statCard}>
                    <div style={{ ...styles.statValue, color: '#10B981' }}>{avgFocusTime}h</div>
                    <div style={styles.statLabel}>Daily Avg</div>
                  </div>
                  <div style={styles.statCard}>
                    <div style={{ ...styles.statValue, color: '#F59E0B' }}>{totalTasks}</div>
                    <div style={styles.statLabel}>Tasks Done</div>
                  </div>
                  <div style={styles.statCard}>
                    <div style={{ ...styles.statValue, color: '#A78BFA' }}>{sessionsCompleted}</div>
                    <div style={styles.statLabel}>Sessions</div>
                  </div>
                </div>

                <div style={styles.cardTitle}>Focus Hours by Day</div>
                <div style={styles.chartContainer}>
                  {WEEK_ANALYTICS.map((day, i) => (
                    <div key={day.day} style={styles.chartBar}>
                      <div
                        style={{
                          ...styles.barFill,
                          height: `${(day.focused / 7) * 100}%`,
                          background: `linear-gradient(180deg, #3B82F6, #8B5CF6)`,
                          minHeight: 4,
                        }}
                      />
                      <span style={styles.barLabel}>{day.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div style={styles.sidebar}>
            {/* Quick Stats */}
            <div style={styles.card}>
              <div style={styles.cardTitle}>Today's Progress</div>
              <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: '#3B82F6' }}>{sessionsCompleted}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Sessions</div>
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: '#10B981' }}>{completedTasks}/{tasks.length}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Tasks</div>
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: '#F59E0B' }}>{completedHabits}/{habits.length}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Habits</div>
                </div>
              </div>
            </div>

            {/* Habits */}
            <div style={styles.card}>
              <div style={styles.cardTitle}>Daily Habits</div>
              <div style={styles.habitGrid}>
                {habits.map(habit => (
                  <div
                    key={habit.id}
                    style={{
                      ...styles.habitCard,
                      ...(habit.completedToday ? styles.habitCardCompleted : {}),
                    }}
                    onClick={() => toggleHabit(habit.id)}
                  >
                    <div style={styles.habitIcon}>{habit.icon}</div>
                    <div style={styles.habitName}>{habit.name}</div>
                    <div style={styles.habitStreak}>
                      <Icons.Flame />
                      {habit.streak} day streak
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Task Selector */}
            <div style={styles.card}>
              <div style={styles.cardTitle}>Focus On</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {tasks.filter(t => !t.completed).slice(0, 3).map(task => (
                  <div
                    key={task.id}
                    style={{
                      padding: '12px 14px',
                      background: currentTask?.id === task.id ? 'rgba(59, 130, 246, 0.2)' : 'rgba(0,0,0,0.2)',
                      borderRadius: 8,
                      cursor: 'pointer',
                      border: currentTask?.id === task.id ? '1px solid #3B82F6' : '1px solid transparent',
                      fontSize: 13,
                    }}
                    onClick={() => setCurrentTask(currentTask?.id === task.id ? null : task)}
                  >
                    {task.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

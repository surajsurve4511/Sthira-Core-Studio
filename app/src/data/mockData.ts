// Dashboard metrics
export const metrics = {
  totalStudents: 24,
  activeClasses: 3,
  todaySessions: 2,
  monthlyRevenue: 48500,
  attendanceRate: 87,
  avgClassSize: 8,
}

// Status cards for dashboard
export const statusCards = [
  {
    label: 'GPU Load',
    value: '45%',
    subtitle: 'NVIDIA A100 \u2022 Optimal',
    icon: 'cpu' as const,
  },
  {
    label: 'Queue Depth',
    value: '12 Tasks',
    subtitle: 'Avg. wait 4s',
    icon: 'layers' as const,
  },
  {
    label: 'Active Models',
    value: '3 Running',
    subtitle: 'SDXL, Kandinsky, Flux',
    icon: 'box' as const,
  },
]

// System activity log
export const activityLog = [
  { time: '10:42:01', message: 'Render job #4921 complete (2.4s)', type: 'success' as const },
  { time: '10:42:15', message: 'Upscaling texture map...', type: 'info' as const },
  { time: '10:42:30', message: 'Latent diffusion initiated', type: 'info' as const },
  { time: '10:43:02', message: 'Batch class "Morning Flow" started', type: 'success' as const },
  { time: '10:43:45', message: 'New booking: Priya Sharma (1:1)', type: 'success' as const },
  { time: '10:44:10', message: 'Student check-in: 8 of 12 present', type: 'info' as const },
  { time: '10:45:22', message: 'Payment received: \u20b92,999 (Premium)', type: 'success' as const },
  { time: '10:46:05', message: 'Activity log: 3 entries synced', type: 'info' as const },
  { time: '10:47:18', message: 'Class "Mallakhamb Basics" ended', type: 'info' as const },
  { time: '10:48:33', message: 'Upsell prompt sent: 2 conversions', type: 'success' as const },
]

// Prompt history
export const promptHistory = [
  {
    id: 1,
    prompt: 'Create a futuristic mountain landscape with bioluminescent flora...',
    timestamp: '2 min ago',
    status: 'completed' as const,
  },
  {
    id: 2,
    prompt: 'Abstract neon flora growing on ancient temple ruins...',
    timestamp: '15 min ago',
    status: 'completed' as const,
  },
  {
    id: 3,
    prompt: 'Mallakhamb performer silhouette against sunset sky...',
    timestamp: '32 min ago',
    status: 'completed' as const,
  },
  {
    id: 4,
    prompt: 'Rope yoga pose in minimalist dark studio...',
    timestamp: '1 hr ago',
    status: 'completed' as const,
  },
]

// Classes data
export const classes = [
  {
    id: 1,
    name: 'Morning Hatha Flow',
    type: 'Batch',
    schedule: 'Mon, Wed, Fri \u2022 6:00 AM',
    enrolled: 12,
    capacity: 15,
    status: 'active' as const,
    nextSession: 'Tomorrow, 6:00 AM',
  },
  {
    id: 2,
    name: 'Mallakhamb Basics',
    type: 'Batch',
    schedule: 'Tue, Thu \u2022 7:00 AM',
    enrolled: 8,
    capacity: 10,
    status: 'active' as const,
    nextSession: 'Today, 7:00 AM',
  },
  {
    id: 3,
    name: 'Rope Yoga Intermediate',
    type: 'Batch',
    schedule: 'Sat \u2022 8:00 AM',
    enrolled: 6,
    capacity: 12,
    status: 'active' as const,
    nextSession: 'Sat, 8:00 AM',
  },
  {
    id: 4,
    name: '1:1 Personal Training',
    type: 'Personal',
    schedule: 'By appointment',
    enrolled: 4,
    capacity: 6,
    status: 'active' as const,
    nextSession: 'Today, 9:30 AM',
  },
]

// Students data
export const students = [
  { id: 1, name: 'Priya Sharma', email: 'priya@email.com', plan: 'Premium', classes: 2, attendance: 92, joined: 'Jun 2026', status: 'active' as const },
  { id: 2, name: 'Rahul Verma', email: 'rahul@email.com', plan: 'Batch', classes: 1, attendance: 78, joined: 'May 2026', status: 'active' as const },
  { id: 3, name: 'Ananya Gupta', email: 'ananya@email.com', plan: 'Premium', classes: 3, attendance: 95, joined: 'Jun 2026', status: 'active' as const },
  { id: 4, name: 'Vikram Patel', email: 'vikram@email.com', plan: 'Batch', classes: 1, attendance: 65, joined: 'Apr 2026', status: 'warning' as const },
  { id: 5, name: 'Meera Iyer', email: 'meera@email.com', plan: 'Premium', classes: 2, attendance: 88, joined: 'Jun 2026', status: 'active' as const },
  { id: 6, name: 'Arjun Reddy', email: 'arjun@email.com', plan: 'Batch', classes: 2, attendance: 82, joined: 'May 2026', status: 'active' as const },
  { id: 7, name: 'Sneha Kapoor', email: 'sneha@email.com', plan: 'Premium', classes: 1, attendance: 70, joined: 'Jun 2026', status: 'warning' as const },
  { id: 8, name: 'Karthik Menon', email: 'karthik@email.com', plan: 'Batch', classes: 3, attendance: 90, joined: 'Mar 2026', status: 'active' as const },
]

// Bookings data
export const bookings = [
  { id: 1, student: 'Priya Sharma', class: 'Morning Hatha Flow', date: '2026-06-23', time: '6:00 AM', status: 'confirmed' as const, type: 'Batch' },
  { id: 2, student: 'Rahul Verma', class: 'Mallakhamb Basics', date: '2026-06-22', time: '7:00 AM', status: 'confirmed' as const, type: 'Batch' },
  { id: 3, student: 'Ananya Gupta', class: '1:1 Personal Training', date: '2026-06-22', time: '9:30 AM', status: 'pending' as const, type: 'Personal' },
  { id: 4, student: 'Vikram Patel', class: 'Morning Hatha Flow', date: '2026-06-23', time: '6:00 AM', status: 'confirmed' as const, type: 'Batch' },
  { id: 5, student: 'Meera Iyer', class: 'Rope Yoga Intermediate', date: '2026-06-24', time: '8:00 AM', status: 'confirmed' as const, type: 'Batch' },
  { id: 6, student: 'Arjun Reddy', class: 'Mallakhamb Basics', date: '2026-06-22', time: '7:00 AM', status: 'waitlist' as const, type: 'Batch' },
  { id: 7, student: 'Sneha Kapoor', class: '1:1 Personal Training', date: '2026-06-23', time: '5:00 PM', status: 'confirmed' as const, type: 'Personal' },
  { id: 8, student: 'Karthik Menon', class: 'Morning Hatha Flow', date: '2026-06-23', time: '6:00 AM', status: 'confirmed' as const, type: 'Batch' },
]

// Activity log entries
export const activityEntries = [
  { id: 1, student: 'Priya Sharma', type: 'Yoga Session', duration: '60 min', intensity: 'Moderate', calories: 320, date: '2026-06-22', notes: 'Morning Hatha Flow - Good flexibility progress' },
  { id: 2, student: 'Rahul Verma', type: 'Mallakhamb', duration: '45 min', intensity: 'High', calories: 410, date: '2026-06-22', notes: 'Basics class - Pole climbing improved' },
  { id: 3, student: 'Ananya Gupta', type: 'Rope Yoga', duration: '50 min', intensity: 'Moderate', calories: 280, date: '2026-06-21', notes: 'Intermediate - New inversion achieved' },
  { id: 4, student: 'Meera Iyer', type: 'Yoga Session', duration: '60 min', intensity: 'Low', calories: 240, date: '2026-06-21', notes: 'Recovery session - Shoulder mobility work' },
  { id: 5, student: 'Karthik Menon', type: 'Mallakhamb', duration: '60 min', intensity: 'High', calories: 520, date: '2026-06-20', notes: 'Advanced - Rope routines practice' },
  { id: 6, student: 'Arjun Reddy', type: 'Yoga Session', duration: '45 min', intensity: 'Moderate', calories: 290, date: '2026-06-20', notes: 'Breathwork focus - Pranayama progress' },
]

// Payments data
export const payments = [
  { id: 1, student: 'Priya Sharma', plan: 'Premium', amount: 2999, status: 'paid' as const, date: '2026-06-15', method: 'UPI Autopay' },
  { id: 2, student: 'Rahul Verma', plan: 'Batch', amount: 999, status: 'paid' as const, date: '2026-06-15', method: 'UPI Autopay' },
  { id: 3, student: 'Ananya Gupta', plan: 'Premium', amount: 2999, status: 'paid' as const, date: '2026-06-14', method: 'Card' },
  { id: 4, student: 'Vikram Patel', plan: 'Batch', amount: 999, status: 'pending' as const, date: '2026-06-15', method: 'UPI Autopay' },
  { id: 5, student: 'Meera Iyer', plan: 'Premium', amount: 2999, status: 'paid' as const, date: '2026-06-13', method: 'UPI Autopay' },
  { id: 6, student: 'Sneha Kapoor', plan: 'Premium', amount: 2999, status: 'failed' as const, date: '2026-06-15', method: 'UPI Autopay' },
]

// Insight tip
export const insightTip = {
  title: 'Optimization Tip',
  body: 'Reduce step count by 15% for 1:1 aspect ratios to maintain sharpness without artifacting. Your Morning Hatha class has the highest retention \u2014 consider adding a second batch.',
}

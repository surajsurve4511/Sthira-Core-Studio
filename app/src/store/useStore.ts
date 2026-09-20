import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  students as initialStudents,
  classes as initialClasses,
  bookings as initialBookings,
  activityEntries as initialActivityEntries,
  payments as initialPayments,
  promptHistory as initialPromptHistory,
  activityLog as initialActivityLog,
} from '../data/mockData'

// Types
export type Student = typeof initialStudents[0]
export type Class = typeof initialClasses[0]
export type Booking = typeof initialBookings[0]
export type ActivityEntry = typeof initialActivityEntries[0]
export type Payment = typeof initialPayments[0]
export type PromptHistoryItem = typeof initialPromptHistory[0]
export type SystemLogEntry = typeof initialActivityLog[0]

export type User = {
  id: string
  name: string
  role: 'admin' | 'student'
}

interface SthiraStore {
  // State
  students: Student[]
  classes: Class[]
  bookings: Booking[]
  activityEntries: ActivityEntry[]
  payments: Payment[]
  promptHistory: PromptHistoryItem[]
  activityLog: SystemLogEntry[]

  // Auth State
  user: User | null
  login: (user: User) => void
  logout: () => void

  // Student Actions
  addStudent: (student: Omit<Student, 'id'>) => void
  updateStudent: (id: number, updates: Partial<Student>) => void
  deleteStudent: (id: number) => void

  // Class Actions
  addClass: (cls: Omit<Class, 'id'>) => void
  updateClass: (id: number, updates: Partial<Class>) => void
  deleteClass: (id: number) => void

  // Booking Actions
  addBooking: (booking: Omit<Booking, 'id'>) => void
  updateBookingStatus: (id: number, status: Booking['status']) => void

  // Payment Actions
  addPayment: (payment: Omit<Payment, 'id'>) => void

  // Activity Entry Actions
  addActivityEntry: (entry: Omit<ActivityEntry, 'id'>) => void

  // System Log Actions
  addSystemLog: (message: string, type: SystemLogEntry['type']) => void
}

export const useStore = create<SthiraStore>()(
  persist(
    (set) => ({
      // Initial State
      students: initialStudents,
      classes: initialClasses,
      bookings: initialBookings,
      activityEntries: initialActivityEntries,
      payments: initialPayments,
      promptHistory: initialPromptHistory,
      activityLog: initialActivityLog,

      // Auth Initial State
      user: null,

      // Auth Actions
      login: (user) => set({ user }),
      logout: () => set({ user: null }),

      // Actions
      addStudent: (student) =>
        set((state) => {
          const newStudent = { ...student, id: Math.max(0, ...state.students.map(s => s.id)) + 1 }
          const newLog: SystemLogEntry = {
            time: new Date().toLocaleTimeString('en-US', { hour12: false }),
            message: `New student registered: ${student.name}`,
            type: 'success',
          }
          return {
            students: [...state.students, newStudent],
            activityLog: [newLog, ...state.activityLog].slice(0, 50),
          }
        }),
      updateStudent: (id, updates) =>
        set((state) => ({
          students: state.students.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        })),
      deleteStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        })),

      addClass: (cls) =>
        set((state) => {
          const newClass = { ...cls, id: Math.max(0, ...state.classes.map(c => c.id)) + 1 }
          return {
            classes: [...state.classes, newClass],
            activityLog: [
              {
                time: new Date().toLocaleTimeString('en-US', { hour12: false }),
                message: `New class created: ${cls.name}`,
                type: 'success' as const,
              },
              ...state.activityLog,
            ].slice(0, 50),
          }
        }),
      updateClass: (id, updates) =>
        set((state) => ({
          classes: state.classes.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        })),
      deleteClass: (id) =>
        set((state) => ({
          classes: state.classes.filter((c) => c.id !== id),
        })),

      addBooking: (booking) =>
        set((state) => {
          const newBooking = { ...booking, id: Math.max(0, ...state.bookings.map(b => b.id)) + 1 }
          return {
            bookings: [...state.bookings, newBooking],
            activityLog: [
              {
                time: new Date().toLocaleTimeString('en-US', { hour12: false }),
                message: `New booking: ${booking.student} for ${booking.class}`,
                type: 'info' as const,
              },
              ...state.activityLog,
            ].slice(0, 50),
          }
        }),
      updateBookingStatus: (id, status) =>
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
        })),

      addPayment: (payment) =>
        set((state) => {
          const newPayment = { ...payment, id: Math.max(0, ...state.payments.map(p => p.id)) + 1 }
          return {
            payments: [...state.payments, newPayment],
            activityLog: [
              {
                time: new Date().toLocaleTimeString('en-US', { hour12: false }),
                message: `Payment received: ₹${payment.amount} (${payment.plan})`,
                type: 'success' as const,
              },
              ...state.activityLog,
            ].slice(0, 50),
          }
        }),

      addActivityEntry: (entry) =>
        set((state) => {
          const newEntry = { ...entry, id: Math.max(0, ...state.activityEntries.map(e => e.id)) + 1 }
          return {
            activityEntries: [...state.activityEntries, newEntry],
          }
        }),

      addSystemLog: (message, type) =>
        set((state) => ({
          activityLog: [
            { time: new Date().toLocaleTimeString('en-US', { hour12: false }), message, type },
            ...state.activityLog,
          ].slice(0, 50),
        })),
    }),
    {
      name: 'sthira-core-storage',
    }
  )
)

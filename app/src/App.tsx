import { Routes, Route } from 'react-router'
import { Suspense, lazy } from 'react'
import MainLayout from './components/layout/MainLayout'
import PublicLayout from './components/layout/PublicLayout'
import StudentLayout from './components/layout/StudentLayout'
import LoadingScreen from './components/LoadingScreen'

// Public & Auth Pages
const Home = lazy(() => import('./pages/public/Home'))
const PublicClasses = lazy(() => import('./pages/public/PublicClasses'))
const Pricing = lazy(() => import('./pages/public/Pricing'))
const Login = lazy(() => import('./pages/auth/Login'))
const Signup = lazy(() => import('./pages/auth/Signup'))

// Student Pages
const StudentDashboard = lazy(() => import('./pages/student/StudentDashboard'))
const StudentBookings = lazy(() => import('./pages/student/StudentBookings'))
const StudentBilling = lazy(() => import('./pages/student/StudentBilling'))

// Admin Pages
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ClassesPage = lazy(() => import('./pages/ClassesPage'))
const StudentsPage = lazy(() => import('./pages/StudentsPage'))
const BookingsPage = lazy(() => import('./pages/BookingsPage'))
const ActivityPage = lazy(() => import('./pages/ActivityPage'))
const PaymentsPage = lazy(() => import('./pages/PaymentsPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

function LazyPage({ Component }: { Component: React.ComponentType }) {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Component />
    </Suspense>
  )
}

import { useStore } from './store/useStore'
import { Navigate } from 'react-router'

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user } = useStore()
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LazyPage Component={Home} />} />
        <Route path="/classes" element={<LazyPage Component={PublicClasses} />} />
        <Route path="/pricing" element={<LazyPage Component={Pricing} />} />
        <Route path="/login" element={<LazyPage Component={Login} />} />
        <Route path="/signup" element={<LazyPage Component={Signup} />} />
      </Route>

      {/* Student Portal Routes */}
      <Route path="/portal" element={<StudentLayout />}>
        <Route index element={<LazyPage Component={StudentDashboard} />} />
        <Route path="bookings" element={<LazyPage Component={StudentBookings} />} />
        <Route path="billing" element={<LazyPage Component={StudentBilling} />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminRoute><MainLayout /></AdminRoute>}>
        <Route index element={<LazyPage Component={Dashboard} />} />
        <Route path="classes" element={<LazyPage Component={ClassesPage} />} />
        <Route path="students" element={<LazyPage Component={StudentsPage} />} />
        <Route path="bookings" element={<LazyPage Component={BookingsPage} />} />
        <Route path="activity" element={<LazyPage Component={ActivityPage} />} />
        <Route path="payments" element={<LazyPage Component={PaymentsPage} />} />
        <Route path="settings" element={<LazyPage Component={SettingsPage} />} />
      </Route>
    </Routes>
  )
}

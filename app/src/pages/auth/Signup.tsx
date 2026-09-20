import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { Hexagon, UserPlus } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function Signup() {
  const navigate = useNavigate()
  const { login, addStudent } = useStore()
  
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulate signup
    const newStudent = {
      name,
      email,
      plan: 'Basic' as const,
      status: 'active' as const,
      joined: new Date().toISOString().split('T')[0],
      classes: 0,
      attendance: 0
    }
    
    // In a real app, this would hit an API.
    // For this prototype, we'll manually push the new student into the store
    addStudent(newStudent)
    
    // Auto login
    login({ id: `s_${Date.now()}`, name, role: 'student' })
    navigate('/portal')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-md bg-surface border border-white/[0.03] rounded-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <Hexagon className="h-12 w-12 text-accent-lime mb-4" />
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-text-secondary text-sm mt-1">Start your journey with Sthira Core</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 px-3 bg-void border border-white/[0.05] rounded-lg text-white focus:outline-none focus:border-accent-lime/50"
              placeholder="Jane Doe"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 px-3 bg-void border border-white/[0.05] rounded-lg text-white focus:outline-none focus:border-accent-lime/50"
              placeholder="jane@example.com"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-10 px-3 bg-void border border-white/[0.05] rounded-lg text-white focus:outline-none focus:border-accent-lime/50"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full h-10 mt-6 bg-accent-lime text-void font-semibold rounded-lg hover:bg-accent-lime/90 transition-colors flex items-center justify-center gap-2"
          >
            <UserPlus className="h-4 w-4" />
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account? <Link to="/login" className="text-accent-lime hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Hexagon, Lock } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useStore()
  
  const [role, setRole] = useState<'student' | 'admin'>('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulate authentication
    if (role === 'admin') {
      login({ id: 'a1', name: 'Admin User', role: 'admin' })
      navigate('/admin')
    } else {
      login({ id: 's1', name: 'John Doe', role: 'student' })
      navigate('/portal')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md bg-surface border border-white/[0.03] rounded-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <Hexagon className="h-12 w-12 text-accent-cyan mb-4" />
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p className="text-text-secondary text-sm mt-1">Sign in to your account to continue</p>
        </div>

        <div className="flex bg-void rounded-lg p-1 mb-8 border border-white/[0.03]">
          <button
            onClick={() => setRole('student')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${role === 'student' ? 'bg-surface text-white shadow-sm' : 'text-text-secondary hover:text-white'}`}
          >
            Student
          </button>
          <button
            onClick={() => setRole('admin')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${role === 'admin' ? 'bg-surface text-white shadow-sm' : 'text-text-secondary hover:text-white'}`}
          >
            Administrator
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 px-3 bg-void border border-white/[0.05] rounded-lg text-white focus:outline-none focus:border-accent-cyan/50"
              placeholder={role === 'admin' ? 'admin@sthira.com' : 'student@example.com'}
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-white">Password</label>
              <a href="#" className="text-xs text-accent-cyan hover:underline">Forgot?</a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-10 px-3 bg-void border border-white/[0.05] rounded-lg text-white focus:outline-none focus:border-accent-cyan/50"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full h-10 mt-6 bg-accent-cyan text-void font-semibold rounded-lg hover:bg-accent-cyan/90 transition-colors flex items-center justify-center gap-2"
          >
            <Lock className="h-4 w-4" />
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}

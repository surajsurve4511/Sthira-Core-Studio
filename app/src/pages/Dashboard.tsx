import { useState } from 'react'
import {
  Users,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  Play,
  Pause,
  RotateCcw,
  Zap,
  CheckCircle2,
  Clock,
  AlertCircle,
  Cpu,
  Layers,
  Box,
} from 'lucide-react'
import LuminousCore from '../components/effects/LuminousCore'
import FluidTraceGraph from '../components/effects/FluidTraceGraph'
import { useStore } from '../store/useStore'

const statusCards = [
  { label: 'GPU Load', value: '45%', subtitle: 'NVIDIA A100 \u2022 Optimal', icon: Cpu },
  { label: 'Queue Depth', value: '12 Tasks', subtitle: 'Avg. wait 4s', icon: Layers },
  { label: 'Active Models', value: '3 Running', subtitle: 'SDXL, Kandinsky, Flux', icon: Box },
]

function StatusCard({ label, value, subtitle, icon: Icon }: { label: string; value: string; subtitle: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="rounded-xl border border-white/[0.03] bg-surface p-4 transition-colors duration-200 hover:bg-white/[0.02]">
      <div className="mb-2 flex items-center gap-2">
        <Icon className="h-4 w-4 text-text-muted" />
        <p className="text-xs font-medium text-text-muted">{label}</p>
      </div>
      <p className="text-2xl font-medium tracking-tight text-white">{value}</p>
      <p className="mt-0.5 text-xs text-text-secondary">{subtitle}</p>
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  trend,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  trend?: string
}) {
  return (
    <div className="rounded-xl border border-white/[0.03] bg-surface p-4 transition-colors duration-200 hover:bg-white/[0.02]">
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-tinted">
          <Icon className="h-4.5 w-4.5 text-accent-lime" />
        </div>
        {trend && (
          <span className="flex items-center gap-0.5 text-xs font-medium text-accent-lime">
            <TrendingUp className="h-3 w-3" />
            {trend}
          </span>
        )}
      </div>
      <p className="mt-3 text-2xl font-medium tracking-tight text-white">{value}</p>
      <p className="mt-0.5 text-xs text-text-secondary">{label}</p>
    </div>
  )
}

function ActivityLogEntry({
  time,
  message,
  type,
}: {
  time: string
  message: string
  type: 'success' | 'info'
}) {
  return (
    <div className="flex items-start gap-3 py-2">
      <span className="mt-0.5 text-xs tabular-nums text-text-muted">{time}</span>
      <div className="flex items-center gap-1.5">
        {type === 'success' ? (
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent-lime" />
        ) : (
          <Clock className="h-3.5 w-3.5 shrink-0 text-accent-cyan" />
        )}
        <span className="text-xs text-text-secondary">{message}</span>
      </div>
    </div>
  )
}

function PromptHistoryItem({
  prompt,
  timestamp,
}: {
  prompt: string
  timestamp: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg p-2 transition-colors duration-200 hover:bg-white/[0.02]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-tinted">
        <Zap className="h-4 w-4 text-accent-cyan" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-text-secondary">{prompt}</p>
      </div>
      <span className="shrink-0 text-xs text-text-muted">{timestamp}</span>
    </div>
  )
}

export default function Dashboard() {
  const [isPlaying, setIsPlaying] = useState(true)
  
  // Use Zustand store
  const { students, classes, payments, activityLog, promptHistory } = useStore()

  // Calculate metrics dynamically
  const metrics = {
    totalStudents: students.length,
    activeClasses: classes.filter(c => c.status === 'active').length,
    monthlyRevenue: payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0),
    attendanceRate: Math.round(students.reduce((a, s) => a + s.attendance, 0) / (students.length || 1)),
  }
  
  // Keep the insight tip static for now
  const insightTip = {
    title: 'Optimization Tip',
    body: 'Reduce step count by 15% for 1:1 aspect ratios to maintain sharpness without artifacting. Your Morning Hatha class has the highest retention — consider adding a second batch.',
  }

  return (
    <div className="p-6">
      {/* Metric Cards Row */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        <MetricCard icon={Users} label="Total Students" value={String(metrics.totalStudents)} trend="+12%" />
        <MetricCard icon={CalendarDays} label="Active Classes" value={String(metrics.activeClasses)} />
        <MetricCard icon={IndianRupee} label="Monthly Revenue" value={`\u20b9${metrics.monthlyRevenue.toLocaleString()}`} trend="+8%" />
        <MetricCard icon={TrendingUp} label="Attendance Rate" value={`${metrics.attendanceRate}%`} />
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-[1fr_1.5fr_1fr] gap-4">
        {/* Left Column - Performance & Status */}
        <div className="flex flex-col gap-4">
          {/* Hero Chart */}
          <div className="h-[240px] overflow-hidden rounded-xl border border-white/[0.03] bg-surface">
            <div className="flex items-center justify-between px-4 pt-3">
              <p className="text-xs font-medium text-text-muted">GPU Activity</p>
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-accent-lime" />
            </div>
            <FluidTraceGraph />
          </div>

          {/* Status Cards */}
          {statusCards.map((card) => (
            <StatusCard key={card.label} label={card.label} value={card.value} subtitle={card.subtitle} icon={card.icon} />
          ))}
        </div>

        {/* Center Column - Media Stage */}
        <div className="flex flex-col gap-4">
          {/* Media Stage */}
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/[0.03] bg-void">
            <LuminousCore />

            {/* Floating Controls */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-tinted/80 px-3 py-2 backdrop-blur-sm">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="rounded p-1.5 text-white transition-colors hover:bg-white/10"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button className="rounded p-1.5 text-white transition-colors hover:bg-white/10">
                <RotateCcw className="h-4 w-4" />
              </button>
              <div className="mx-1 h-4 w-px bg-white/10" />
              <button className="flex items-center gap-1.5 rounded px-2 py-1 text-xs text-text-secondary transition-colors hover:bg-white/10 hover:text-white">
                <Zap className="h-3 w-3" />
                Enhance
              </button>
            </div>

            {/* Stage Label */}
            <div className="absolute left-4 top-4">
              <p className="text-xs text-text-muted">Generation Canvas</p>
              <p className="text-sm font-medium text-white">Idle \u2014 Waiting for prompt</p>
            </div>
          </div>

          {/* Prompt History */}
          <div className="flex-1 rounded-xl border border-white/[0.03] bg-surface p-4">
            <p className="mb-3 text-xs font-medium text-text-muted">Recent Prompts</p>
            <div className="flex flex-col">
              {promptHistory.map((item) => (
                <PromptHistoryItem key={item.id} prompt={item.prompt} timestamp={item.timestamp} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - System Log & Insights */}
        <div className="flex flex-col gap-4">
          {/* Activity Feed */}
          <div className="flex-1 rounded-xl border border-white/[0.03] bg-surface p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-text-muted">System Log</p>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-lime" />
            </div>
            <div className="flex flex-col">
              {activityLog.map((entry, i) => (
                <ActivityLogEntry key={i} time={entry.time} message={entry.message} type={entry.type} />
              ))}
            </div>
          </div>

          {/* Insight Card */}
          <div className="rounded-xl border border-white/[0.03] bg-surface p-4">
            <div className="mb-2 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-accent-cyan" />
              <p className="text-sm font-medium text-white">{insightTip.title}</p>
            </div>
            <p className="text-xs leading-relaxed text-text-secondary">{insightTip.body}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

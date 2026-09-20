import { useState } from 'react'
import {
  User,
  Shield,
  Lock,
  Eye,
  Save,
  CheckCircle2,
  FileText,
} from 'lucide-react'

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: 'Sthira Yog Instructor',
    email: 'instructor@sthirayog.com',
    phone: '+91 98765 43210',
    bio: 'Lead Yoga, Rope Yoga & Mallakhamb Instructor. 15+ years of practice.',
  })

  const [consent, setConsent] = useState({
    dataCollection: true,
    healthData: true,
    thirdParty: false,
    analytics: true,
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6">
      <div className="mx-auto max-w-3xl">
        {/* Profile Section */}
        <div className="mb-6 rounded-xl border border-white/[0.03] bg-surface p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tinted">
              <User className="h-5 w-5 text-accent-lime" />
            </div>
            <div>
              <h2 className="text-base font-medium text-white">Profile</h2>
              <p className="text-xs text-text-muted">Your instructor profile information</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Display Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full rounded-lg border border-white/[0.03] bg-void px-3 py-2 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full rounded-lg border border-white/[0.03] bg-void px-3 py-2 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Phone</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full rounded-lg border border-white/[0.03] bg-void px-3 py-2 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Certifications</label>
                <input
                  type="text"
                  value="Yoga Alliance RYT-500"
                  readOnly
                  className="w-full rounded-lg border border-white/[0.03] bg-void px-3 py-2 text-sm text-text-muted"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                rows={3}
                className="w-full rounded-lg border border-white/[0.03] bg-void px-3 py-2 text-sm text-white placeholder:text-text-muted focus:border-accent-lime/30 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* DPDP Consent Section */}
        <div className="mb-6 rounded-xl border border-white/[0.03] bg-surface p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tinted">
              <Shield className="h-5 w-5 text-accent-cyan" />
            </div>
            <div>
              <h2 className="text-base font-medium text-white">DPDP Consent Management</h2>
              <p className="text-xs text-text-muted">Control how student data is collected and used</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { key: 'dataCollection', label: 'Personal Data Collection', desc: 'Collect name, email, and contact information from students' },
              { key: 'healthData', label: 'Health Data Processing', desc: 'Process activity logs, wellness metrics, and health-related data' },
              { key: 'thirdParty', label: 'Third-Party Sharing', desc: 'Share anonymized data with wellness analytics partners' },
              { key: 'analytics', label: 'Usage Analytics', desc: 'Track platform usage to improve the experience' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-white/[0.03] bg-void px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="text-xs text-text-muted">{item.desc}</p>
                </div>
                <button
                  onClick={() =>
                    setConsent({ ...consent, [item.key]: !consent[item.key as keyof typeof consent] })
                  }
                  className={`relative h-5 w-9 rounded-full transition-colors ${
                    consent[item.key as keyof typeof consent] ? 'bg-accent-lime' : 'bg-tinted'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                      consent[item.key as keyof typeof consent] ? 'translate-x-4' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Documents */}
        <div className="mb-6 rounded-xl border border-white/[0.03] bg-surface p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tinted">
              <FileText className="h-5 w-5 text-accent-magenta" />
            </div>
            <div>
              <h2 className="text-base font-medium text-white">Compliance Documents</h2>
              <p className="text-xs text-text-muted">Legal and regulatory documents</p>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { label: 'Terms of Service', status: 'Published', date: 'Jun 15, 2026' },
              { label: 'Privacy Policy', status: 'Published', date: 'Jun 15, 2026' },
              { label: 'DPDP Consent Form', status: 'Active', date: 'Jun 20, 2026' },
              { label: 'Health Data Disclaimer', status: 'Published', date: 'Jun 18, 2026' },
              { label: 'Liability Waiver', status: 'Pending Review', date: '-' },
            ].map((doc) => (
              <div
                key={doc.label}
                className="flex items-center justify-between rounded-lg border border-white/[0.03] bg-void px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-text-muted" />
                  <span className="text-sm text-white">{doc.label}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`text-xs ${
                      doc.status === 'Published' || doc.status === 'Active'
                        ? 'text-accent-lime'
                        : 'text-accent-cyan'
                    }`}
                  >
                    {doc.status}
                  </span>
                  <span className="text-xs text-text-muted">{doc.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="mb-6 rounded-xl border border-white/[0.03] bg-surface p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tinted">
              <Lock className="h-5 w-5 text-accent-magenta" />
            </div>
            <div>
              <h2 className="text-base font-medium text-white">Security</h2>
              <p className="text-xs text-text-muted">Password and authentication settings</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Current Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value="********"
                    readOnly
                    className="w-full rounded-lg border border-white/[0.03] bg-void px-3 py-2 text-sm text-white"
                  />
                  <Eye className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Two-Factor Auth</label>
                <div className="flex h-[34px] items-center gap-2 rounded-lg border border-accent-lime/30 bg-accent-lime/5 px-3">
                  <CheckCircle2 className="h-4 w-4 text-accent-lime" />
                  <span className="text-sm text-accent-lime">Enabled</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-all ${
              saved
                ? 'bg-accent-lime text-void'
                : 'bg-accent-lime text-void hover:opacity-90'
            }`}
          >
            {saved ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Moon, Sun, Bell, Shield, Globe, Trash2, Save, Eye, EyeOff } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export default function SettingsPage() {
  const { isDark, toggle } = useTheme();
  const [notifications, setNotifications] = useState({ email: true, push: false, weekly: true });
  const [showPassword, setShowPassword] = useState(false);

  const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={`w-11 h-6 rounded-full transition-colors relative ${enabled ? 'bg-blue-500' : isDark ? 'bg-gray-700' : 'bg-gray-300'}`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-5 h-5 rounded-full bg-white absolute top-0.5 shadow-sm"
      />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Settings</h1>
        <p className={`mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-3 mb-6">
          <User className="w-5 h-5 text-blue-500" />
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Profile</h2>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xl font-bold">
            U
          </div>
          <button className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            isDark ? 'border-white/10 text-gray-300 hover:bg-white/5' : 'border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}>
            Change Avatar
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Full Name</label>
            <input
              type="text"
              defaultValue="John Doe"
              className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${
                isDark ? 'bg-white/5 border border-white/10 text-white focus:border-blue-500/50' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-blue-500'
              }`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
            <input
              type="email"
              defaultValue="john@example.com"
              className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${
                isDark ? 'bg-white/5 border border-white/10 text-white focus:border-blue-500/50' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-blue-500'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Theme */}
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDark ? <Moon className="w-5 h-5 text-blue-500" /> : <Sun className="w-5 h-5 text-blue-500" />}
            <div>
              <h2 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Theme</h2>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Currently using {isDark ? 'dark' : 'light'} mode
              </p>
            </div>
          </div>
          <Toggle enabled={isDark} onToggle={toggle} />
        </div>
      </div>

      {/* Notifications */}
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-blue-500" />
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Notifications</h2>
        </div>

        <div className="space-y-4">
          {[
            { key: 'email', label: 'Email Notifications', desc: 'Receive analysis results via email' },
            { key: 'push', label: 'Push Notifications', desc: 'Get notified about new features' },
            { key: 'weekly', label: 'Weekly Digest', desc: 'Career tips and insights every week' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.label}</div>
                <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{item.desc}</div>
              </div>
              <Toggle
                enabled={notifications[item.key as keyof typeof notifications]}
                onToggle={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Change Password */}
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-blue-500" />
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Change Password</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Current Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${
                  isDark ? 'bg-white/5 border border-white/10 text-white focus:border-blue-500/50' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-blue-500'
                }`}
              />
              <button onClick={() => setShowPassword(!showPassword)} className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>New Password</label>
            <input
              type="password"
              className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${
                isDark ? 'bg-white/5 border border-white/10 text-white focus:border-blue-500/50' : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-blue-500'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Language */}
      <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-blue-500" />
            <div>
              <h2 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Language</h2>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Select your preferred language</p>
            </div>
          </div>
          <select className={`px-3 py-2 rounded-lg text-sm outline-none ${
            isDark ? 'bg-white/5 border border-white/10 text-white' : 'bg-gray-50 border border-gray-200 text-gray-900'
          }`}>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
            <option>German</option>
            <option>Hindi</option>
          </select>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25 flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Changes
        </motion.button>
        <button className="px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors flex items-center gap-2">
          <Trash2 className="w-4 h-4" /> Delete Account
        </button>
      </div>
    </div>
  );
}

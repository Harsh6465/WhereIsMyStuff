import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { User, Mail, Phone, Camera, Save, LogOut, CheckCircle, Lock, Bell, Trash2, Eye, EyeOff } from 'lucide-react';
import { Layout } from '../components/Layout';
import { BlurText } from '../components/BlurText';
import { authService } from '../utils/auth';
import { db } from '../utils/database';

export function Profile() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const fileRef = useRef<HTMLInputElement>(null);

  const lostItems = user ? db.getLostItemsByUser(user.id) : [];
  const foundItems = user ? db.getFoundItemsByUser(user.id) : [];
  const resolved = [...lostItems, ...foundItems].filter(i => i.status === 'resolved').length;

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });
  const [settings, setSettings] = useState({
    profileVisible: true,
    allowTracking: true,
    messageNotifs: true,
    matchNotifs: true,
    activityNotifs: false,
  });
  const [profilePic, setProfilePic] = useState<string | null>(user?.profilePicture || null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setProfilePic(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setError('');
    if (!form.name.trim()) {
      setError('Name cannot be empty');
      return;
    }
    authService.updateProfile({
      name: form.name.trim(),
      phone: form.phone.trim(),
      profilePicture: profilePic || undefined,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0014] to-[#1a0033] px-4 md:px-8 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-8 rounded-3xl bg-gradient-to-r from-black via-[#240046] to-[#3c096c] text-white relative overflow-hidden border border-[#9d4edd]/30 shadow-2xl shadow-[#9d4edd]/20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#9d4edd]/20 to-[#e4c1f9]/10 rounded-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#e4c1f9] to-[#f472b6] bg-clip-text text-transparent">
                <BlurText text="My Profile" />
              </h1>
              <p className="text-gray-300 text-lg">Manage your account and preferences</p>
            </div>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-[#9d4edd]/30 backdrop-blur-xl shadow-2xl shadow-[#9d4edd]/20 mb-6 overflow-hidden relative"
          >
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#9d4edd] rounded-full mix-blend-screen opacity-10 blur-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center border-2 border-[#e4c1f9]/40 shadow-lg shadow-[#9d4edd]/50">
                    {profilePic ? (
                      <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-5xl text-white font-bold">{user?.name?.[0] || 'U'}</span>
                    )}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fileRef.current?.click()}
                    className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-[#9d4edd] to-[#c77dff] rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-[#9d4edd]/50 transition-all shadow-md border border-[#e4c1f9]/50"
                  >
                    <Camera size={16} />
                  </motion.button>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
                </motion.div>

                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-white mb-1">{user?.name}</h2>
                  <p className="text-[#e4c1f9] mb-1 flex items-center gap-2"><Mail size={16} /> {user?.email}</p>
                  <p className="text-sm text-gray-400">
                    Member since {new Date(user?.createdAt || '').toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#9d4edd]/30">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-red-400 to-red-500 bg-clip-text text-transparent">{lostItems.length}</p>
                  <p className="text-xs text-gray-400 mt-1">Lost Reports</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-[#9d4edd] to-[#e4c1f9] bg-clip-text text-transparent">{foundItems.length}</p>
                  <p className="text-xs text-gray-400 mt-1">Found Reports</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">{resolved}</p>
                  <p className="text-xs text-gray-400 mt-1">Resolved</p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Edit Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-[#9d4edd]/30 backdrop-blur-xl shadow-2xl shadow-[#9d4edd]/20 mb-6"
          >
            <h3 className="font-bold text-white mb-6 flex items-center gap-2 text-2xl">
              <User size={24} className="text-[#e4c1f9]" />
              <BlurText text="Edit Profile" />
            </h3>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-red-500/20 border border-red-500/30 text-red-300 rounded-xl text-sm"
              >
                {error}
              </motion.div>
            )}

            {saved && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-xl text-sm flex items-center gap-2"
              >
                <CheckCircle size={18} />
                Profile updated successfully!
              </motion.div>
            )}

            <div className="space-y-5">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-[#e4c1f9] mb-2 flex items-center gap-2">
                  <User size={16} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#9d4edd]/30 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent transition-all focus:bg-white/10 focus:shadow-lg focus:shadow-[#9d4edd]/30"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <label className="block text-sm font-medium text-[#e4c1f9] mb-2 flex items-center gap-2">
                  <Mail size={16} />
                  Email Address
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full px-4 py-3 border border-gray-500/20 rounded-xl bg-gray-500/10 text-gray-400 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-[#e4c1f9] mb-2 flex items-center gap-2">
                  <Phone size={16} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#9d4edd]/30 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent transition-all focus:bg-white/10 focus:shadow-lg focus:shadow-[#9d4edd]/30"
                />
              </motion.div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#9d4edd]/50 transition-all border border-[#e4c1f9]/30"
              >
                <Save size={20} />
                Save Changes
              </motion.button>
            </div>
          </motion.div>

          {/* Privacy Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-[#9d4edd]/30 backdrop-blur-xl shadow-2xl shadow-[#9d4edd]/20 mb-6"
          >
            <h3 className="font-bold text-white mb-6 flex items-center gap-2 text-2xl">
              <Eye size={24} className="text-[#e4c1f9]" />
              <BlurText text="Privacy Settings" />
            </h3>

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-[#9d4edd]/20 hover:border-[#9d4edd]/50 transition-all"
              >
                <span className="text-white text-sm">Show profile to campus</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings({ ...settings, profileVisible: !settings.profileVisible })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.profileVisible ? 'bg-emerald-500' : 'bg-gray-500'}`}
                >
                  <motion.div
                    animate={{ x: settings.profileVisible ? 24 : 2 }}
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  />
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-[#9d4edd]/20 hover:border-[#9d4edd]/50 transition-all"
              >
                <span className="text-white text-sm">Allow item tracking & matching</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings({ ...settings, allowTracking: !settings.allowTracking })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.allowTracking ? 'bg-emerald-500' : 'bg-gray-500'}`}
                >
                  <motion.div
                    animate={{ x: settings.allowTracking ? 24 : 2 }}
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Notification Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-blue-500/20 backdrop-blur-xl shadow-2xl shadow-blue-500/20 mb-6"
          >
            <h3 className="font-bold text-white mb-6 flex items-center gap-2 text-2xl">
              <Bell size={24} className="text-blue-400" />
              <BlurText text="Notification Settings" />
            </h3>

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-blue-500/20 hover:border-blue-500/50 transition-all"
              >
                <span className="text-white text-sm">Potential match notifications</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings({ ...settings, matchNotifs: !settings.matchNotifs })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.matchNotifs ? 'bg-blue-500' : 'bg-gray-500'}`}
                >
                  <motion.div
                    animate={{ x: settings.matchNotifs ? 24 : 2 }}
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  />
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-blue-500/20 hover:border-blue-500/50 transition-all"
              >
                <span className="text-white text-sm">New message notifications</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings({ ...settings, messageNotifs: !settings.messageNotifs })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.messageNotifs ? 'bg-blue-500' : 'bg-gray-500'}`}
                >
                  <motion.div
                    animate={{ x: settings.messageNotifs ? 24 : 2 }}
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  />
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-blue-500/20 hover:border-blue-500/50 transition-all"
              >
                <span className="text-white text-sm">Activity & updates</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings({ ...settings, activityNotifs: !settings.activityNotifs })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.activityNotifs ? 'bg-blue-500' : 'bg-gray-500'}`}
                >
                  <motion.div
                    animate={{ x: settings.activityNotifs ? 24 : 2 }}
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Account Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-red-500/20 backdrop-blur-xl shadow-2xl shadow-red-500/20"
          >
            <h3 className="font-bold text-white mb-6 flex items-center gap-2 text-2xl">
              <Lock size={24} className="text-red-400" />
              <BlurText text="Account Actions" />
            </h3>

            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="w-full py-3 rounded-xl border border-orange-500/50 text-orange-400 font-medium flex items-center justify-center gap-2 hover:bg-orange-500/10 hover:border-orange-500 transition-all hover:shadow-lg hover:shadow-orange-500/30"
              >
                <LogOut size={20} />
                Sign Out
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl border border-red-500/50 text-red-400 font-medium flex items-center justify-center gap-2 hover:bg-red-500/10 hover:border-red-500 transition-all hover:shadow-lg hover:shadow-red-500/30"
              >
                <Trash2 size={20} />
                Delete Account
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
}

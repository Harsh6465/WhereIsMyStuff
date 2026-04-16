import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { AlertCircle, Package, Search, FileText, MessageSquare, CheckCircle, TrendingUp, Clock, Zap } from 'lucide-react';
import { Layout } from '../components/Layout';
import { BlurText } from '../components/BlurText';
import { authService } from '../utils/auth';
import { db, LostItem, FoundItem } from '../utils/database';

export function Dashboard() {
  const user = authService.getCurrentUser();
  const [stats, setStats] = useState({ lost: 0, found: 0, messages: 0, resolved: 0 });
  const [recentLost, setRecentLost] = useState<LostItem[]>([]);
  const [recentFound, setRecentFound] = useState<FoundItem[]>([]);

  useEffect(() => {
    const lostItems = db.getLostItems();
    const foundItems = db.getFoundItems();
    const messages = db.getMessages();
    const resolved = [...lostItems, ...foundItems].filter(i => i.status === 'resolved').length;

    setStats({
      lost: lostItems.length,
      found: foundItems.length,
      messages: messages.filter(m => m.receiverId === user?.id && !m.read).length,
      resolved,
    });

    setRecentLost(lostItems.slice(-3).reverse());
    setRecentFound(foundItems.slice(-3).reverse());
  }, [user?.id]);

  const quickActions = [
    {
      title: 'Report Lost Item',
      description: 'Lost something? Let the community help you find it.',
      icon: AlertCircle,
      to: '/report-lost',
      gradient: 'from-red-500 to-orange-500',
      bg: 'bg-red-50',
    },
    {
      title: 'Report Found Item',
      description: 'Found something? Help reunite it with its owner.',
      icon: Package,
      to: '/report-found',
      gradient: 'from-[#9d4edd] to-[#c77dff]',
      bg: 'bg-purple-50',
    },
    {
      title: 'Browse Items',
      description: 'Search through all reported lost and found items.',
      icon: Search,
      to: '/browse',
      gradient: 'from-blue-500 to-cyan-500',
      bg: 'bg-blue-50',
    },
    {
      title: 'My Reports',
      description: 'Track all your reported lost and found items.',
      icon: FileText,
      to: '/my-reports',
      gradient: 'from-green-500 to-emerald-500',
      bg: 'bg-green-50',
    },
  ];

  const statCards = [
    { label: 'Lost Items', value: stats.lost, icon: AlertCircle, gradient: 'from-red-500 to-pink-500', glowColor: 'shadow-red-500/50' },
    { label: 'Found Items', value: stats.found, icon: Package, gradient: 'from-[#9d4edd] to-[#e4c1f9]', glowColor: 'shadow-purple-500/50' },
    { label: 'Unread Msgs', value: stats.messages, icon: MessageSquare, gradient: 'from-blue-500 to-cyan-500', glowColor: 'shadow-blue-500/50' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle, gradient: 'from-emerald-500 to-green-500', glowColor: 'shadow-green-500/50' },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-[#0a0014] to-[#1a0033] px-4 md:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-8 rounded-3xl bg-gradient-to-r from-black via-[#240046] to-[#3c096c] text-white relative overflow-hidden border border-[#9d4edd]/30 shadow-2xl shadow-[#9d4edd]/20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#9d4edd]/20 to-[#e4c1f9]/10 rounded-3xl pointer-events-none"></div>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#9d4edd] rounded-full mix-blend-screen opacity-10 blur-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-[#e4c1f9] text-sm font-medium mb-2 flex items-center gap-2"
              >
                <Zap size={16} /> Welcome back 👋
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#e4c1f9] to-[#f472b6] bg-clip-text text-transparent"
              >
                {user?.name || 'Student'}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-lg"
              >
                Here's what's happening on your campus today.
              </motion.p>
            </div>
          </motion.div>

          {/* Stat Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, staggerChildren: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {statCards.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5, boxShadow: `0 20px 40px rgba(157, 78, 221, 0.3)` }}
                  className={`group relative rounded-2xl p-6 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-[#9d4edd]/30 backdrop-blur-xl overflow-hidden cursor-pointer transition-all ${stat.glowColor} shadow-lg`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#9d4edd]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-4 shadow-lg shadow-current/50`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp size={24} className="text-[#9d4edd]" />
              <BlurText text="Quick Actions" />
            </h2>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {quickActions.map((action, i) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Link
                      to={action.to}
                      className="group block h-full rounded-2xl p-6 bg-gradient-to-br from-[#1a0033]/60 to-[#240046]/40 border border-[#9d4edd]/20 backdrop-blur-xl hover:border-[#9d4edd]/60 hover:shadow-2xl hover:shadow-[#9d4edd]/30 transition-all relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#9d4edd]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                      <div className="relative z-10">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 shadow-lg shadow-current/50 group-hover:shadow-xl group-hover:shadow-current/70 transition-all`}>
                          <Icon className="text-white" size={28} />
                        </div>
                        <h3 className="font-bold text-white mb-2 group-hover:text-[#e4c1f9] transition-colors text-lg">
                          {action.title}
                        </h3>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                          {action.description}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Clock size={24} className="text-[#e4c1f9]" />
              <BlurText text="Recent Activity" />
            </h2>
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              {/* Recent Lost Items */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl p-6 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-red-500/20 backdrop-blur-xl overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <AlertCircle size={20} className="text-red-400" />
                    Lost Items
                  </h3>
                  <Link to="/browse" className="text-[#e4c1f9] hover:text-[#f472b6] text-sm font-medium transition-colors">
                    View All →
                  </Link>
                </div>
                {recentLost.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">No lost items reported yet</p>
                ) : (
                  <div className="space-y-3">
                    {recentLost.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link
                          to={`/item/${item.id}`}
                          className="flex items-start gap-3 p-4 rounded-xl bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/30 transition-all group"
                        >
                          {item.image ? (
                            <img src={item.image} alt={item.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0 group-hover:shadow-lg group-hover:shadow-red-500/30 transition-all" />
                          ) : (
                            <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                              <AlertCircle className="text-white" size={24} />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-white text-sm group-hover:text-[#e4c1f9] transition-colors truncate">{item.title}</p>
                            <p className="text-xs text-gray-400">{item.location}</p>
                            <p className="text-xs text-gray-500 mt-1">{new Date(item.createdAt).toLocaleDateString()}</p>
                          </div>
                          <span className={`flex-shrink-0 px-2 py-1 text-xs rounded-full font-medium ${item.status === 'resolved' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-red-500/20 text-red-300 border border-red-500/30'}`}>
                            {item.status}
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Recent Found Items */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl p-6 bg-gradient-to-br from-[#1a0033]/80 to-[#0a0014]/80 border border-[#9d4edd]/20 backdrop-blur-xl overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Package size={20} className="text-[#e4c1f9]" />
                    Found Items
                  </h3>
                  <Link to="/browse" className="text-[#e4c1f9] hover:text-[#f472b6] text-sm font-medium transition-colors">
                    View All →
                  </Link>
                </div>
                {recentFound.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">No found items reported yet</p>
                ) : (
                  <div className="space-y-3">
                    {recentFound.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link
                          to={`/item/${item.id}`}
                          className="flex items-start gap-3 p-4 rounded-xl bg-purple-500/5 hover:bg-purple-500/10 border border-[#9d4edd]/10 hover:border-[#9d4edd]/30 transition-all group"
                        >
                          {item.image ? (
                            <img src={item.image} alt={item.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all" />
                          ) : (
                            <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#9d4edd] to-[#e4c1f9] flex items-center justify-center flex-shrink-0">
                              <Package className="text-white" size={24} />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-white text-sm group-hover:text-[#e4c1f9] transition-colors truncate">{item.title}</p>
                            <p className="text-xs text-gray-400">{item.location}</p>
                            <p className="text-xs text-gray-500 mt-1">{new Date(item.createdAt).toLocaleDateString()}</p>
                          </div>
                          <span className={`flex-shrink-0 px-2 py-1 text-xs rounded-full font-medium ${item.status === 'resolved' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'}`}>
                            {item.status}
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* Messages CTA */}
          {stats.messages > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="relative"
            >
              <Link
                to="/messages"
                className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-[#9d4edd] via-[#c77dff] to-[#e4c1f9] text-white hover:shadow-2xl hover:shadow-[#9d4edd]/50 transition-all border border-[#e4c1f9]/30 group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-white/10 transition-all pointer-events-none"></div>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-all flex-shrink-0 relative z-10">
                  <MessageSquare size={28} />
                </div>
                <div className="relative z-10">
                  <p className="font-bold text-lg">You have {stats.messages} unread message{stats.messages > 1 ? 's' : ''}</p>
                  <p className="text-white/80 text-sm">Click to view your messages</p>
                </div>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}

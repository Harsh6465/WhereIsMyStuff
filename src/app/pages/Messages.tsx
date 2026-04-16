import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { MessageSquare, Search, Package, AlertCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { authService } from '../utils/auth';
import { db, Conversation } from '../utils/database';

export function Messages() {
  const user = authService.getCurrentUser();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) return;
    setConversations(db.getConversations(user.id));
  }, [user?.id]);

  const filtered = conversations.filter(conv => {
    const otherUser = db.getUserById(conv.userId);
    return !search || otherUser?.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-black via-[#240046] to-[#3c096c] text-white">
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-3">
            <MessageSquare size={24} />
            Messages
          </h1>
          <p className="text-gray-300">Your conversations about lost & found items</p>
        </div>

        {/* Search */}
        <div className="mb-4 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] bg-white"
          />
        </div>

        {/* Conversation List */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="text-center py-20 px-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <MessageSquare size={28} className="text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-700 mb-2">No conversations yet</h3>
              <p className="text-gray-400 text-sm mb-6">
                Start a conversation by messaging someone about their lost or found item.
              </p>
              <Link
                to="/browse"
                className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white font-medium hover:shadow-lg transition-all"
              >
                Browse Items
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filtered.map((conv, i) => {
                const otherUser = db.getUserById(conv.userId);
                const item = db.getLostItemById(conv.itemId) || db.getFoundItemById(conv.itemId);
                const isLost = !!db.getLostItemById(conv.itemId);

                return (
                  <Link
                    key={i}
                    to={`/chat/${conv.itemId}/${conv.userId}`}
                    className="flex items-start gap-4 p-4 hover:bg-gray-50 transition-colors"
                  >
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center text-white font-bold text-lg">
                        {otherUser?.name?.[0] || '?'}
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#9d4edd] rounded-full text-white text-xs flex items-center justify-center font-bold">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <p className={`font-semibold truncate ${conv.unreadCount > 0 ? 'text-gray-900' : 'text-gray-700'}`}>
                          {otherUser?.name || 'Unknown User'}
                        </p>
                        <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                          {new Date(conv.lastMessageTime).toLocaleDateString()}
                        </span>
                      </div>

                      {item && (
                        <div className="flex items-center gap-1 text-xs text-[#9d4edd] mb-1">
                          {isLost ? <AlertCircle size={11} /> : <Package size={11} />}
                          <span className="truncate">{item.title}</span>
                        </div>
                      )}

                      <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
                        {conv.lastMessage}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

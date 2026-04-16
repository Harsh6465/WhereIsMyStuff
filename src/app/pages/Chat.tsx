import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, Send, Package, AlertCircle, MoreVertical } from 'lucide-react';
import { Layout } from '../components/Layout';
import { authService } from '../utils/auth';
import { db, Message } from '../utils/database';

export function Chat() {
  const { itemId, otherUserId } = useParams();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const bottomRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  const otherUser = otherUserId ? db.getUserById(otherUserId) : null;
  const item = itemId ? (db.getLostItemById(itemId) || db.getFoundItemById(itemId)) : null;
  const isLostItem = itemId ? !!db.getLostItemById(itemId) : false;

  useEffect(() => {
    if (!itemId || !user || !otherUserId) return;
    const msgs = db.getConversationMessages(itemId, user.id, otherUserId);
    setMessages(msgs);
    db.markMessagesAsRead(itemId, user.id);
  }, [itemId, user?.id, otherUserId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim() || !user || !otherUserId || !itemId) return;
    setSending(true);

    const msg = db.createMessage({
      itemId,
      senderId: user.id,
      receiverId: otherUserId,
      text: newMessage.trim(),
      read: false,
    });

    setMessages(prev => [...prev, msg]);
    setNewMessage('');
    setSending(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp: string) => {
    const d = new Date(timestamp);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp: string) => {
    const d = new Date(timestamp);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Today';
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString();
  };

  // Group messages by date
  const groupedMessages: { date: string; messages: Message[] }[] = [];
  messages.forEach(msg => {
    const date = formatDate(msg.timestamp);
    const last = groupedMessages[groupedMessages.length - 1];
    if (!last || last.date !== date) {
      groupedMessages.push({ date, messages: [msg] });
    } else {
      last.messages.push(msg);
    }
  });

  return (
    <Layout>
      <div className="max-w-2xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
        {/* Chat Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/messages')}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center text-white font-bold">
            {otherUser?.name?.[0] || '?'}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900">{otherUser?.name || 'Unknown User'}</p>
            {item && (
              <Link
                to={`/item/${item.id}`}
                className="flex items-center gap-1 text-xs text-[#9d4edd] hover:underline"
              >
                {isLostItem ? <AlertCircle size={11} /> : <Package size={11} />}
                <span className="truncate">{item.title}</span>
              </Link>
            )}
          </div>

          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Item Preview */}
        {item && (
          <Link
            to={`/item/${item.id}`}
            className={`mb-4 p-3 rounded-xl flex items-center gap-3 border transition-all hover:shadow-sm ${isLostItem ? 'bg-red-50 border-red-200' : 'bg-purple-50 border-purple-200'}`}
          >
            {item.image ? (
              <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
            ) : (
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${isLostItem ? 'bg-red-100' : 'bg-purple-100'}`}>
                {isLostItem ? <AlertCircle size={20} className="text-red-500" /> : <Package size={20} className="text-purple-500" />}
              </div>
            )}
            <div className="min-w-0">
              <p className="font-medium text-gray-900 text-sm truncate">{item.title}</p>
              <p className={`text-xs ${isLostItem ? 'text-red-600' : 'text-purple-600'}`}>
                {isLostItem ? '🔴 Lost Item' : '🟢 Found Item'} · {item.location}
              </p>
            </div>
          </Link>
        )}

        {/* Messages */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 mb-4 rounded-full bg-purple-50 flex items-center justify-center">
                <Send size={24} className="text-[#9d4edd]" />
              </div>
              <p className="font-semibold text-gray-700 mb-1">Start the conversation</p>
              <p className="text-sm text-gray-400">Send a message to {otherUser?.name || 'this user'} about the item</p>
            </div>
          ) : (
            groupedMessages.map(group => (
              <div key={group.date}>
                {/* Date Separator */}
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-gray-100" />
                  <span className="text-xs text-gray-400 font-medium">{group.date}</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>

                {group.messages.map(msg => {
                  const isMine = msg.senderId === user?.id;
                  return (
                    <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'} mb-2`}>
                      {!isMine && (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center text-white text-xs font-bold mr-2 mt-auto flex-shrink-0">
                          {otherUser?.name?.[0] || '?'}
                        </div>
                      )}
                      <div className={`max-w-[75%] ${isMine ? 'items-end' : 'items-start'} flex flex-col`}>
                        <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                          isMine
                            ? 'bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white rounded-br-sm'
                            : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                        }`}>
                          {msg.text}
                        </div>
                        <span className="text-xs text-gray-400 mt-1 px-1">{formatTime(msg.timestamp)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 p-3 flex items-center gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#9d4edd] text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!newMessage.trim() || sending}
            className="w-11 h-11 bg-gradient-to-r from-[#9d4edd] to-[#c77dff] rounded-xl flex items-center justify-center text-white hover:shadow-md transition-all disabled:opacity-50 flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </Layout>
  );
}

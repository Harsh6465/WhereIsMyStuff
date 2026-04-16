import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { FileText, AlertCircle, Package, MapPin, Calendar, Trash2, CheckCircle, Eye } from 'lucide-react';
import { Layout } from '../components/Layout';
import { authService } from '../utils/auth';
import { db, LostItem, FoundItem } from '../utils/database';

type TabType = 'all' | 'lost' | 'found';

type AllItem = (LostItem | FoundItem) & { type: 'lost' | 'found' };

export function MyReports() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const [tab, setTab] = useState<TabType>('all');
  const [items, setItems] = useState<AllItem[]>([]);

  const loadItems = () => {
    if (!user) return;
    const lost = db.getLostItemsByUser(user.id).map(i => ({ ...i, type: 'lost' as const }));
    const found = db.getFoundItemsByUser(user.id).map(i => ({ ...i, type: 'found' as const }));
    const all = [...lost, ...found].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setItems(all);
  };

  useEffect(() => {
    loadItems();
  }, [user?.id]);

  const filtered = items.filter(item => {
    if (tab === 'lost') return item.type === 'lost';
    if (tab === 'found') return item.type === 'found';
    return true;
  });

  const activeCount = items.filter(i => i.status === 'active').length;
  const resolvedCount = items.filter(i => i.status === 'resolved').length;

  const handleMarkResolved = (item: AllItem) => {
    if (item.type === 'lost') {
      db.updateLostItem(item.id, { status: 'resolved' });
    } else {
      db.updateFoundItem(item.id, { status: 'resolved' });
    }
    loadItems();
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-black via-[#240046] to-[#3c096c] text-white">
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-3">
            <FileText size={24} />
            My Reports
          </h1>
          <p className="text-gray-300">Track all your lost and found item reports</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-bold text-gray-900">{items.length}</p>
            <p className="text-sm text-gray-500">Total Reports</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-bold text-yellow-600">{activeCount}</p>
            <p className="text-sm text-gray-500">Active</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-bold text-green-600">{resolvedCount}</p>
            <p className="text-sm text-gray-500">Resolved</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5 bg-gray-100 p-1 rounded-xl w-fit">
          {(['all', 'lost', 'found'] as TabType[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? 'bg-white shadow-sm text-[#9d4edd]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t === 'all' ? 'All' : t === 'lost' ? '🔴 Lost' : '🟢 Found'}
            </button>
          ))}
        </div>

        {/* Reports List */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <FileText size={28} className="text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-700 mb-2">No reports yet</h3>
            <p className="text-gray-400 text-sm mb-6">Start by reporting a lost or found item</p>
            <div className="flex gap-3 justify-center">
              <Link
                to="/report-lost"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-medium hover:shadow-md transition-all"
              >
                Report Lost
              </Link>
              <Link
                to="/report-found"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white text-sm font-medium hover:shadow-md transition-all"
              >
                Report Found
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(item => (
              <div
                key={`${item.type}-${item.id}`}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all"
              >
                <div className="flex">
                  {/* Image */}
                  <div className="w-28 flex-shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className={`w-full h-full min-h-[7rem] flex items-center justify-center ${item.type === 'lost' ? 'bg-red-50' : 'bg-purple-50'}`}>
                        {item.type === 'lost' ? (
                          <AlertCircle size={28} className="text-red-300" />
                        ) : (
                          <Package size={28} className="text-purple-300" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.type === 'lost' ? 'bg-red-100 text-red-700' : 'bg-purple-100 text-purple-700'}`}>
                          {item.type}
                        </span>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>

                    {item.description && (
                      <p className="text-sm text-gray-500 mb-2 line-clamp-1">{item.description}</p>
                    )}

                    <div className="flex flex-wrap gap-3 mb-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} className="text-[#9d4edd]" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={11} className="text-[#9d4edd]" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                      {(item as LostItem).category && (
                        <span className="flex items-center gap-1">
                          <Package size={11} className="text-[#9d4edd]" />
                          {(item as LostItem).category}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link
                        to={`/item/${item.id}`}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50 transition-all"
                      >
                        <Eye size={13} />
                        View
                      </Link>
                      {item.status === 'active' && (
                        <button
                          onClick={() => handleMarkResolved(item)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 border border-green-200 text-xs text-green-700 hover:bg-green-100 transition-all"
                        >
                          <CheckCircle size={13} />
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

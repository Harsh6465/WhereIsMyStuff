import { useParams, useLocation, useNavigate, Link } from 'react-router';
import { MapPin, Calendar, Phone, User, MessageSquare, ArrowLeft, AlertCircle, Package, QrCode, CheckCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Layout } from '../components/Layout';
import { authService } from '../utils/auth';
import { db } from '../utils/database';

export function ItemDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  // Try to find item in either lost or found
  const lostItem = id ? db.getLostItemById(id) : undefined;
  const foundItem = id ? db.getFoundItemById(id) : undefined;
  const item = lostItem || foundItem;
  const itemType = lostItem ? 'lost' : 'found';

  if (!item) {
    return (
      <Layout>
        <div className="max-w-xl mx-auto text-center py-20">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <AlertCircle size={32} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Item Not Found</h2>
          <p className="text-gray-500 mb-6">This item may have been removed or the link is invalid.</p>
          <Link to="/browse" className="px-6 py-3 rounded-xl bg-[#9d4edd] text-white font-medium hover:shadow-lg transition-all">
            Browse All Items
          </Link>
        </div>
      </Layout>
    );
  }

  const itemOwner = db.getUserById(item.userId);
  const isOwner = user?.id === item.userId;
  const qrValue = `${window.location.origin}/item/${item.id}`;

  const handleMarkResolved = () => {
    if (itemType === 'lost') {
      db.updateLostItem(item.id, { status: 'resolved' });
    } else {
      db.updateFoundItem(item.id, { status: 'resolved' });
    }
    navigate('/my-reports');
  };

  const handleContact = () => {
    if (!user || !itemOwner) return;
    navigate(`/chat/${item.id}/${itemOwner.id}`);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Image */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              {item.image ? (
                <img src={item.image} alt={item.title} className="w-full h-72 object-cover" />
              ) : (
                <div className={`w-full h-72 flex items-center justify-center ${itemType === 'lost' ? 'bg-red-50' : 'bg-purple-50'}`}>
                  {itemType === 'lost' ? (
                    <AlertCircle size={64} className="text-red-200" />
                  ) : (
                    <Package size={64} className="text-purple-200" />
                  )}
                </div>
              )}
            </div>

            {/* Details Card */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${itemType === 'lost' ? 'bg-red-100 text-red-700' : 'bg-purple-100 text-purple-700'}`}>
                      {itemType === 'lost' ? '🔴 Lost Item' : '🟢 Found Item'}
                    </span>
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${item.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {item.status}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">{item.title}</h1>
                </div>
              </div>

              {item.description && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Description</h3>
                  <p className="text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <MapPin size={18} className="text-[#9d4edd] mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Location</p>
                    <p className="font-medium text-gray-800">{item.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <Calendar size={18} className="text-[#9d4edd] mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">
                      {itemType === 'lost' ? 'Date Lost' : 'Date Found'}
                    </p>
                    <p className="font-medium text-gray-800">
                      {new Date((item as any).dateLost || (item as any).dateFound).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {(item as any).category && (
                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <Package size={18} className="text-[#9d4edd] mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Category</p>
                      <p className="font-medium text-gray-800">{(item as any).category}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <Calendar size={18} className="text-[#9d4edd] mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Posted</p>
                    <p className="font-medium text-gray-800">{new Date(item.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-4">
            {/* Reporter Info */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User size={18} className="text-[#9d4edd]" />
                {itemType === 'lost' ? 'Reported By' : 'Found By'}
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center text-white font-bold text-lg">
                  {itemOwner?.name?.[0] || '?'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{itemOwner?.name || 'Anonymous'}</p>
                  <p className="text-sm text-gray-500">{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl mb-4">
                <Phone size={16} className="text-[#9d4edd]" />
                <span className="text-sm text-gray-700">{item.contactInfo}</span>
              </div>

              {!isOwner && user && (
                <button
                  onClick={handleContact}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                >
                  <MessageSquare size={18} />
                  Send Message
                </button>
              )}

              {isOwner && item.status === 'active' && (
                <button
                  onClick={handleMarkResolved}
                  className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-all"
                >
                  <CheckCircle size={18} />
                  Mark as Resolved
                </button>
              )}
            </div>

            {/* QR Code (for found items) */}
            {itemType === 'found' && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <QrCode size={18} className="text-[#9d4edd]" />
                  QR Code
                </h3>
                <p className="text-xs text-gray-500 mb-4">Scan this QR code to share the item's location page</p>
                <div className="flex justify-center">
                  <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                    <QRCodeSVG
                      value={qrValue}
                      size={150}
                      fgColor="#1a1a1a"
                      bgColor="#ffffff"
                      level="M"
                    />
                  </div>
                </div>
                <p className="text-center text-xs text-gray-400 mt-3">item/{item.id}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

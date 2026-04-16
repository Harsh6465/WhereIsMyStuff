import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Package, Upload, X, CheckCircle, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Layout } from '../components/Layout';
import { authService } from '../utils/auth';
import { db } from '../utils/database';

const LOCATIONS = ['Library', 'Cafeteria', 'Science Building', 'Admin Block', 'Gym', 'Parking Lot', 'Dorm / Hostel', 'Sports Field', 'Lecture Hall', 'Other'];

export function ReportFound() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    dateFound: '',
    contactInfo: user?.phone || user?.email || '',
  });
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submittedItem, setSubmittedItem] = useState<{ id: string; title: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.title || !form.location || !form.dateFound || !form.contactInfo) {
      setError('Please fill in all required fields');
      return;
    }
    if (!user) { setError('Not authenticated'); return; }

    setLoading(true);
    const item = db.createFoundItem({
      userId: user.id,
      title: form.title,
      description: form.description,
      location: form.location,
      dateFound: form.dateFound,
      image: image || undefined,
      contactInfo: form.contactInfo,
      status: 'active',
    });
    setLoading(false);
    setSubmittedItem({ id: item.id, title: item.title });
    setSuccess(true);
  };

  const qrValue = submittedItem
    ? `${window.location.origin}/item/${submittedItem.id}`
    : '';

  if (success && submittedItem) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto mt-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="text-green-500" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Found Item Reported!</h2>
            <p className="text-gray-500 mb-8">
              Your report for <strong>"{submittedItem.title}"</strong> has been submitted. 
              Here's a QR code others can scan to view and claim this item.
            </p>

            {/* QR Code */}
            <div className="p-6 bg-gradient-to-br from-[#9d4edd]/5 to-[#e4c1f9]/20 rounded-2xl border border-[#9d4edd]/20 mb-6">
              <div className="flex items-center gap-2 justify-center mb-4">
                <QrCode size={20} className="text-[#9d4edd]" />
                <span className="font-semibold text-[#9d4edd]">QR Code for this Item</span>
              </div>
              <div className="bg-white p-4 rounded-xl inline-block shadow-sm">
                <QRCodeSVG
                  value={qrValue}
                  size={180}
                  fgColor="#1a1a1a"
                  bgColor="#ffffff"
                  level="M"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">Scan to view item details</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate('/my-reports')}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-all"
              >
                My Reports
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white font-medium hover:shadow-lg transition-all"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Package size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Report Found Item</h1>
              <p className="text-white/80">Help reunite this item with its owner</p>
            </div>
          </div>
        </div>

        {/* QR Code Info Banner */}
        <div className="mb-6 p-4 bg-gradient-to-r from-[#e4c1f9]/30 to-[#9d4edd]/10 border border-[#9d4edd]/20 rounded-2xl flex items-start gap-3">
          <QrCode className="text-[#9d4edd] flex-shrink-0 mt-0.5" size={20} />
          <p className="text-sm text-gray-700">
            After submitting, you'll get a <strong>QR code</strong> that you can print and attach to the item — making it easy for the owner to claim it.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
        )}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Item Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Item Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent"
                placeholder="e.g. Black iPhone 14 Pro"
              />
            </div>

            {/* Location & Date */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Where Found *</label>
                <select
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent bg-white"
                >
                  <option value="">Select location</option>
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date Found *</label>
                <input
                  type="date"
                  name="dateFound"
                  value={form.dateFound}
                  onChange={handleChange}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent"
                />
              </div>
            </div>

            {/* Contact */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Contact Info *</label>
              <input
                type="text"
                name="contactInfo"
                value={form.contactInfo}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent"
                placeholder="Phone or email to reach you"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent resize-none"
                placeholder="Describe the item — color, brand, condition, any markings..."
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Photo (Recommended)</label>
              {image ? (
                <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImage(null)}
                    className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50"
                  >
                    <X size={16} className="text-red-500" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="w-full h-36 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-[#9d4edd] hover:bg-purple-50 transition-all"
                >
                  <Upload className="text-gray-400" size={28} />
                  <span className="text-sm text-gray-500">Click to upload a photo</span>
                  <span className="text-xs text-gray-400">A photo helps the owner identify their item</span>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white font-semibold text-lg hover:shadow-lg transition-all hover:scale-[1.02] disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit Found Item Report'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

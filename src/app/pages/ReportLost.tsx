import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { AlertCircle, Upload, X, CheckCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { authService } from '../utils/auth';
import { db } from '../utils/database';

const CATEGORIES = ['Electronics', 'Clothing', 'Books & Notes', 'Keys', 'Wallet/Purse', 'ID/Cards', 'Jewelry', 'Bag/Backpack', 'Sports Equipment', 'Other'];
const LOCATIONS = ['Library', 'Cafeteria', 'Science Building', 'Admin Block', 'Gym', 'Parking Lot', 'Dorm / Hostel', 'Sports Field', 'Lecture Hall', 'Other'];

export function ReportLost() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    dateLost: '',
    contactInfo: user?.phone || user?.email || '',
  });
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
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

    if (!form.title || !form.category || !form.location || !form.dateLost || !form.contactInfo) {
      setError('Please fill in all required fields');
      return;
    }
    if (!user) { setError('Not authenticated'); return; }

    setLoading(true);
    db.createLostItem({
      userId: user.id,
      title: form.title,
      description: form.description,
      category: form.category,
      location: form.location,
      dateLost: form.dateLost,
      image: image || undefined,
      contactInfo: form.contactInfo,
      status: 'active',
    });
    setLoading(false);
    setSuccess(true);
    setTimeout(() => navigate('/my-reports'), 2000);
  };

  if (success) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto mt-20 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="text-green-500" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Submitted!</h2>
          <p className="text-gray-500">Your lost item has been reported. Redirecting to My Reports...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-r from-red-600 to-orange-500 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <AlertCircle size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Report Lost Item</h1>
              <p className="text-white/80">Describe your item so the community can help</p>
            </div>
          </div>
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
                placeholder="e.g. Blue Backpack with laptop inside"
              />
            </div>

            {/* Category & Location */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent bg-white"
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Last Known Location *</label>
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
            </div>

            {/* Date & Contact */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date Lost *</label>
                <input
                  type="date"
                  name="dateLost"
                  value={form.dateLost}
                  onChange={handleChange}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Info *</label>
                <input
                  type="text"
                  name="contactInfo"
                  value={form.contactInfo}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9d4edd] focus:border-transparent"
                  placeholder="Phone or email"
                />
              </div>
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
                placeholder="Describe your item in detail — color, brand, identifying marks..."
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Photo (Optional)</label>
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
                  <span className="text-xs text-gray-400">JPG, PNG, GIF up to 10MB</span>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold text-lg hover:shadow-lg transition-all hover:scale-[1.02] disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit Lost Item Report'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

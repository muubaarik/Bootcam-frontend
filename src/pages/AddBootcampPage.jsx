import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const CAREERS = [
  'Web Development',
  'Mobile Development',
  'UI/UX',
  'Data Science',
  'Business',
  'Other',
];

export default function AddBootcampPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    description: '',
    website: '',
    phone: '',
    email: '',
    address: '',
    careers: [],
    housing: false,
    jobAssistance: false,
    jobGuarantee: false,
    acceptGi: false,
  });

  // Redirect if not publisher/admin
  if (!user || !['publisher', 'admin'].includes(user.role)) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center px-4">
        <div className="text-5xl mb-4">🔒</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Publishers Only</h2>
        <p className="text-gray-500">You need a publisher or admin account to add a bootcamp.</p>
      </div>
    );
  }

  const toggleCareer = (career) => {
    setForm((prev) =>
      prev.careers.includes(career)
        ? { ...prev, careers: prev.careers.filter((c) => c !== career) }
        : { ...prev, careers: [...prev.careers, career] }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.careers.length === 0) {
      toast.error('Select at least one career');
      return;
    }
    setLoading(true);
    try {
      const res = await API.post('/bootcamps', form);
      toast.success('Bootcamp created!');
      navigate(`/bootcamps/${res.data.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create bootcamp');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400';

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">Add a Bootcamp</h1>
        <p className="text-gray-500 mt-1">List your bootcamp on BootcampFinder</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-2xl shadow p-8 border border-gray-100">
        {/* Basic Info */}
        <div className="space-y-4">
          <h2 className="font-bold text-gray-700 text-lg border-b pb-2">Basic Info</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bootcamp Name *</label>
            <input
              type="text"
              placeholder="e.g. Devworks Bootcamp"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              placeholder="Describe your bootcamp…"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              rows={4}
              className={inputClass}
            />
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h2 className="font-bold text-gray-700 text-lg border-b pb-2">Contact & Location</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
              <input
                type="url"
                placeholder="https://..."
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="text"
                placeholder="(555) 555-5555"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="bootcamp@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
            <input
              type="text"
              placeholder="233 Bay State Rd, Boston, MA 02215"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Careers */}
        <div>
          <h2 className="font-bold text-gray-700 text-lg border-b pb-2 mb-3">Careers Offered *</h2>
          <div className="flex flex-wrap gap-2">
            {CAREERS.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => toggleCareer(c)}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                  form.careers.includes(c)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h2 className="font-bold text-gray-700 text-lg border-b pb-2 mb-3">Features</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: 'housing', label: '🏠 Housing' },
              { key: 'jobAssistance', label: '💼 Job Assistance' },
              { key: 'jobGuarantee', label: '✅ Job Guarantee' },
              { key: 'acceptGi', label: '🎖️ GI Bill' },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-gray-700 text-sm">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? 'Creating…' : '🚀 Create Bootcamp'}
        </button>
      </form>
    </div>
  );
}

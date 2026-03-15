import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function BootcampDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [bootcamp, setBootcamp] = useState(null);
  const [courses, setCourses] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ title: '', text: '', rating: 8 });

  useEffect(() => {
    Promise.all([
      API.get(`/bootcamps/${id}`),
      API.get(`/bootcamps/${id}/courses`),
      API.get(`/bootcamps/${id}/reviews`),
    ])
      .then(([b, c, r]) => {
        setBootcamp(b.data.data);
        setCourses(c.data.data || []);
        setReviews(r.data.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(`/bootcamps/${id}/reviews`, reviewForm);
      setReviews([...reviews, res.data.data]);
      setReviewForm({ title: '', text: '', rating: 8 });
      toast.success('Review added!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add review');
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (!bootcamp)
    return <div className="text-center py-20 text-gray-400 text-xl">Bootcamp not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-4xl font-extrabold mb-2">{bootcamp.name}</h1>
        <p className="text-blue-100 mb-4">
          📍 {bootcamp.location?.formattedAddress}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {bootcamp.careers?.map((c) => (
            <span key={c} className="bg-white/20 text-white text-sm px-3 py-1 rounded-full">
              {c}
            </span>
          ))}
        </div>
        <div className="flex gap-4 text-sm">
          {bootcamp.website && (
            <a href={bootcamp.website} target="_blank" rel="noreferrer" className="text-blue-200 hover:text-white underline">
              🌐 Website
            </a>
          )}
          {bootcamp.phone && <span>📞 {bootcamp.phone}</span>}
          {bootcamp.email && <span>✉️ {bootcamp.email}</span>}
        </div>
      </div>

      {/* Description + Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-3">About</h2>
          <p className="text-gray-600 leading-relaxed">{bootcamp.description}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-5 border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-3">Quick Info</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>🏠 Housing: {bootcamp.housing ? '✅ Yes' : '❌ No'}</li>
            <li>💼 Job Assistance: {bootcamp.jobAssistance ? '✅ Yes' : '❌ No'}</li>
            <li>✅ Job Guarantee: {bootcamp.jobGuarantee ? '✅ Yes' : '❌ No'}</li>
            <li>🎖️ GI Bill: {bootcamp.acceptGi ? '✅ Yes' : '❌ No'}</li>
            {bootcamp.averageRating && (
              <li>⭐ Rating: {bootcamp.averageRating.toFixed(1)} / 10</li>
            )}
            {bootcamp.averageCost && (
              <li>💰 Avg Cost: ${bootcamp.averageCost.toLocaleString()}</li>
            )}
          </ul>
        </div>
      </div>

      {/* Courses */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Courses ({courses.length})
        </h2>
        {courses.length === 0 ? (
          <p className="text-gray-400">No courses yet</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {courses.map((c) => (
              <div key={c._id} className="bg-white rounded-2xl shadow p-5 border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-1">{c.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{c.description}</p>
                <div className="flex gap-3 text-xs text-gray-500">
                  <span>⏱️ {c.weeks} weeks</span>
                  <span>💰 ${c.tuition?.toLocaleString()}</span>
                  <span>📊 {c.minimumSkill}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reviews */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Reviews ({reviews.length})
        </h2>
        {reviews.length === 0 ? (
          <p className="text-gray-400 mb-4">No reviews yet — be the first!</p>
        ) : (
          <div className="space-y-4 mb-6">
            {reviews.map((r) => (
              <div key={r._id} className="bg-white rounded-2xl shadow p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-gray-800">{r.title}</h4>
                  <span className="bg-yellow-100 text-yellow-700 text-sm font-bold px-3 py-1 rounded-full">
                    ⭐ {r.rating}/10
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{r.text}</p>
              </div>
            ))}
          </div>
        )}

        {/* Add Review Form (user/admin only) */}
        {user && user.role === 'user' && (
          <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Write a Review</h3>
            <form onSubmit={submitReview} className="space-y-4">
              <input
                type="text"
                placeholder="Review title"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                placeholder="Your experience..."
                value={reviewForm.text}
                onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                required
                rows={3}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <div className="flex items-center gap-4">
                <label className="text-gray-600 text-sm font-medium">Rating:</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                  className="w-20 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <span className="text-gray-400 text-sm">out of 10</span>
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';

export default function BootcampCard({ bootcamp }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden border border-gray-100">
      {/* Photo */}
      <div className="h-44 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        {bootcamp.photo && bootcamp.photo !== 'no-photo.jpg' ? (
          <img
            src={`https://bootcam-api-4hmt.onrender.com/uploads/${bootcamp.photo}`}
            alt={bootcamp.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-white text-5xl">🎓</span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800 leading-tight">
            {bootcamp.name}
          </h3>
          {bootcamp.averageRating && (
            <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">
              ⭐ {bootcamp.averageRating.toFixed(1)}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-500 mb-3">
          📍 {bootcamp.location?.city}, {bootcamp.location?.country}
        </p>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {bootcamp.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {bootcamp.careers?.slice(0, 3).map((c) => (
            <span
              key={c}
              className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full"
            >
              {c}
            </span>
          ))}
        </div>

        {/* Features */}
        <div className="flex gap-3 text-xs text-gray-500 mb-4">
          {bootcamp.housing && <span>🏠 Housing</span>}
          {bootcamp.jobAssistance && <span>💼 Jobs</span>}
          {bootcamp.jobGuarantee && <span>✅ Guarantee</span>}
          {bootcamp.acceptGi && <span>🎖️ GI Bill</span>}
        </div>

        <Link
          to={`/bootcamps/${bootcamp._id}`}
          className="block text-center bg-blue-600 text-white py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

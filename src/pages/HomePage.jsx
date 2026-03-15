import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const [zipcode, setZipcode] = useState('');
  const [distance, setDistance] = useState('25');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (zipcode) {
      navigate(`/bootcamps?zipcode=${zipcode}&distance=${distance}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            Find a Coding Bootcamp Near You
          </h1>
          <p className="text-xl text-blue-100 mb-10">
            Browse hundreds of bootcamps, read reviews, and launch your tech career
          </p>

          {/* Search Box */}
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-2xl p-4 flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto shadow-xl"
          >
            <input
              type="text"
              placeholder="Enter zipcode (e.g. 02215)"
              value={zipcode}
              onChange={(e) => setZipcode(e.target.value)}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <select
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="10">10 miles</option>
              <option value="25">25 miles</option>
              <option value="50">50 miles</option>
              <option value="100">100 miles</option>
            </select>
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12 border-b">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-extrabold text-blue-600">500+</p>
            <p className="text-gray-500 mt-1">Bootcamps Listed</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-purple-600">10,000+</p>
            <p className="text-gray-500 mt-1">Students Placed</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-green-600">4.8/5</p>
            <p className="text-gray-500 mt-1">Average Rating</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Ready to find your bootcamp?
        </h2>
        <p className="text-gray-500 mb-8 text-lg">
          Browse all available bootcamps across the United States
        </p>
        <a
          href="/bootcamps"
          className="inline-block bg-blue-600 text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-blue-700 transition shadow-lg"
        >
          Browse All Bootcamps →
        </a>
      </div>
    </div>
  );
}

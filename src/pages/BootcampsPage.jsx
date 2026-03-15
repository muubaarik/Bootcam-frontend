import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import BootcampCard from '../components/BootcampCard';

export default function BootcampsPage() {
  const [bootcamps, setBootcamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const zipcode = searchParams.get('zipcode');
    const distance = searchParams.get('distance') || '25';

    const url = zipcode
      ? `/bootcamps/radius/${zipcode}/${distance}`
      : '/bootcamps';

    API.get(url)
      .then((res) => setBootcamps(res.data.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [searchParams]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">All Bootcamps</h1>
      <p className="text-gray-500 mb-8">
        {bootcamps.length} bootcamp{bootcamps.length !== 1 ? 's' : ''} found
      </p>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : bootcamps.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl">No bootcamps found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bootcamps.map((b) => (
            <BootcampCard key={b._id} bootcamp={b} />
          ))}
        </div>
      )}
    </div>
  );
}

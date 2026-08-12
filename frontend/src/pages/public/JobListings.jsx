import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axiosConfig';
import { MapPin, DollarSign, Briefcase, Search } from 'lucide-react';

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');

  const fetchJobs = async (t = '', l = '') => {
    setLoading(true);
    try {
      const params = {};
      if (t) params.title = t;
      if (l) params.location = l;
      const endpoint = (t || l) ? '/jobs/search' : '/jobs';
      const res = await API.get(endpoint, { params });
      setJobs(res.data);
    } catch {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(title, location);
  };

  const JOB_TYPE_COLORS = {
    FULL_TIME: 'bg-green-100 text-green-700',
    PART_TIME: 'bg-yellow-100 text-yellow-700',
    CONTRACT: 'bg-purple-100 text-purple-700',
    INTERNSHIP: 'bg-blue-100 text-blue-700',
    REMOTE: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Browse Jobs</h1>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Job title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-blue-700 transition-colors"
        >
          Search
        </button>
        {(title || location) && (
          <button
            type="button"
            onClick={() => { setTitle(''); setLocation(''); fetchJobs(); }}
            className="text-gray-500 hover:text-gray-700 px-3"
          >
            Clear
          </button>
        )}
      </form>

      {loading && <p className="text-gray-500">Loading jobs...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && jobs.length === 0 && (
        <p className="text-gray-500">No jobs found.</p>
      )}

      <div className="grid gap-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h2 className="text-lg font-semibold text-gray-800">{job.title}</h2>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${JOB_TYPE_COLORS[job.jobType] || 'bg-gray-100 text-gray-700'}`}>
                    {job.jobType?.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-blue-600 font-medium text-sm mb-2">{job.companyName || job.recruiterName}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign size={14} /> ${job.salary?.toLocaleString()}/yr
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase size={14} /> {job.experience}
                  </span>
                </div>
              </div>
              <Link
                to={`/jobs/${job.id}`}
                className="bg-blue-50 text-blue-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-100 transition-colors self-start"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

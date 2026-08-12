import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axiosConfig';
import { PlusCircle, Pencil, Trash2, Users, MapPin, DollarSign } from 'lucide-react';

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = () => {
    setLoading(true);
    API.get('/jobs/my')
      .then((res) => setJobs(res.data))
      .catch(() => setError('Failed to load jobs'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this job posting? This will also remove all applications.')) return;
    try {
      await API.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((j) => j.id !== id));
    } catch {
      alert('Failed to delete job');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Job Postings</h1>
        <Link
          to="/recruiter/jobs/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <PlusCircle size={16} /> Post Job
        </Link>
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && jobs.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No jobs posted yet.</p>
          <Link to="/recruiter/jobs/create" className="text-blue-600 hover:underline mt-2 inline-block">
            Post your first job
          </Link>
        </div>
      )}

      <div className="grid gap-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex-1">
                <h2 className="font-semibold text-gray-800 text-lg">{job.title}</h2>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign size={13} /> ${job.salary?.toLocaleString()}/yr
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={13} /> {job.applicationCount} applicant(s)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to={`/recruiter/jobs/${job.id}/applicants`}
                  className="text-xs px-3 py-1.5 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Applicants
                </Link>
                <Link
                  to={`/recruiter/jobs/${job.id}/edit`}
                  className="text-gray-500 hover:text-blue-600 transition-colors p-1"
                  title="Edit"
                >
                  <Pencil size={16} />
                </Link>
                <button
                  onClick={() => handleDelete(job.id)}
                  className="text-gray-500 hover:text-red-500 transition-colors p-1"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

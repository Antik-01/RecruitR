import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../../api/axiosConfig';
import { useAuth } from '../../context/AuthContext';
import { MapPin, DollarSign, Briefcase, Clock, Building2, ArrowLeft } from 'lucide-react';

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    API.get(`/jobs/${id}`)
      .then((res) => setJob(res.data))
      .catch(() => setError('Job not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async () => {
    if (!user) { navigate('/login'); return; }
    setApplying(true);
    setMessage('');
    setError('');
    try {
      await API.post(`/applications?jobId=${id}`);
      setMessage('Application submitted successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-8 text-gray-500">Loading...</div>;
  if (error) return <div className="max-w-4xl mx-auto px-4 py-8 text-red-500">{error}</div>;
  if (!job) return null;

  const JOB_TYPE_COLORS = {
    FULL_TIME: 'bg-green-100 text-green-700',
    PART_TIME: 'bg-yellow-100 text-yellow-700',
    CONTRACT: 'bg-purple-100 text-purple-700',
    INTERNSHIP: 'bg-blue-100 text-blue-700',
    REMOTE: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6 text-sm"
      >
        <ArrowLeft size={16} /> Back to Jobs
      </button>

      <div className="bg-white border border-gray-200 rounded-lg p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${JOB_TYPE_COLORS[job.jobType] || 'bg-gray-100 text-gray-700'}`}>
                {job.jobType?.replace('_', ' ')}
              </span>
            </div>
            <p className="text-blue-600 font-semibold">{job.companyName || job.recruiterName}</p>
          </div>

          {user?.role === 'CANDIDATE' && (
            <button
              onClick={handleApply}
              disabled={applying}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 self-start"
            >
              {applying ? 'Applying...' : 'Apply Now'}
            </button>
          )}
          {!user && (
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-blue-700 transition-colors"
            >
              Login to Apply
            </button>
          )}
        </div>

        {message && (
          <div className="bg-green-50 text-green-700 px-4 py-3 rounded-md text-sm mb-4">
            {message}
          </div>
        )}
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm mb-4">
            {error}
          </div>
        )}

        {/* Details */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={16} className="text-gray-400" />
            <span><strong>Location:</strong> {job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign size={16} className="text-gray-400" />
            <span><strong>Salary:</strong> ${job.salary?.toLocaleString()}/yr</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Briefcase size={16} className="text-gray-400" />
            <span><strong>Experience:</strong> {job.experience}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Building2 size={16} className="text-gray-400" />
            <span><strong>Posted by:</strong> {job.recruiterName}</span>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Job Description</h2>
          <p className="text-gray-600 whitespace-pre-line leading-relaxed">{job.description}</p>
        </div>
      </div>
    </div>
  );
}

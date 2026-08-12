import { useState, useEffect } from 'react';
import API from '../../api/axiosConfig';
import { MapPin, Calendar, Trash2 } from 'lucide-react';

const STATUS_STYLES = {
  APPLIED:      'bg-blue-100 text-blue-700',
  UNDER_REVIEW: 'bg-yellow-100 text-yellow-700',
  SHORTLISTED:  'bg-purple-100 text-purple-700',
  REJECTED:     'bg-red-100 text-red-700',
  HIRED:        'bg-green-100 text-green-700',
};

export default function AppliedJobs() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchApplications = () => {
    setLoading(true);
    API.get('/applications/my')
      .then((res) => setApplications(res.data))
      .catch(() => setError('Failed to load applications'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchApplications(); }, []);

  const handleWithdraw = async (id) => {
    if (!confirm('Withdraw this application?')) return;
    try {
      await API.delete(`/applications/${id}`);
      setApplications((prev) => prev.filter((a) => a.id !== id));
    } catch {
      alert('Failed to withdraw application');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Applied Jobs</h1>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && applications.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>You haven't applied to any jobs yet.</p>
        </div>
      )}

      <div className="grid gap-4">
        {applications.map((app) => (
          <div key={app.id} className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex-1">
                <h2 className="font-semibold text-gray-800 text-lg">{app.jobTitle}</h2>
                <p className="text-blue-600 font-medium text-sm">{app.companyName}</p>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} /> {app.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={13} /> Applied {new Date(app.appliedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_STYLES[app.status] || 'bg-gray-100 text-gray-700'}`}>
                  {app.status?.replace('_', ' ')}
                </span>
                {app.status === 'APPLIED' && (
                  <button
                    onClick={() => handleWithdraw(app.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    title="Withdraw"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../../api/axiosConfig';
import { ArrowLeft, FileText } from 'lucide-react';

const STATUSES = ['APPLIED', 'UNDER_REVIEW', 'SHORTLISTED', 'REJECTED', 'HIRED'];

const STATUS_STYLES = {
  APPLIED:      'bg-blue-100 text-blue-700',
  UNDER_REVIEW: 'bg-yellow-100 text-yellow-700',
  SHORTLISTED:  'bg-purple-100 text-purple-700',
  REJECTED:     'bg-red-100 text-red-700',
  HIRED:        'bg-green-100 text-green-700',
};

export default function Applicants() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [jobTitle, setJobTitle] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      API.get(`/jobs/${jobId}`),
      API.get(`/jobs/${jobId}/applications`),
    ])
      .then(([jobRes, appsRes]) => {
        setJobTitle(jobRes.data.title);
        setApplications(appsRes.data);
      })
      .catch(() => setError('Failed to load applicants'))
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleStatusChange = async (appId, status) => {
    try {
      const res = await API.put(`/applications/${appId}/status`, { status });
      setApplications((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status: res.data.status } : a))
      );
    } catch {
      alert('Failed to update status');
    }
  };

  if (loading) return <div className="max-w-5xl mx-auto px-4 py-8 text-gray-500">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/recruiter/jobs')}
        className="flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6 text-sm"
      >
        <ArrowLeft size={16} /> Back to My Jobs
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-1">Applicants</h1>
      <p className="text-gray-500 mb-6">Job: {jobTitle}</p>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {!loading && applications.length === 0 && (
        <div className="text-center py-12 text-gray-500">No applicants yet.</div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        {applications.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Candidate</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Applied</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Resume</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{app.candidateName}</td>
                    <td className="px-4 py-3 text-gray-600">{app.candidateEmail}</td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(app.appliedDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {app.resumePath ? (
                        <a
                          href={`/api/files/${app.resumePath}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          <FileText size={14} /> View PDF
                        </a>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded-full font-medium border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 ${STATUS_STYLES[app.status]}`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-white text-gray-800">
                            {s.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

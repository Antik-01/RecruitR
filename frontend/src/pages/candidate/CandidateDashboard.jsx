import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { User, FileText, Briefcase } from 'lucide-react';

export default function CandidateDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {user?.fullName}!</h1>
      <p className="text-gray-500 mb-8">Manage your job search from your dashboard.</p>

      <div className="grid sm:grid-cols-3 gap-6">
        <Link
          to="/candidate/profile"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <User className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">My Profile</h2>
          <p className="text-sm text-gray-500">Update your profile and upload your resume.</p>
        </Link>

        <Link
          to="/jobs"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Briefcase className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">Browse Jobs</h2>
          <p className="text-sm text-gray-500">Search and discover new job opportunities.</p>
        </Link>

        <Link
          to="/candidate/applications"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">Applied Jobs</h2>
          <p className="text-sm text-gray-500">Track the status of your applications.</p>
        </Link>
      </div>
    </div>
  );
}

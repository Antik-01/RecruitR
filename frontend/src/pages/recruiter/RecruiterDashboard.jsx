import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, PlusCircle, Users } from 'lucide-react';

export default function RecruiterDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {user?.fullName}!</h1>
      <p className="text-gray-500 mb-8">Manage your job postings and review applicants.</p>

      <div className="grid sm:grid-cols-3 gap-6">
        <Link
          to="/recruiter/jobs"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Briefcase className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">My Jobs</h2>
          <p className="text-sm text-gray-500">View, edit and delete your job postings.</p>
        </Link>

        <Link
          to="/recruiter/jobs/create"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <PlusCircle className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">Post a Job</h2>
          <p className="text-sm text-gray-500">Create a new job listing for candidates.</p>
        </Link>

        <Link
          to="/recruiter/jobs"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">View Applicants</h2>
          <p className="text-sm text-gray-500">Review applications for each job posting.</p>
        </Link>
      </div>
    </div>
  );
}

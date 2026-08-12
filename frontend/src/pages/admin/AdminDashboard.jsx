import { Link } from 'react-router-dom';
import { Users, Briefcase, Shield } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-2">
        <Shield className="text-blue-600" size={24} />
        <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
      </div>
      <p className="text-gray-500 mb-8">Manage all users and job postings on the platform.</p>

      <div className="grid sm:grid-cols-2 gap-6 max-w-xl">
        <Link
          to="/admin/users"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">Manage Users</h2>
          <p className="text-sm text-gray-500">View and delete all users on the platform.</p>
        </Link>

        <Link
          to="/admin/jobs"
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Briefcase className="text-blue-600" size={24} />
          </div>
          <h2 className="font-semibold text-gray-800">Manage Jobs</h2>
          <p className="text-sm text-gray-500">View and delete all job postings.</p>
        </Link>
      </div>
    </div>
  );
}

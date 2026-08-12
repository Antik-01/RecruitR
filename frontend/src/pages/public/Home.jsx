import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Users, Shield, Search } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Dream Job
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Connect with top employers and discover opportunities that match your skills and ambitions.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/jobs"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Browse Jobs
            </Link>
            {!user && (
              <Link
                to="/register"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="text-blue-600" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800">Search Jobs</h3>
              <p className="text-gray-500 text-sm">
                Browse and search through hundreds of job listings by title, location, or type.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-blue-600" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800">Apply Easily</h3>
              <p className="text-gray-500 text-sm">
                Upload your resume and apply for jobs with a single click.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Briefcase className="text-blue-600" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800">Get Hired</h3>
              <p className="text-gray-500 text-sm">
                Track your applications and get hired by top companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Recruiters */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">For Recruiters</h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Post jobs, manage applications, and find the best candidates for your team.
          </p>
          {!user && (
            <Link
              to="/register"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Register as Recruiter
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

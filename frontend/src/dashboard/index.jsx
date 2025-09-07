import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Addresume from './components/Addresume';
import ResumeCard from './components/ResumeCard';
import { Plus, FileText, Calendar, Edit3, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, token } = useAuth();
  const [resumelist, setResumelist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getresumes();
  }, []);

  const getresumes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000/';
      const res = await fetch(`${serverUrl}resume`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!res.ok) {
        throw new Error(`Server responded with status: ${res.status}`);
      }
      
      const data = await res.json();
      
      if (data.success) {
        setResumelist(data.resumes);
      } else {
        setError(data.error || 'Failed to fetch resumes');
      }
    } catch (error) {
      console.error('Error fetching resumes:', error);
      setError('Unable to connect to server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeCreated = () => {
    getresumes(); // Refresh the list
  };

  const handleResumeDeleted = () => {
    getresumes(); // Refresh the list
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your resumes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-gray-600">
                Manage and create your professional resumes
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-400 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-red-800">Connection Error</h3>
                  <p className="text-red-700 mt-1">{error}</p>
                  <button 
                    onClick={getresumes}
                    className="mt-3 text-sm bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <Addresume onResumeCreated={handleResumeCreated} />
            </div>
          </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600">
              Manage and create your professional resumes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <Addresume onResumeCreated={handleResumeCreated} />
            
            {resumelist.length > 0 ? (
              resumelist.map((resume) => (
                <ResumeCard 
                  resume={resume} 
                  key={resume.id}
                  onResumeDeleted={handleResumeDeleted}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No resumes yet</h3>
                <p className="text-gray-500">Create your first resume to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
  );
};

export default Dashboard;
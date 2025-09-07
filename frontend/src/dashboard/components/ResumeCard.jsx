import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MoreVertical, 
  Edit3, 
  Eye, 
  Download, 
  Trash2, 
  FileText, 
  Calendar,
  Clock
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-toastify';

const ResumeCard = ({ resume, onResumeDeleted }) => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);

  const edit = () => {
    navigate(`/dashboard/resume/${resume.id}/edit`);
  };

  const view = () => {
    navigate(`/dashboard/resume/${resume.id}/view`);
  };

  const deleteresume = async () => {
    if (!window.confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
      return;
    }

    try {
      setIsDeleting(true);
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}resume/${resume.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      if (res.ok) {
        toast.success('Resume deleted successfully');
        if (onResumeDeleted) {
          onResumeDeleted();
        }
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Failed to delete resume');
      }
    } catch (error) {
      console.error('Error deleting resume:', error);
      toast.error('An error occurred while deleting the resume');
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently updated';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 group overflow-hidden">
      {/* Resume Preview Area */}
      <Link to={`/dashboard/resume/${resume.id}/edit`} className="block">
        <div className="h-48 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>
          <div className="relative z-10 text-center">
            <FileText className="h-12 w-12 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 font-medium">Resume Preview</p>
          </div>
          <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
            {resume.title ? 'Custom' : 'Template'}
          </div>
        </div>
      </Link>

      {/* Resume Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {resume.title || 'Untitled Resume'}
            </h3>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Created {formatDate(resume.createdAt)}</span>
            </div>
            {resume.updatedAt && resume.updatedAt !== resume.createdAt && (
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Clock className="h-4 w-4 mr-1" />
                <span>Updated {formatDate(resume.updatedAt)}</span>
              </div>
            )}
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={edit} className="flex items-center">
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Resume
              </DropdownMenuItem>
              <DropdownMenuItem onClick={view} className="flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                View Resume
              </DropdownMenuItem>
              <DropdownMenuItem onClick={view} className="flex items-center">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={deleteresume} 
                className="flex items-center text-red-600 focus:text-red-600"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {isDeleting ? 'Deleting...' : 'Delete Resume'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button 
            onClick={edit} 
            size="sm" 
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            <Edit3 className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button 
            onClick={view} 
            size="sm" 
            variant="outline" 
            className="flex-1"
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeCard;

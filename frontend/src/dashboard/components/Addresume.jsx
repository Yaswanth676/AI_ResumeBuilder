import { Loader2, Plus, FileText, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import dummy from '../resume/[resumeid]/edit/data/dummy';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
  } from "@/components/ui/dialog"
import { toast } from 'react-toastify';

const Addresume = ({ onResumeCreated }) => {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [resumetitle, setResumetitle] = useState("");

  const create = async () => {
    if (!resumetitle.trim()) {
      toast.error('Please enter a resume title');
      return;
    }

    try {
      setLoading(true);
      const id = uuidv4();
      
      const form = {
        title: resumetitle,
        id: id,
        ...dummy
      };

      const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000/';
      const res = await fetch(`${serverUrl}resume`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        const data = await res.json();
        toast.success('Resume created successfully!');
        setResumetitle("");
        setDialog(false);
        if (onResumeCreated) {
          onResumeCreated();
        }
        navigate(`/dashboard/resume/${id}/edit`);
      } else {
        const errorData = await res.json().catch(() => ({ error: 'Failed to create resume' }));
        toast.error(errorData.error || 'Failed to create resume');
      }
    } catch (error) {
      console.error('Error creating resume:', error);
      toast.error('Unable to connect to server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group">
      <div 
        className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-8 h-64 flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 cursor-pointer group-hover:scale-105"
        onClick={() => setDialog(true)}
      >
        <div className="bg-blue-100 rounded-full p-4 mb-4 group-hover:bg-blue-200 transition-colors">
          <Plus className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Create New Resume</h3>
        <p className="text-gray-500 text-center text-sm">
          Start building your professional resume
        </p>
        <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
          <Sparkles className="h-4 w-4 mr-1" />
          AI-Powered
        </div>
      </div>

      <Dialog open={dialog} onOpenChange={setDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              Create a New Resume
            </DialogTitle>
            <DialogDescription>
              Give your resume a descriptive title to help you identify it later.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="resume-title" className="block text-sm font-medium text-gray-700 mb-2">
                Resume Title
              </label>
              <Input
                id="resume-title"
                placeholder="e.g., Software Engineer Resume"
                value={resumetitle}
                onChange={(e) => setResumetitle(e.target.value)}
                className="w-full"
                onKeyPress={(e) => e.key === 'Enter' && create()}
              />
            </div>
            
            <div className="flex justify-end gap-3">
              <Button 
                variant="outline" 
                onClick={() => setDialog(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button 
                onClick={create}
                disabled={!resumetitle.trim() || loading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Resume
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Addresume;
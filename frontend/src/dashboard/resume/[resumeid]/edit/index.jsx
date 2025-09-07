import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useResumeinfo } from '@/context/resumeinfo';
import dummy from './data/dummy';
import Resumeform from './components/resumeform';
import Resumepreview from './components/resumepreview';
import { useAuth } from '@/context/AuthContext';

const EditResume = () => {
    const params = useParams();
    const { token } = useAuth();
    const { resumeinfo, setResumeinfo } = useResumeinfo();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResume = async () => {
            if (!token) {
                console.log('No token available');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000/';
                const res = await fetch(`${serverUrl}resume/${params.resumeid}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                if (res.ok) {
                    const data = await res.json();
                    console.log('Resume data:', data);
                    if (data.success && data.resume) {
                        // Ensure the resume has an ID
                        const resumeData = { ...data.resume, id: params.resumeid };
                        setResumeinfo(resumeData);
                    } else {
                        console.error('Failed to fetch resume:', data.error);
                        // Initialize with dummy data and set the ID
                        setResumeinfo({ ...dummy, id: params.resumeid });
                    }
                } else {
                    console.error('Failed to fetch resume:', res.status);
                    // Initialize with dummy data and set the ID
                    setResumeinfo({ ...dummy, id: params.resumeid });
                }
            } catch (error) {
                console.error('Error fetching resume:', error);
                // Initialize with dummy data and set the ID
                setResumeinfo({ ...dummy, id: params.resumeid });
            } finally {
                setLoading(false);
            }
        };

        fetchResume();
    }, [params.resumeid, token, setResumeinfo]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading resume...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <Resumeform />
                    </div>
                    <div className="space-y-6">
                        <Resumepreview />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditResume;
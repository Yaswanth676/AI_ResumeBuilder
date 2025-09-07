import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useResumeinfo } from '@/context/resumeinfo';
import { toast } from 'react-toastify';
import { User, Mail, Phone, MapPin, Linkedin, Camera } from 'lucide-react';
import ProfilePictureUpload from '@/components/profile/ProfilePictureUpload';

const Personal = () => {
  const { resumeinfo, setResumeinfo } = useResumeinfo();
  const [personal, setPersonal] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    profilePicture: ''
  });

  useEffect(() => {
    if (resumeinfo) {
      setPersonal({
        firstName: resumeinfo.firstName || '',
        lastName: resumeinfo.lastName || '',
        jobTitle: resumeinfo.jobTitle || '',
        email: resumeinfo.resumeemail || resumeinfo.email || '',
        phone: resumeinfo.phone || '',
        address: resumeinfo.address || '',
        linkedin: resumeinfo.linkedin || '',
        profilePicture: resumeinfo.profilePicture || ''
      });
    }
  }, [resumeinfo]);

  const save = async () => {
    try {
      const updatedResume = { 
        ...resumeinfo, 
        ...personal,
        resumeemail: personal.email // Ensure email is saved in the correct field
      };
      setResumeinfo(updatedResume);
      
      // Get the resume ID from the URL or resumeinfo
      const resumeId = resumeinfo?.id;
      if (!resumeId) {
        toast.error('Resume ID not found. Please refresh the page.');
        return;
      }

      const token = localStorage.getItem('token');
      const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000/';
      const res = await fetch(`${serverUrl}resume/${resumeId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedResume)
      });

      if (res.ok) {
        toast.success('Personal details saved successfully!');
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Failed to save personal details');
      }
    } catch (error) {
      console.error('Error saving personal details:', error);
      toast.error('An error occurred while saving personal details');
    }
  };

  const handleInputChange = (field, value) => {
    setPersonal(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <User className="h-5 w-5 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
      </div>

      {/* Profile Picture */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Profile Picture
        </label>
        <ProfilePictureUpload
          currentImage={personal.profilePicture}
          onImageChange={(imageUrl) => handleInputChange('profilePicture', imageUrl)}
        />
      </div>

      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            First Name *
          </label>
          <Input
            id="firstName"
            value={personal.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            placeholder="Enter your first name"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Last Name *
          </label>
          <Input
            id="lastName"
            value={personal.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Enter your last name"
            required
          />
        </div>
      </div>

      {/* Job Title */}
      <div className="space-y-2">
        <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700">
          Job Title *
        </label>
        <Input
          id="jobTitle"
          value={personal.jobTitle}
          onChange={(e) => handleInputChange('jobTitle', e.target.value)}
          placeholder="e.g., Software Engineer, Marketing Manager"
          required
        />
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Address *
          </label>
          <Input
            id="email"
            type="email"
            value={personal.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="your.email@example.com"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <Phone className="h-4 w-4" />
            Phone Number
          </label>
          <Input
            id="phone"
            type="tel"
            value={personal.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>

      {/* Address */}
      <div className="space-y-2">
        <label htmlFor="address" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Address
        </label>
        <Input
          id="address"
          value={personal.address}
          onChange={(e) => handleInputChange('address', e.target.value)}
          placeholder="City, State, Country"
        />
      </div>

      {/* LinkedIn */}
      <div className="space-y-2">
        <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
          <Linkedin className="h-4 w-4" />
          LinkedIn Profile
        </label>
        <Input
          id="linkedin"
          value={personal.linkedin}
          onChange={(e) => handleInputChange('linkedin', e.target.value)}
          placeholder="https://linkedin.com/in/yourprofile"
        />
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button onClick={save} className="bg-blue-600 hover:bg-blue-700">
          Save Personal Details
        </Button>
      </div>
    </div>
  );
};

export default Personal;
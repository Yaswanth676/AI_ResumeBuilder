import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useResumeinfo } from '@/context/resumeinfo';
import { toast } from 'react-toastify';
import { Plus, Trash2, Circle } from 'lucide-react';

// Skill Level Representation Component - Dots Only
const SkillLevelSelector = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Proficiency:</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((dot) => (
          <Circle
            key={dot}
            className={`h-4 w-4 cursor-pointer transition-colors ${
              dot <= value ? 'fill-blue-500 text-blue-500' : 'text-gray-300'
            }`}
            onClick={() => onChange(dot)}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500 ml-2">
        {value === 1 ? 'Beginner' : value === 2 ? 'Intermediate' : value === 3 ? 'Advanced' : value === 4 ? 'Expert' : value === 5 ? 'Master' : 'None'}
      </span>
    </div>
  );
};

const Skills = () => {
  const { resumeinfo, setResumeinfo } = useResumeinfo();
  const [skill, setSkill] = useState(resumeinfo?.skills || []);

  useEffect(() => {
    if (resumeinfo?.skills) {
      setSkill(resumeinfo.skills);
    }
  }, [resumeinfo?.skills]);

  const addskill = () => {
    const newSkill = {
      id: Date.now(),
      name: '',
      rating: 0,
      level: 'Beginner' // Default level
    };
    setSkill([...skill, newSkill]);
  };

  const removeskill = (index) => {
    const updatedSkills = skill.filter((_, i) => i !== index);
    setSkill(updatedSkills);
  };

  const updateskill = (index, field, value) => {
    const updatedSkills = skill.map((s, i) => 
      i === index ? { ...s, [field]: value } : s
    );
    setSkill(updatedSkills);
  };

  const save = async () => {
    try {
      const updatedResume = { ...resumeinfo, skills: skill };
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
        toast.success('Skills saved successfully!');
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Failed to save skills');
      }
    } catch (error) {
      console.error('Error saving skills:', error);
      toast.error('An error occurred while saving skills');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
        <Button onClick={addskill} variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Skill
        </Button>
      </div>


      <div className="space-y-4">
        {skill.map((item, index) => (
          <div key={item.id || index} className="flex items-center gap-4 p-4 border rounded-lg">
            <div className="flex-1">
              <Input
                value={item.name}
                onChange={(e) => updateskill(index, 'name', e.target.value)}
                placeholder="Enter skill name"
                className="mb-3"
              />
              <SkillLevelSelector
                value={item.rating || 1}
                onChange={(value) => updateskill(index, 'rating', value)}
              />
            </div>
            <Button
              onClick={() => removeskill(index)}
              variant="outline"
              size="sm"
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <Button onClick={save} className="bg-blue-600 hover:bg-blue-700">
          Save Skills
        </Button>
      </div>
    </div>
  );
};

export default Skills;
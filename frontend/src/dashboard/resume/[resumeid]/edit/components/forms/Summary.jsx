import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useResumeinfo } from '@/context/resumeinfo';
import { toast } from 'react-toastify';
import { Sparkles, Loader2 } from 'lucide-react';
import RichTextEditor from '@/components/ui/rich-text-editor';
import { GoogleGenerativeAI } from '@google/generative-ai';

const Summary = () => {
  const { resumeinfo, setResumeinfo } = useResumeinfo();
  const [summary, setSummary] = useState(resumeinfo?.summary || '');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (resumeinfo?.summary) {
      setSummary(resumeinfo.summary);
    }
  }, [resumeinfo?.summary]);

  const generatesummary = async () => {
    try {
      setIsGenerating(true);
      
      // Check if API key is available
      const apiKey = import.meta.env.VITE_GOOGLE_AI_API;
      if (!apiKey) {
        toast.error('AI API key not configured. Please contact administrator.');
        return;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      const prompt = `Generate a professional summary for a resume based on this information:
      Name: ${resumeinfo?.firstName || ''} ${resumeinfo?.lastName || ''}
      Job Title: ${resumeinfo?.jobTitle || ''}
      Experience: ${resumeinfo?.experience?.map(exp => `${exp.jobTitle} at ${exp.companyName}`).join(', ') || 'No experience listed'}
      Skills: ${resumeinfo?.skills?.map(skill => skill.name).join(', ') || 'No skills listed'}
      
      Generate a concise, professional summary (2-3 sentences) that highlights key strengths and experience.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const generatedSummary = response.text();
      
      setSummary(generatedSummary);
      toast.success('AI summary generated successfully!');
    } catch (error) {
      console.error('Error generating summary:', error);
      toast.error('Failed to generate AI summary. Please try again or write manually.');
    } finally {
      setIsGenerating(false);
    }
  };

  const save = async () => {
    try {
      const updatedResume = { ...resumeinfo, summary };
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
        toast.success('Summary saved successfully!');
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Failed to save summary');
      }
    } catch (error) {
      console.error('Error saving summary:', error);
      toast.error('An error occurred while saving the summary');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Professional Summary</h2>
        <Button
          onClick={generatesummary}
          disabled={isGenerating}
          variant="outline"
          className="flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate with AI
            </>
          )}
        </Button>
      </div>

      <div className="space-y-4">
        <RichTextEditor
          value={summary}
          onChange={setSummary}
          placeholder="Write a compelling professional summary that highlights your key strengths, experience, and career objectives..."
          className="min-h-[200px]"
        />
        
        <div className="flex justify-end">
          <Button onClick={save} className="bg-blue-600 hover:bg-blue-700">
            Save Summary
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Summary;
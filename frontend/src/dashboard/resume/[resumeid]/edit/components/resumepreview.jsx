import React, { useContext, useState } from 'react'
import { Resumeinfo } from '@/context/resumeinfo'
import Personal from './preview/Personal'
import Summary from './preview/Summary'
import Education from './preview/Education'
import Experience from './preview/Experience'
import Skills from './preview/Skills'
import PDFDownloadButton from '../../../../../components/pdf/PDFDownloadButton'
import ResumePDFTemplate from '../../../../../components/pdf/ResumePDFTemplate'
import ShareableLink from '../../../../../components/share/ShareableLink'
import TemplateSelector from '../../../../../components/templates/TemplateSelector'
import { Button } from '../../../../../components/ui/button'
import { Palette, Share2, Download, Eye } from 'lucide-react'

//this gets resume info from context that paralley changes in both resume preview and also in resume form
const Resumepreview = () => {
  const { resumeinfo, setResumeinfo } = useContext(Resumeinfo)
  const [isPublic, setIsPublic] = useState(false)

  const handleTemplateSelect = (templateId) => {
    setResumeinfo(prev => ({
      ...prev,
      themeColor: templateId
    }));
  };

  const handleCustomize = () => {
    // Handle customization logic
    console.log('Customize clicked');
  };

  const handleShare = () => {
    setIsPublic(!isPublic);
  };

  // Don't render if resumeinfo is not available
  if (!resumeinfo) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center">
          <p className="text-gray-500">Loading resume data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Action Bar */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TemplateSelector onSelect={handleTemplateSelect} />
            <Button variant="outline" size="sm" onClick={handleCustomize}>
              <Palette className="h-4 w-4 mr-2" />
              Customize
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <ShareableLink 
              resumeId={resumeinfo.id} 
              isPublic={isPublic} 
              onToggle={handleShare}
            />
            <PDFDownloadButton 
              resumeData={resumeinfo}
              elementId="resume-pdf-template" 
              filename={`${resumeinfo?.firstName || 'Resume'}_${resumeinfo?.lastName || 'Builder'}.pdf`}
            />
          </div>
        </div>
      </div>

      {/* Hidden PDF Template for generation */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px', visibility: 'hidden' }}>
        <ResumePDFTemplate resumeData={resumeinfo} />
      </div>

      {/* Resume Preview */}
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <Personal resumeinfo={resumeinfo} />
          <Summary resumeinfo={resumeinfo} />
          <Experience resumeinfo={resumeinfo} />
          <Education resumeinfo={resumeinfo} />
          <Skills resumeinfo={resumeinfo} />
        </div>
      </div>
    </div>
  );
};

export default Resumepreview;
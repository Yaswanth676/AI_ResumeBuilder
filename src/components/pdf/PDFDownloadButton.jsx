import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Download, FileText, Loader2 } from 'lucide-react';
import { generatePDF } from '../../utils/pdfGenerator';
import { toast } from 'react-toastify';

const PDFDownloadButton = ({ 
  resumeData, 
  filename, 
  elementId = 'resume-pdf-template',
  variant = 'default',
  size = 'default',
  className = ''
}) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      
      const result = await generatePDF(
        elementId, 
        filename || `${resumeData?.personal?.firstName || 'Resume'}_${resumeData?.personal?.lastName || 'Builder'}.pdf`
      );
      
      if (result.success) {
        toast.success('PDF downloaded successfully!');
      } else {
        toast.error('Failed to generate PDF. Please try again.');
      }
    } catch (error) {
      console.error('PDF download error:', error);
      toast.error('An error occurred while generating the PDF.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={isGenerating}
      variant={variant}
      size={size}
      className={`${className} ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Generating PDF...
        </>
      ) : (
        <>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </>
      )}
    </Button>
  );
};

export default PDFDownloadButton;

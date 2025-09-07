import React, { useContext } from 'react'
import { Resumeinfo } from '@/context/resumeinfo'
import Personal from './preview/Personal'
import Summary from './preview/Summary'
import Education from './preview/Education'
import Experience from './preview/Experience'
import Skills from './preview/Skills'
import PDFDownloadButton from '../../../../components/pdf/PDFDownloadButton'
import ResumePDFTemplate from '../../../../components/pdf/ResumePDFTemplate'
//this gets resume info from context that paralley changes in both resume preview and also in resume form
const Resumepreview = () => {
  const{resumeinfo,setResumeinfo}=useContext(Resumeinfo)
  return (
    <div className='space-y-4'>
      {/* PDF Download Button */}
      <div className='flex justify-end mb-4'>
        <PDFDownloadButton 
          resumeData={resumeinfo}
          filename={`${resumeinfo?.personal?.firstName || 'Resume'}_${resumeinfo?.personal?.lastName || 'Builder'}.pdf`}
          elementId="resume-pdf-template"
          variant="default"
          className="bg-blue-600 hover:bg-blue-700 text-white"
        />
      </div>

      {/* Hidden PDF Template for generation */}
      <div className="hidden">
        <ResumePDFTemplate resumeData={resumeinfo} />
      </div>

      {/* Resume Preview */}
      <div className='shadow-xl border p-10 border-t-[20px] h-full'
      style={{
         borderColor:resumeinfo?.themeColor}
      }>
          <Personal resumeinfo={resumeinfo}/>
          <Summary resumeinfo={resumeinfo}/>
          <Experience resumeinfo={resumeinfo}/>
          <Education resumeinfo={resumeinfo}/>
          <Skills  resumeinfo={resumeinfo}/>
      </div>
    </div>
  )
}

export default Resumepreview
import React from 'react';

const ResumePDFTemplate = ({ resumeData }) => {
  // Handle undefined or null resumeData gracefully
  if (!resumeData) {
    console.warn('ResumePDFTemplate: No resume data provided');
    return (
      <div id="resume-pdf-template" className="bg-white text-black p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Resume Preview</h1>
          <p className="text-gray-600">No resume data available</p>
        </div>
      </div>
    );
  }

  // Debug: Log the resume data structure
  console.log('ResumePDFTemplate: Resume data received:', resumeData);

  // Extract data from the actual resume structure
  const {
    firstName = '',
    lastName = '',
    jobTitle = '',
    address = '',
    phone = '',
    resumeemail = '',
    useremail = '',
    themeColor = '#3b82f6',
    summary = '',
    experience = [],
    education = [],
    skills = []
  } = resumeData;

  return (
    <div id="resume-pdf-template" className="bg-white text-black p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div className="text-center mb-8 border-b-2 pb-6" style={{ borderColor: themeColor }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: themeColor }}>
          {firstName} {lastName}
        </h1>
        {jobTitle && <h2 className="text-xl font-semibold text-gray-700 mb-2">{jobTitle}</h2>}
        <div className="text-gray-700 space-y-1">
          {address && <p className="text-lg">{address}</p>}
          <div className="flex justify-center gap-6 text-lg">
            {phone && <p>{phone}</p>}
            {(resumeemail || useremail) && <p>{resumeemail || useremail}</p>}
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2" style={{ borderColor: themeColor }}>
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="border-l-4 pl-4" style={{ borderColor: themeColor }}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{exp.title || 'Job Title'}</h3>
                  <span className="text-gray-600 text-sm">
                    {exp.startDate || ''} - {exp.endDate === 'Today' ? 'Present' : (exp.endDate || 'Present')}
                  </span>
                </div>
                <p className="font-medium mb-2" style={{ color: themeColor }}>
                  {exp.companyName && `${exp.companyName}`}
                  {exp.city && `, ${exp.city}`}
                  {exp.state && `, ${exp.state}`}
                </p>
                {exp.workSummery && (
                  <div 
                    className="text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: exp.workSummery }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2" style={{ borderColor: themeColor }}>
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <div key={index} className="border-l-4 pl-4" style={{ borderColor: themeColor }}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{edu.degree || 'Degree'}</h3>
                  <span className="text-gray-600 text-sm">
                    {edu.startDate || ''} - {edu.endDate || 'Present'}
                  </span>
                </div>
                <p className="font-medium mb-1" style={{ color: themeColor }}>{edu.universityName || 'University Name'}</p>
                {edu.major && <p className="text-gray-700">Major: {edu.major}</p>}
                {edu.description && <p className="text-gray-700 mt-2">{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2" style={{ borderColor: themeColor }}>
            Skills
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center">
                <span className="text-gray-700 mr-2">
                  {skill.name || 'Unnamed Skill'}
                </span>
                {skill.rating > 0 && (
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <div
                        key={dot}
                        className={`w-2 h-2 rounded-full ${
                          dot <= skill.rating ? 'bg-current' : 'bg-gray-300'
                        }`}
                        style={{
                          color: dot <= skill.rating ? themeColor : undefined
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumePDFTemplate;

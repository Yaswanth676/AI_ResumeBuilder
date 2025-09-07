import React from 'react';

const ResumePDFTemplate = ({ resumeData }) => {
  const {
    personal = {},
    summary = '',
    experience = [],
    education = [],
    skills = []
  } = resumeData;

  return (
    <div id="resume-pdf-template" className="bg-white text-black p-8 max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div className="text-center mb-8 border-b-2 border-blue-600 pb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {personal.firstName || ''} {personal.lastName || ''}
        </h1>
        <div className="text-gray-700 space-y-1">
          {personal.email && <p className="text-lg">{personal.email}</p>}
          {personal.phone && <p className="text-lg">{personal.phone}</p>}
          {personal.address && <p className="text-lg">{personal.address}</p>}
          {personal.linkedin && (
            <p className="text-lg">
              <a href={personal.linkedin} className="text-blue-600 hover:underline">
                {personal.linkedin}
              </a>
            </p>
          )}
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
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{exp.jobTitle || 'Job Title'}</h3>
                  <span className="text-gray-600 text-sm">
                    {exp.startDate || ''} - {exp.endDate || 'Present'}
                  </span>
                </div>
                <p className="text-blue-600 font-medium mb-2">{exp.company || 'Company Name'}</p>
                <p className="text-gray-700 leading-relaxed">{exp.description || ''}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <div key={index} className="border-l-4 border-green-600 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{edu.degree || 'Degree'}</h3>
                  <span className="text-gray-600 text-sm">
                    {edu.startDate || ''} - {edu.endDate || 'Present'}
                  </span>
                </div>
                <p className="text-green-600 font-medium mb-1">{edu.school || 'School Name'}</p>
                {edu.gpa && <p className="text-gray-700">GPA: {edu.gpa}</p>}
                {edu.description && <p className="text-gray-700 mt-2">{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2">
            Skills
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                <span className="text-gray-700">{skill.name || skill}</span>
                {skill.level && (
                  <span className="ml-auto text-sm text-gray-500">
                    {skill.level}
                  </span>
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

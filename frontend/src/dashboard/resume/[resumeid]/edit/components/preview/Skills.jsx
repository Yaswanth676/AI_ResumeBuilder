import React from 'react'
import { Circle } from 'lucide-react'

const Skills = ({ resumeinfo }) => {
  // Don't render if resumeinfo or skills are not available
  if (!resumeinfo?.skills || !Array.isArray(resumeinfo.skills)) {
    return null;
  }

  return (
    <div>
      <h2 className='text-center font-semibold text-xl' style={{
        color: resumeinfo?.themeColor
      }}>Skills</h2>    
      <hr className='border-[1px] mt-2 mb-3' style={{
        borderColor: resumeinfo?.themeColor
      }}></hr>
      <div className='grid grid-cols-2 gap-3'>
        {resumeinfo.skills.map((item, index) => (
          <div className='flex flex-row gap-4 items-center' key={index}>
            <h2 className='flex-1'>{item?.name}</h2>
            {item?.rating > 0 && (
              <div className='flex gap-1'>
                {[1, 2, 3, 4, 5].map((dot) => (
                  <Circle
                    key={dot}
                    className={`h-3 w-3 ${
                      dot <= item.rating ? 'fill-current' : 'text-gray-300'
                    }`}
                    style={{
                      color: dot <= item.rating ? resumeinfo?.themeColor : undefined
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
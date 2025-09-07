import { createContext, useContext, useState } from "react";

// Create context is used to see the changes in resume preview whenever there is change in form section
export const Resumeinfo = createContext(null);

// Custom hook to use the resume context
export const useResumeinfo = () => {
  const context = useContext(Resumeinfo);
  if (!context) {
    throw new Error('useResumeinfo must be used within a ResumeinfoProvider');
  }
  return context;
};

// Context provider component
export const ResumeinfoProvider = ({ children }) => {
  const [resumeinfo, setResumeinfo] = useState(null);

  return (
    <Resumeinfo.Provider value={{ resumeinfo, setResumeinfo }}>
      {children}
    </Resumeinfo.Provider>
  );
};
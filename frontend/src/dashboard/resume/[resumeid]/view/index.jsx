import { Button } from '@/components/ui/button'
import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Resumeinfo } from '@/context/resumeinfo'
import Resumepreview from '../edit/components/resumepreview'
import { RWebShare } from 'react-web-share'
import PDFDownloadButton from '@/components/pdf/PDFDownloadButton'
import ResumePDFTemplate from '@/components/pdf/ResumePDFTemplate'

const View = () => {
    const params = useParams();

    const handlePrint = () => {
        // Hide elements that shouldn't be printed
        const noPrintElements = document.querySelectorAll('#no-print');
        const headerElements = document.querySelectorAll('header, nav, .header, .navbar');
        
        // Hide elements
        noPrintElements.forEach(el => el.style.display = 'none');
        headerElements.forEach(el => el.style.display = 'none');
        
        // Add print class to body
        document.body.classList.add('printing');
        
        // Print the page
        window.print();
        
        // Restore elements after printing
        setTimeout(() => {
            noPrintElements.forEach(el => el.style.display = '');
            headerElements.forEach(el => el.style.display = '');
            document.body.classList.remove('printing');
        }, 1000);
    };

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    console.error('No authentication token found');
                    return;
                }

                const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000/';
                const res = await fetch(`${serverUrl}resume/${params.resumeid}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                
                const data = await res.json();
                console.log('Resume data:', data);
                
                if (data.success && data.resume) {
                    setResumeinfo(data.resume);
                } else {
                    console.error('Failed to fetch resume:', data.error);
                }
            } catch (error) {
                console.error('Error fetching resume:', error);
            }
        };

        fetchResume();
    }, [params.resumeid]);

    const [resumeinfo, setResumeinfo] = useState(null);
   const resumeid=resumeinfo?.id
    return (
        <Resumeinfo.Provider value={{ resumeinfo, setResumeinfo }}>
            <div>
                <div id='no-print'>
                    <h2 className='font-medium text-2xl text-center mt-12'>
                        Congratulations! Your Ultimate AI generated Resume is ready!
                    </h2>
                    <p className='text-center text-gray-300'>
                        Now you are ready to download your resume and share it with your family and friends.
                    </p>
                    <div className='justify-between flex mt-3 px-20 md:px-44 gap-4'>
                        <div className="flex gap-2">
                            <PDFDownloadButton 
                                resumeData={resumeinfo}
                                filename={`${resumeinfo?.firstName || 'Resume'}_${resumeinfo?.lastName || 'Builder'}.pdf`}
                                elementId="resume-pdf-template"
                            />
                            <Button onClick={handlePrint} variant="outline">
                                Print Resume
                            </Button>
                        </div>
                        <RWebShare
                            data={{
                                text: "Check my resume",
                                url: import.meta.env.VITE_BASE_URL+"dashboard"+"/resume/"+resumeid+"/view",
                                title: "Resume",
                            }}
                            onClick={() => console.log("shared successfully!")}
                        >
                            <Button>Share</Button>
                        </RWebShare>
                    </div>
                </div>

                <div className='md:px-40 mt-5' id="print-area">
                    <Resumepreview />
                </div>

                {/* Hidden PDF Template for PDF generation */}
                <div style={{ position: 'absolute', left: '-9999px', top: '-9999px', visibility: 'hidden' }}>
                    <ResumePDFTemplate resumeData={resumeinfo} />
                </div>
            </div>
        </Resumeinfo.Provider>
    )
}

export default View;

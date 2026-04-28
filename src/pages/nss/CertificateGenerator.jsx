import React, { useRef } from 'react';
import { mockNssStudents } from '../../utils/dummyData';
import { Download, Award } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CertificateGenerator = () => {
  const certificateRef = useRef(null);
  
  // Show first student as demo
  const student = mockNssStudents[1]; // Simran Kaur has 120 hours

  const downloadPDF = () => {
    const input = certificateRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${student.name}_NSS_Certificate.pdf`);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Certificate Generation</h1>
        <button onClick={downloadPDF} className="btn-primary flex items-center">
          <Download className="h-4 w-4 mr-2" /> Download PDF
        </button>
      </div>

      <div className="card p-6 overflow-hidden bg-slate-100 flex justify-center">
        
        {/* Certificate Template */}
        <div 
          ref={certificateRef}
          className="bg-white p-12 border-[12px] border-double border-primary-800 shadow-xl w-full max-w-4xl text-center relative"
          style={{ minHeight: '500px' }}
        >
          <div className="absolute top-8 right-8 text-primary-200 opacity-20">
            <Award className="h-48 w-48" />
          </div>
          
          <h1 className="text-4xl font-serif font-bold text-primary-900 mb-2">National Service Scheme</h1>
          <h2 className="text-xl text-slate-600 mb-8">Certificate of Appreciation</h2>
          
          <p className="text-lg text-slate-700 mb-4">This is to certify that</p>
          <p className="text-3xl font-bold text-slate-900 border-b-2 border-slate-300 inline-block px-12 pb-2 mb-6">
            {student.name}
          </p>
          
          <p className="text-lg text-slate-700 mb-6 max-w-2xl mx-auto leading-relaxed">
            of <span className="font-bold">{student.branch} ({student.year})</span>, bearing NSS ID <span className="font-bold">{student.nssId}</span>, has successfully completed <span className="font-bold text-primary-600">{student.totalHours} hours</span> of community service under the National Service Scheme. 
          </p>
          
          <p className="text-md text-slate-600 italic mb-16">
            Their dedication to social service and national development is highly appreciated.
          </p>
          
          <div className="flex justify-between px-16 mt-12">
            <div className="text-center">
              <div className="border-b border-slate-800 w-48 mb-2"></div>
              <p className="font-bold text-slate-800">NSS Coordinator</p>
            </div>
            <div className="text-center">
              <div className="border-b border-slate-800 w-48 mb-2"></div>
              <p className="font-bold text-slate-800">College Principal</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CertificateGenerator;

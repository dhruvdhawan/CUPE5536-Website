import { useState } from 'react';
import { FileText, Download, X } from 'lucide-react';
import Footer from '../../components/Footer';

type DocumentType = 'bylaws' | 'expense' | null;

export default function Bylaws() {
  const [selectedDoc, setSelectedDoc] = useState<DocumentType>(null);

  const documents = [
    {
      id: 'bylaws',
      title: 'CUPE 5536 Bylaws 2023',
      description: 'Our bylaws govern the operations of CUPE 5536 and outline the rights and responsibilities of members.',
      file: '/CUPE 5536 BYLAWS 2023.pdf'
    },
    {
      id: 'expense',
      title: 'Expense Report Form',
      description: 'Expense report forms are available for members to claim reimbursement for authorized union expenses.',
      file: '/CUPE 5536 Expense Form - 2025-2.pdf'
    }
  ];

  const selectedDocument = documents.find(doc => doc.id === selectedDoc);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bylaws and Expense Report</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!selectedDoc ? (
            <>
              <div className="mb-8 max-w-4xl">
                <p className="text-gray-700 leading-relaxed">
                  Our bylaws govern the operations of CUPE 5536 and outline the rights and responsibilities of members.
                  Expense report forms are available for members to claim reimbursement for authorized union expenses.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
                {documents.map((doc) => (
                  <div key={doc.id} className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-[#564090] transition-all">
                    <div className="flex items-start mb-4">
                      <FileText className="h-8 w-8 text-[#564090] mr-4 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{doc.title}</h3>
                        <p className="text-gray-600 mb-4">{doc.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setSelectedDoc(doc.id as DocumentType)}
                        className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-[#564090] text-white rounded-md hover:bg-[#4a3577] transition-colors"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Document
                      </button>
                      <a
                        href={doc.file}
                        download
                        className="inline-flex items-center px-4 py-2 border-2 border-[#564090] text-[#564090] rounded-md hover:bg-[#f5f3f9] transition-colors"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <button
                    onClick={() => setSelectedDoc(null)}
                    className="inline-flex items-center text-[#564090] hover:text-[#4a3577] mb-2"
                  >
                    ← Back to documents
                  </button>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedDocument?.title}</h2>
                </div>
                <a
                  href={selectedDocument?.file}
                  download
                  className="inline-flex items-center px-4 py-2 bg-[#564090] text-white rounded-md hover:bg-[#4a3577] transition-colors"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </a>
              </div>

              <div className="bg-gray-100 rounded-lg overflow-hidden" style={{ height: 'calc(100vh - 300px)', minHeight: '600px' }}>
                <iframe
                  src={selectedDocument?.file}
                  className="w-full h-full"
                  title={selectedDocument?.title}
                />
              </div>

              <div className="text-center text-sm text-gray-600 mt-4">
                <p>Having trouble viewing the document? <a href={selectedDocument?.file} download className="text-[#564090] hover:text-[#4a3577] underline">Download it here</a></p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

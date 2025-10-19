import React, { useState } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { EvidenceUploadStep as EvidenceUploadStepType, EvidenceItem } from '@/types';
import { Upload, FileText, Image, X } from 'lucide-react';

interface EvidenceUploadStepProps {
  stepData: EvidenceUploadStepType;
  onUpdate: (data: Partial<EvidenceUploadStepType>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const EvidenceUploadStep: React.FC<EvidenceUploadStepProps> = ({
  stepData,
  onUpdate,
  onNext,
  onPrev
}) => {
  const [evidenceItems, setEvidenceItems] = useState<EvidenceItem[]>(
    stepData.evidenceItems || []
  );
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = (files: FileList) => {
    Array.from(files).forEach(file => {
      const newEvidence: EvidenceItem = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        uploadedAt: new Date(),
        description: ''
      };
      
      setEvidenceItems(prev => [...prev, newEvidence]);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const removeEvidence = (id: string) => {
    setEvidenceItems(prev => prev.filter(item => item.id !== id));
  };

  const updateDescription = (id: string, description: string) => {
    setEvidenceItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, description } : item
      )
    );
  };

  const handleNext = () => {
    onUpdate({
      evidenceItems,
      isCompleted: true
    });
    onNext();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image size={20} className="text-blue-600" />;
    return <FileText size={20} className="text-gray-600" />;
  };

  return (
    <StepContainer
      title="Evidence and Result Upload"
      description="Upload supporting evidence for each selected treatment or procedure."
      currentStep={4}
      totalSteps={7}
      onNext={handleNext}
      onPrev={onPrev}
      nextDisabled={evidenceItems.length === 0}
      nextLabel="Continue"
    >
      <div className="space-y-6">
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <Upload size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Upload Evidence Files
          </h3>
          <p className="text-gray-600 mb-4">
            Drag and drop files here, or click to select files
          </p>
          
          <input
            type="file"
            multiple
            accept="image/*,.pdf,.doc,.docx"
            onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
            className="hidden"
            id="file-upload"
          />
          
          <label
            htmlFor="file-upload"
            className="btn-primary cursor-pointer inline-block"
          >
            Choose Files
          </label>
          
          <p className="text-sm text-gray-500 mt-2">
            Supported formats: Images, PDF, Word documents
          </p>
        </div>

        {/* Uploaded Files */}
        {evidenceItems.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Uploaded Evidence ({evidenceItems.length})
            </h3>
            
            <div className="space-y-3">
              {evidenceItems.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    {getFileIcon(item.fileType)}
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-800">{item.fileName}</h4>
                        <button
                          onClick={() => removeEvidence(item.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Remove file"
                          aria-label={`Remove ${item.fileName}`}
                        >
                          <X size={16} />
                        </button>
                      </div>
                      
                      <div className="text-sm text-gray-600 mb-3">
                        <p>Size: {formatFileSize(item.fileSize)}</p>
                        <p>Uploaded: {item.uploadedAt.toLocaleString()}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description (optional)
                        </label>
                        <textarea
                          value={item.description || ''}
                          onChange={(e) => updateDescription(item.id, e.target.value)}
                          placeholder="Add a brief description of this evidence..."
                          className="form-textarea h-20"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Evidence Requirements</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Upload test results, scans, or clinical images</li>
            <li>• Include brief descriptions for each uploaded file</li>
            <li>• Ensure all files are clear and legible</li>
            <li>• Files will be attached to your claim submission</li>
          </ul>
        </div>
      </div>
    </StepContainer>
  );
};

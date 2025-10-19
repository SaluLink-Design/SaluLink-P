import React, { useState } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { ClaimCompilationStep as ClaimCompilationStepType, PatientCase } from '@/types';
import { Download, Save, CheckCircle, FileText } from 'lucide-react';

interface ClaimCompilationStepProps {
  stepData: ClaimCompilationStepType;
  onUpdate: (data: Partial<ClaimCompilationStepType>) => void;
  onPrev: () => void;
  caseData: PatientCase;
}

export const ClaimCompilationStep: React.FC<ClaimCompilationStepProps> = ({
  stepData,
  onUpdate,
  onPrev,
  caseData
}) => {
  const [claimSummary, setClaimSummary] = useState(stepData.claimSummary || null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateClaimSummary = () => {
    setIsGenerating(true);
    
    // Simulate claim generation
    setTimeout(() => {
      const summary = {
        patientInfo: {
          name: 'John Doe', // Mock data
          id: 'P123456'
        },
        condition: caseData.steps.step2.confirmedCondition || {
          name: 'Cardiac Failure',
          icdCode: 'I50.9',
          icdDescription: 'Heart failure, unspecified',
          category: 'cardiovascular'
        },
        treatments: {
          diagnostic: caseData.steps.step3.selectedDiagnosticItems || [],
          management: caseData.steps.step3.selectedManagementItems || []
        },
        medications: caseData.steps.step6.selectedMedicines || [],
        evidence: caseData.steps.step4.evidenceItems || [],
        motivations: caseData.steps.step6.motivations || [],
        generatedAt: new Date()
      };
      
      setClaimSummary(summary);
      onUpdate({ 
        claimSummary: summary,
        isCompleted: true 
      });
      setIsGenerating(false);
    }, 2000);
  };

  const exportToPDF = () => {
    // Mock PDF export
    console.log('Exporting to PDF...');
    alert('PDF export functionality would be implemented here');
  };

  const saveCase = () => {
    // Mock case saving
    console.log('Saving case...');
    alert('Case saved successfully!');
  };

  return (
    <StepContainer
      title="Claim Compilation and Case Management"
      description="Review the completed claim summary and export or save the case."
      currentStep={7}
      totalSteps={7}
      onPrev={onPrev}
      showNavigation={false}
    >
      <div className="space-y-6">
        {/* Generate Claim Button */}
        {!claimSummary && (
          <div className="text-center py-8">
            <button
              onClick={generateClaimSummary}
              disabled={isGenerating}
              className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-medium transition-all mx-auto ${
                isGenerating
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-400 border-t-transparent"></div>
                  <span>Generating Claim...</span>
                </>
              ) : (
                <>
                  <CheckCircle size={20} />
                  <span>Generate Claim Summary</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Claim Summary */}
        {claimSummary && (
          <div className="space-y-6">
            {/* Header */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                <CheckCircle size={20} className="mr-2" />
                Claim Summary Generated
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-green-700">Patient:</p>
                  <p className="text-green-800">{claimSummary.patientInfo.name} ({claimSummary.patientInfo.id})</p>
                </div>
                <div>
                  <p className="font-medium text-green-700">Generated:</p>
                  <p className="text-green-800">{claimSummary.generatedAt.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Condition Details */}
            <div className="card">
              <h4 className="font-semibold text-gray-800 mb-3">Confirmed Condition</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Condition</p>
                  <p className="text-gray-800">{claimSummary.condition.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">ICD-10 Code</p>
                  <p className="text-gray-800 font-mono">{claimSummary.condition.icdCode}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Category</p>
                  <p className="text-gray-800 capitalize">{claimSummary.condition.category}</p>
                </div>
              </div>
            </div>

            {/* Treatments */}
            <div className="card">
              <h4 className="font-semibold text-gray-800 mb-3">Selected Treatments</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-gray-700 mb-2">Diagnostic Procedures</h5>
                  <ul className="space-y-1">
                    {claimSummary.treatments.diagnostic.map((item, index) => (
                      <li key={index} className="text-sm text-gray-600">
                        • {item.procedureDescription} ({item.procedureCode})
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-gray-700 mb-2">Management Procedures</h5>
                  <ul className="space-y-1">
                    {claimSummary.treatments.management.map((item, index) => (
                      <li key={index} className="text-sm text-gray-600">
                        • {item.procedureDescription} ({item.procedureCode})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Medications */}
            <div className="card">
              <h4 className="font-semibold text-gray-800 mb-3">Selected Medications</h4>
              <div className="space-y-2">
                {claimSummary.medications.map((med, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-gray-800">{med.medicine.medicineName}</p>
                      <p className="text-sm text-gray-600">{med.medicine.activeIngredient}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-800">{med.medicine.cdaCorePrioritySaver}</p>
                      {med.isExcluded && (
                        <p className="text-xs text-red-600">Plan Exclusion</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Evidence */}
            <div className="card">
              <h4 className="font-semibold text-gray-800 mb-3">Uploaded Evidence</h4>
              <div className="space-y-2">
                {claimSummary.evidence.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                    <FileText size={16} className="text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-800">{item.fileName}</p>
                      {item.description && (
                        <p className="text-sm text-gray-600">{item.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Motivations */}
            {claimSummary.motivations.length > 0 && (
              <div className="card">
                <h4 className="font-semibold text-gray-800 mb-3">Medication Motivations</h4>
                <div className="space-y-3">
                  {claimSummary.motivations.map((motivation, index) => (
                    <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                      <p className="font-medium text-yellow-800">{motivation.medicineId}</p>
                      <p className="text-sm text-yellow-700">{motivation.motivationText}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={exportToPDF}
                className="flex items-center space-x-2 btn-primary"
              >
                <Download size={20} />
                <span>Export PDF</span>
              </button>
              
              <button
                onClick={saveCase}
                className="flex items-center space-x-2 btn-secondary"
              >
                <Save size={20} />
                <span>Save Case</span>
              </button>
            </div>
          </div>
        )}

        {/* Completion Message */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Claim Compilation Complete</h4>
          <p className="text-sm text-blue-700">
            Your claim has been successfully compiled and is ready for submission. 
            You can export it as a PDF or save it to your case management system.
          </p>
        </div>
      </div>
    </StepContainer>
  );
};

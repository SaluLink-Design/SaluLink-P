import React, { useState } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { PatientInputStep as PatientInputStepType } from '@/types';
import { clinicalBERTService } from '@/lib/services';
import { Brain, Loader2 } from 'lucide-react';

interface PatientInputStepProps {
  stepData: PatientInputStepType;
  onUpdate: (data: Partial<PatientInputStepType>) => void;
  onNext: () => void;
  isAnalyzing: boolean;
}

export const PatientInputStep: React.FC<PatientInputStepProps> = ({
  stepData,
  onUpdate,
  onNext,
  isAnalyzing
}) => {
  const [notes, setNotes] = useState(stepData.clinicalNotes || '');

  const handleAnalyze = async () => {
    if (!notes.trim()) return;

    onUpdate({ clinicalNotes: notes });
    
    try {
      const analysisResult = await clinicalBERTService.analyzeClinicalNotes(notes);
      onUpdate({ 
        analysisResult,
        isCompleted: true 
      });
    } catch (error) {
      console.error('Analysis failed:', error);
    }
  };

  const handleNext = () => {
    if (stepData.isCompleted) {
      onNext();
    }
  };

  return (
    <StepContainer
      title="Patient Input and Clinical Note Analysis"
      description="Enter the patient's clinical notes and let ClinicalBERT analyze them to identify potential chronic conditions."
      currentStep={1}
      totalSteps={7}
      onNext={handleNext}
      nextDisabled={!stepData.isCompleted}
      nextLabel="Analyze & Continue"
    >
      <div className="space-y-6">
        {/* Patient Notes Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Patient Clinical Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter detailed clinical notes about the patient's symptoms, history, and findings..."
            className="form-textarea h-48"
            disabled={isAnalyzing}
          />
          <p className="text-sm text-gray-500 mt-2">
            ClinicalBERT will analyze these notes to identify potential chronic conditions.
          </p>
        </div>

        {/* Analysis Button */}
        <div className="flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!notes.trim() || isAnalyzing}
            className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-medium transition-all ${
              !notes.trim() || isAnalyzing
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Brain size={20} />
                <span>Analyze with ClinicalBERT</span>
              </>
            )}
          </button>
        </div>

        {/* Analysis Results */}
        {stepData.analysisResult && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
              <Brain size={20} className="mr-2" />
              Analysis Results
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-blue-700 mb-2">
                  Detected Conditions:
                </p>
                {stepData.analysisResult.suggestedConditions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {stepData.analysisResult.suggestedConditions.map((condition, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {condition.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-blue-600 text-sm">No chronic conditions detected</p>
                )}
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-blue-600">
                <span>
                  Confidence: {Math.round(stepData.analysisResult.confidence * 100)}%
                </span>
                <span>
                  Processing Time: {stepData.analysisResult.processingTime}ms
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This analysis is for assistance purposes only. 
            Please review all suggestions carefully and confirm the appropriate condition 
            in the next step before proceeding with treatment protocols.
          </p>
        </div>
      </div>
    </StepContainer>
  );
};

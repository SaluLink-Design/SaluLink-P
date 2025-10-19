import React, { useState, useEffect } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { ConditionConfirmationStep as ConditionConfirmationStepType, Condition } from '@/types';
import { authiService } from '@/lib/services';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface ConditionConfirmationStepProps {
  stepData: ConditionConfirmationStepType;
  onUpdate: (data: Partial<ConditionConfirmationStepType>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const ConditionConfirmationStep: React.FC<ConditionConfirmationStepProps> = ({
  stepData,
  onUpdate,
  onNext,
  onPrev
}) => {
  const [selectedCondition, setSelectedCondition] = useState<Condition | null>(
    stepData.confirmedCondition || null
  );
  const [icdMapping, setIcdMapping] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleConditionSelect = async (condition: Condition) => {
    setSelectedCondition(condition);
    setLoading(true);

    try {
      const mapping = await authiService.mapConditionToICD10(condition.name);
      setIcdMapping(mapping);
      onUpdate({ 
        confirmedCondition: condition,
        isCompleted: true 
      });
    } catch (error) {
      console.error('Failed to map condition:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (stepData.isCompleted) {
      onNext();
    }
  };

  // Mock suggested conditions - in real app, this would come from Step 1
  const suggestedConditions: Condition[] = [
    {
      name: 'Cardiac Failure',
      icdCode: 'I50.9',
      icdDescription: 'Heart failure, unspecified',
      category: 'cardiovascular'
    },
    {
      name: 'Hypertension',
      icdCode: 'I10',
      icdDescription: 'Essential (primary) hypertension',
      category: 'cardiovascular'
    },
    {
      name: 'Diabetes Mellitus Type 2',
      icdCode: 'E11.9',
      icdDescription: 'Non-insulin-dependent diabetes mellitus without complications',
      category: 'endocrine'
    }
  ];

  return (
    <StepContainer
      title="Condition Confirmation and ICD-10 Mapping"
      description="Confirm the detected condition and view its ICD-10 code mapping and description."
      currentStep={2}
      totalSteps={7}
      onNext={handleNext}
      onPrev={onPrev}
      nextDisabled={!stepData.isCompleted}
      nextLabel="Confirm & Continue"
    >
      <div className="space-y-6">
        {/* Suggested Conditions */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Select the Confirmed Condition
          </h3>
          
          <div className="grid gap-4">
            {suggestedConditions.map((condition, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  selectedCondition?.name === condition.name
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => handleConditionSelect(condition)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-800">{condition.name}</h4>
                    <p className="text-sm text-gray-600">{condition.icdDescription}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      condition.category === 'cardiovascular'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {condition.category}
                    </span>
                    
                    {selectedCondition?.name === condition.name && (
                      <CheckCircle size={20} className="text-primary-600" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ICD-10 Mapping Results */}
        {icdMapping && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
              <CheckCircle size={20} className="mr-2" />
              ICD-10 Mapping Confirmed
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-medium text-green-700 mb-1">Condition</p>
                  <p className="text-green-800 font-medium">{icdMapping.icdMapping.condition}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-green-700 mb-1">ICD-10 Code</p>
                  <p className="text-green-800 font-mono font-medium">{icdMapping.icdMapping.icdCode}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-green-700 mb-1">Category</p>
                  <p className="text-green-800 font-medium capitalize">
                    {selectedCondition?.category}
                  </p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-green-700 mb-2">Full Description</p>
                <p className="text-green-800">{icdMapping.icdMapping.icdDescription}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent"></div>
              <p className="text-blue-800">Mapping condition to ICD-10 codes...</p>
            </div>
          </div>
        )}

        {/* Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle size={20} className="text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm text-blue-800">
                <strong>Authi 1.0</strong> has successfully mapped your selected condition to the 
                appropriate ICD-10 code. This mapping will be used to generate treatment protocols 
                and medication recommendations in the next steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </StepContainer>
  );
};

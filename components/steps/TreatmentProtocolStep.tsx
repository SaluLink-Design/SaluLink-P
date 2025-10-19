import React, { useState } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { TreatmentProtocolStep as TreatmentProtocolStepType, DiagnosticItem, ManagementItem } from '@/types';
import { Checkbox, CheckCircle } from 'lucide-react';

interface TreatmentProtocolStepProps {
  stepData: TreatmentProtocolStepType;
  onUpdate: (data: Partial<TreatmentProtocolStepType>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const TreatmentProtocolStep: React.FC<TreatmentProtocolStepProps> = ({
  stepData,
  onUpdate,
  onNext,
  onPrev
}) => {
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<DiagnosticItem[]>(
    stepData.selectedDiagnosticItems || []
  );
  const [selectedManagement, setSelectedManagement] = useState<ManagementItem[]>(
    stepData.selectedManagementItems || []
  );

  // Mock treatment protocol data
  const diagnosticBasket: DiagnosticItem[] = [
    {
      procedureDescription: 'ECG – Electrocardiogram',
      procedureCode: '1232',
      numberOfTestsCovered: 1
    },
    {
      procedureDescription: 'Echocardiography',
      procedureCode: '3620',
      numberOfTestsCovered: 1
    },
    {
      procedureDescription: 'B-Type natriuretic peptide',
      procedureCode: '4488',
      numberOfTestsCovered: 1
    }
  ];

  const managementBasket: ManagementItem[] = [
    {
      procedureDescription: 'ECG – Electrocardiogram',
      procedureCode: '1232',
      numberOfProceduresCovered: 3
    },
    {
      procedureDescription: 'Echocardiography',
      procedureCode: '3620',
      numberOfProceduresCovered: 2
    },
    {
      procedureDescription: 'U & E only',
      procedureCode: '4171',
      numberOfProceduresCovered: 4
    }
  ];

  const handleDiagnosticToggle = (item: DiagnosticItem) => {
    const isSelected = selectedDiagnostic.some(d => d.procedureCode === item.procedureCode);
    
    if (isSelected) {
      setSelectedDiagnostic(prev => prev.filter(d => d.procedureCode !== item.procedureCode));
    } else {
      setSelectedDiagnostic(prev => [...prev, item]);
    }
  };

  const handleManagementToggle = (item: ManagementItem) => {
    const isSelected = selectedManagement.some(m => m.procedureCode === item.procedureCode);
    
    if (isSelected) {
      setSelectedManagement(prev => prev.filter(m => m.procedureCode !== item.procedureCode));
    } else {
      setSelectedManagement(prev => [...prev, item]);
    }
  };

  const handleNext = () => {
    onUpdate({
      selectedDiagnosticItems: selectedDiagnostic,
      selectedManagementItems: selectedManagement,
      isCompleted: true
    });
    onNext();
  };

  return (
    <StepContainer
      title="Treatment Protocol Generation"
      description="Select the diagnostic and ongoing management procedures for the confirmed condition."
      currentStep={3}
      totalSteps={7}
      onNext={handleNext}
      onPrev={onPrev}
      nextDisabled={selectedDiagnostic.length === 0 && selectedManagement.length === 0}
      nextLabel="Confirm Treatment"
    >
      <div className="space-y-8">
        {/* Diagnostic Basket */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Diagnostic Basket
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Select the diagnostic procedures performed to confirm the chronic condition.
          </p>
          
          <div className="space-y-3">
            {diagnosticBasket.map((item, index) => {
              const isSelected = selectedDiagnostic.some(d => d.procedureCode === item.procedureCode);
              
              return (
                <div
                  key={index}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    isSelected ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleDiagnosticToggle(item)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                      }`}>
                        {isSelected && <CheckCircle size={12} className="text-white" />}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{item.procedureDescription}</h4>
                        <p className="text-sm text-gray-600">Code: {item.procedureCode}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {item.numberOfTestsCovered} test{item.numberOfTestsCovered !== 1 ? 's' : ''} covered
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ongoing Management Basket */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Ongoing Management Basket
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Select the procedures needed for long-term management of the condition.
          </p>
          
          <div className="space-y-3">
            {managementBasket.map((item, index) => {
              const isSelected = selectedManagement.some(m => m.procedureCode === item.procedureCode);
              
              return (
                <div
                  key={index}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    isSelected ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleManagementToggle(item)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                      }`}>
                        {isSelected && <CheckCircle size={12} className="text-white" />}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{item.procedureDescription}</h4>
                        <p className="text-sm text-gray-600">Code: {item.procedureCode}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {item.numberOfProceduresCovered} procedure{item.numberOfProceduresCovered !== 1 ? 's' : ''} covered
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        {(selectedDiagnostic.length > 0 || selectedManagement.length > 0) && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">Selected Items Summary</h4>
            <div className="text-sm text-green-700">
              <p>Diagnostic procedures: {selectedDiagnostic.length}</p>
              <p>Management procedures: {selectedManagement.length}</p>
            </div>
          </div>
        )}
      </div>
    </StepContainer>
  );
};

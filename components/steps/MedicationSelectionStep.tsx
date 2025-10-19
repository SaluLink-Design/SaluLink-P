import React, { useState } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { MedicationSelectionStep as MedicationSelectionStepType, SelectedMedicine, MedicationMotivation } from '@/types';
import { CheckCircle, AlertTriangle, FileText } from 'lucide-react';

interface MedicationSelectionStepProps {
  stepData: MedicationSelectionStepType;
  onUpdate: (data: Partial<MedicationSelectionStepType>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const MedicationSelectionStep: React.FC<MedicationSelectionStepProps> = ({
  stepData,
  onUpdate,
  onNext,
  onPrev
}) => {
  const [selectedMedicines, setSelectedMedicines] = useState<SelectedMedicine[]>(
    stepData.selectedMedicines || []
  );
  const [motivations, setMotivations] = useState<MedicationMotivation[]>(
    stepData.motivations || []
  );

  // Mock medication data from previous step
  const availableMedicines = [
    {
      medicine: {
        condition: 'Cardiac Failure',
        cdaCorePrioritySaver: 'R 65.00',
        cdaExecutiveComprehensive: 'R 75.00',
        medicineClass: 'ACE inhibitors: Plain',
        activeIngredient: 'Enalapril',
        medicineName: 'Enalapril Arya',
        strength: '5mg; 10mg; 20mg'
      },
      isExcluded: false,
      requiresMotivation: false
    },
    {
      medicine: {
        condition: 'Cardiac Failure',
        cdaCorePrioritySaver: 'R 60.00',
        cdaExecutiveComprehensive: 'R 70.00',
        medicineClass: 'Beta blocking agents: Selective',
        activeIngredient: 'Bisoprolol',
        medicineName: 'Adco-Bisocor',
        strength: '5mg; 10mg'
      },
      isExcluded: false,
      requiresMotivation: false
    },
    {
      medicine: {
        condition: 'Cardiac Failure',
        cdaCorePrioritySaver: 'R 120.00',
        cdaExecutiveComprehensive: 'R 120.00',
        medicineClass: 'Potassium sparing agents',
        activeIngredient: 'Spironolactone',
        medicineName: 'Aldactone',
        strength: '25mg',
        planRestrictions: 'Not available on KeyCare plans'
      },
      isExcluded: true,
      requiresMotivation: true
    }
  ];

  const handleMedicineToggle = (medicineData: any) => {
    const isSelected = selectedMedicines.some(sm => sm.medicine.medicineName === medicineData.medicine.medicineName);
    
    if (isSelected) {
      setSelectedMedicines(prev => prev.filter(sm => sm.medicine.medicineName !== medicineData.medicine.medicineName));
      // Remove motivation if exists
      setMotivations(prev => prev.filter(m => m.medicineId !== medicineData.medicine.medicineName));
    } else {
      setSelectedMedicines(prev => [...prev, medicineData]);
      
      // Add motivation if required
      if (medicineData.requiresMotivation) {
        setMotivations(prev => [...prev, {
          medicineId: medicineData.medicine.medicineName,
          motivationText: ''
        }]);
      }
    }
  };

  const updateMotivation = (medicineId: string, motivationText: string) => {
    setMotivations(prev => 
      prev.map(m => 
        m.medicineId === medicineId ? { ...m, motivationText } : m
      )
    );
  };

  const handleNext = () => {
    onUpdate({
      selectedMedicines,
      motivations,
      isCompleted: true
    });
    onNext();
  };

  const getCDAValue = (medicine: any) => {
    return medicine.cdaCorePrioritySaver; // Simplified for demo
  };

  return (
    <StepContainer
      title="Medication Selection and Motivation Handling"
      description="Select medications for the patient and provide motivations for plan exclusions."
      currentStep={6}
      totalSteps={7}
      onNext={handleNext}
      onPrev={onPrev}
      nextDisabled={selectedMedicines.length === 0}
      nextLabel="Complete Selection"
    >
      <div className="space-y-6">
        {/* Available Medications */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Select Medications
          </h3>
          
          <div className="space-y-4">
            {availableMedicines.map((medicineData, index) => {
              const isSelected = selectedMedicines.some(sm => sm.medicine.medicineName === medicineData.medicine.medicineName);
              
              return (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <button
                      onClick={() => handleMedicineToggle(medicineData)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-1 ${
                        isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && <CheckCircle size={12} className="text-white" />}
                    </button>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-gray-800">{medicineData.medicine.medicineName}</h4>
                          <p className="text-sm text-gray-600">{medicineData.medicine.activeIngredient}</p>
                          <p className="text-sm text-gray-500">{medicineData.medicine.strength}</p>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-lg font-semibold text-primary-600">
                            {getCDAValue(medicineData.medicine)}
                          </div>
                          <div className="text-xs text-gray-500">CDA Value</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                          {medicineData.medicine.medicineClass}
                        </span>
                        
                        {medicineData.isExcluded && (
                          <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs flex items-center">
                            <AlertTriangle size={12} className="mr-1" />
                            Plan Exclusion
                          </span>
                        )}
                        
                        {medicineData.requiresMotivation && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                            Requires Motivation
                          </span>
                        )}
                      </div>
                      
                      {/* Motivation Input */}
                      {isSelected && medicineData.requiresMotivation && (
                        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <label className="block text-sm font-medium text-yellow-800 mb-2">
                            <FileText size={16} className="inline mr-1" />
                            Motivation Required
                          </label>
                          <textarea
                            value={motivations.find(m => m.medicineId === medicineData.medicine.medicineName)?.motivationText || ''}
                            onChange={(e) => updateMotivation(medicineData.medicine.medicineName, e.target.value)}
                            placeholder="Explain why this medication is clinically necessary despite plan exclusion..."
                            className="form-textarea h-20"
                          />
                          <p className="text-xs text-yellow-700 mt-1">
                            Provide clinical justification for using this medication outside of plan coverage.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selection Summary */}
        {selectedMedicines.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">Selection Summary</h4>
            <div className="text-sm text-green-700 space-y-1">
              <p>Selected Medications: <strong>{selectedMedicines.length}</strong></p>
              <p>Medications Requiring Motivation: <strong>{motivations.length}</strong></p>
              {motivations.some(m => !m.motivationText.trim()) && (
                <p className="text-red-600">
                  ⚠️ Please complete all required motivations before proceeding.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Medication Selection Guidelines</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Select medications appropriate for the patient's condition</li>
            <li>• Medications with plan restrictions require clinical motivation</li>
            <li>• Provide detailed justification for excluded medications</li>
            <li>• All selections will be included in the final claim</li>
          </ul>
        </div>
      </div>
    </StepContainer>
  );
};

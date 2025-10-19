import React, { useState } from 'react';
import { StepContainer } from '@/components/StepContainer';
import { MedicationRecommendationStep as MedicationRecommendationStepType, Medicine, MedicalPlan } from '@/types';
import { Pill, Filter } from 'lucide-react';

interface MedicationRecommendationStepProps {
  stepData: MedicationRecommendationStepType;
  onUpdate: (data: Partial<MedicationRecommendationStepType>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const MedicationRecommendationStep: React.FC<MedicationRecommendationStepProps> = ({
  stepData,
  onUpdate,
  onNext,
  onPrev
}) => {
  const [selectedPlan, setSelectedPlan] = useState<MedicalPlan>(
    stepData.selectedPlan || { type: 'CORE', name: 'Core Plan' }
  );
  const [recommendedMedicines, setRecommendedMedicines] = useState<Medicine[]>(
    stepData.recommendedMedicines || []
  );

  // Mock medication data
  const mockMedicines: Medicine[] = [
    {
      condition: 'Cardiac Failure',
      cdaCorePrioritySaver: 'R 65.00',
      cdaExecutiveComprehensive: 'R 75.00',
      medicineClass: 'ACE inhibitors: Plain',
      activeIngredient: 'Enalapril',
      medicineName: 'Enalapril Arya',
      strength: '5mg; 10mg; 20mg'
    },
    {
      condition: 'Cardiac Failure',
      cdaCorePrioritySaver: 'R 60.00',
      cdaExecutiveComprehensive: 'R 70.00',
      medicineClass: 'Beta blocking agents: Selective',
      activeIngredient: 'Bisoprolol',
      medicineName: 'Adco-Bisocor',
      strength: '5mg; 10mg'
    },
    {
      condition: 'Cardiac Failure',
      cdaCorePrioritySaver: 'R 20.00',
      cdaExecutiveComprehensive: 'R 40.00',
      medicineClass: 'High-ceiling diuretics',
      activeIngredient: 'Furosemide',
      medicineName: 'Defulide',
      strength: '40mg'
    }
  ];

  const planTypes: MedicalPlan[] = [
    { type: 'CORE', name: 'Core Plan' },
    { type: 'PRIORITY', name: 'Priority Plan' },
    { type: 'SAVER', name: 'Saver Plan' },
    { type: 'EXECUTIVE', name: 'Executive Plan' },
    { type: 'COMPREHENSIVE', name: 'Comprehensive Plan' }
  ];

  const handlePlanChange = (plan: MedicalPlan) => {
    setSelectedPlan(plan);
    // Filter medicines based on plan restrictions
    const filteredMedicines = mockMedicines.filter(medicine => {
      if (medicine.planRestrictions) {
        if (medicine.planRestrictions.includes('Not available on KeyCare plans') && 
            ['CORE', 'PRIORITY', 'SAVER'].includes(plan.type)) {
          return false;
        }
        if (medicine.planRestrictions.includes('Only Executive and Comprehensive plans') && 
            !['EXECUTIVE', 'COMPREHENSIVE'].includes(plan.type)) {
          return false;
        }
      }
      return true;
    });
    setRecommendedMedicines(filteredMedicines);
  };

  const handleNext = () => {
    onUpdate({
      recommendedMedicines,
      selectedPlan,
      isCompleted: true
    });
    onNext();
  };

  const getCDAValue = (medicine: Medicine) => {
    if (['EXECUTIVE', 'COMPREHENSIVE'].includes(selectedPlan.type)) {
      return medicine.cdaExecutiveComprehensive;
    }
    return medicine.cdaCorePrioritySaver;
  };

  return (
    <StepContainer
      title="Medication Recommendations and Filtering"
      description="View medication options approved for the confirmed condition, filtered by medical aid plan type."
      currentStep={5}
      totalSteps={7}
      onNext={handleNext}
      onPrev={onPrev}
      nextDisabled={recommendedMedicines.length === 0}
      nextLabel="Continue to Selection"
    >
      <div className="space-y-6">
        {/* Plan Selection */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Filter size={20} className="mr-2" />
            Medical Aid Plan Filter
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {planTypes.map((plan) => (
              <button
                key={plan.type}
                onClick={() => handlePlanChange(plan)}
                className={`p-3 rounded-lg border text-center transition-all ${
                  selectedPlan.type === plan.type
                    ? 'border-primary-500 bg-primary-50 text-primary-800'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-sm">{plan.type}</div>
                <div className="text-xs text-gray-600">{plan.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Medication Recommendations */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Pill size={20} className="mr-2" />
            Recommended Medications
          </h3>
          
          {recommendedMedicines.length > 0 ? (
            <div className="space-y-4">
              {recommendedMedicines.map((medicine, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium text-gray-800">{medicine.medicineName}</h4>
                      <p className="text-sm text-gray-600">{medicine.activeIngredient}</p>
                      <p className="text-sm text-gray-500">{medicine.strength}</p>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-semibold text-primary-600">
                        {getCDAValue(medicine)}
                      </div>
                      <div className="text-xs text-gray-500">CDA Value</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                      {medicine.medicineClass}
                    </span>
                    
                    {medicine.planRestrictions && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                        {medicine.planRestrictions}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Pill size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No medications available for the selected plan.</p>
              <p className="text-sm">Try selecting a different plan type.</p>
            </div>
          )}
        </div>

        {/* Plan Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Plan Coverage Information</h4>
          <div className="text-sm text-blue-700 space-y-1">
            <p><strong>Core/Priority/Saver Plans:</strong> Basic coverage with lower CDA values</p>
            <p><strong>Executive/Comprehensive Plans:</strong> Enhanced coverage with higher CDA values</p>
            <p><strong>CDA Value:</strong> Coverage Designated Amount - the financial limit for medication</p>
          </div>
        </div>

        {/* Summary */}
        {recommendedMedicines.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">Summary</h4>
            <div className="text-sm text-green-700">
              <p>Selected Plan: <strong>{selectedPlan.name}</strong></p>
              <p>Available Medications: <strong>{recommendedMedicines.length}</strong></p>
              <p>Next: Select specific medications for the patient</p>
            </div>
          </div>
        )}
      </div>
    </StepContainer>
  );
};

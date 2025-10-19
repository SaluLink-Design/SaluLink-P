import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { PatientInputStep } from '@/components/steps/PatientInputStep';
import { ConditionConfirmationStep } from '@/components/steps/ConditionConfirmationStep';
import { TreatmentProtocolStep } from '@/components/steps/TreatmentProtocolStep';
import { EvidenceUploadStep } from '@/components/steps/EvidenceUploadStep';
import { MedicationRecommendationStep } from '@/components/steps/MedicationRecommendationStep';
import { MedicationSelectionStep } from '@/components/steps/MedicationSelectionStep';
import { ClaimCompilationStep } from '@/components/steps/ClaimCompilationStep';
import { AppState, PatientCase, CaseSteps } from '@/types';
import { loadConditionsData, loadMedicinesData, loadTreatmentData } from '@/lib/data-parser';
import { authiService } from '@/lib/services';

export default function Home() {
  const [appState, setAppState] = useState<AppState>({
    currentStep: 1,
    isAnalyzing: false,
    sidebarCollapsed: false
  });

  const [currentCase, setCurrentCase] = useState<PatientCase | null>(null);

  // Initialize data on component mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        const conditions = await loadConditionsData();
        const medicines = await loadMedicinesData();
        const treatments = await loadTreatmentData();
        
        await authiService.initializeData(conditions, medicines, treatments);
      } catch (error) {
        console.error('Failed to initialize data:', error);
      }
    };

    initializeData();
  }, []);

  const createNewCase = () => {
    const newCase: PatientCase = {
      id: Date.now().toString(),
      patientName: '',
      patientId: '',
      dateCreated: new Date(),
      status: 'draft',
      steps: {
        step1: { clinicalNotes: '', isCompleted: false },
        step2: { isCompleted: false },
        step3: { selectedDiagnosticItems: [], selectedManagementItems: [], isCompleted: false },
        step4: { evidenceItems: [], isCompleted: false },
        step5: { recommendedMedicines: [], selectedPlan: { type: 'CORE', name: 'Core Plan' }, isCompleted: false },
        step6: { selectedMedicines: [], motivations: [], isCompleted: false },
        step7: { claimSummary: {} as any, isCompleted: false }
      }
    };

    setCurrentCase(newCase);
    setAppState(prev => ({ ...prev, currentStep: 1 }));
  };

  const nextStep = () => {
    setAppState(prev => ({ ...prev, currentStep: Math.min(prev.currentStep + 1, 7) }));
  };

  const prevStep = () => {
    setAppState(prev => ({ ...prev, currentStep: Math.max(prev.currentStep - 1, 1) }));
  };

  const updateCaseStep = (stepNumber: number, stepData: any) => {
    if (!currentCase) return;

    const stepKey = `step${stepNumber}` as keyof CaseSteps;
    setCurrentCase(prev => ({
      ...prev!,
      steps: {
        ...prev!.steps,
        [stepKey]: { ...prev!.steps[stepKey], ...stepData }
      }
    }));
  };

  const renderCurrentStep = () => {
    if (!currentCase) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Welcome to SaluLink Chronic Treatment App
            </h2>
            <p className="text-gray-600 mb-8">
              Click "New Case" to start documenting a patient's chronic condition
            </p>
          </div>
        </div>
      );
    }

    switch (appState.currentStep) {
      case 1:
        return (
          <PatientInputStep
            stepData={currentCase.steps.step1}
            onUpdate={(data) => updateCaseStep(1, data)}
            onNext={nextStep}
            isAnalyzing={appState.isAnalyzing}
          />
        );
      case 2:
        return (
          <ConditionConfirmationStep
            stepData={currentCase.steps.step2}
            onUpdate={(data) => updateCaseStep(2, data)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <TreatmentProtocolStep
            stepData={currentCase.steps.step3}
            onUpdate={(data) => updateCaseStep(3, data)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 4:
        return (
          <EvidenceUploadStep
            stepData={currentCase.steps.step4}
            onUpdate={(data) => updateCaseStep(4, data)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 5:
        return (
          <MedicationRecommendationStep
            stepData={currentCase.steps.step5}
            onUpdate={(data) => updateCaseStep(5, data)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 6:
        return (
          <MedicationSelectionStep
            stepData={currentCase.steps.step6}
            onUpdate={(data) => updateCaseStep(6, data)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 7:
        return (
          <ClaimCompilationStep
            stepData={currentCase.steps.step7}
            onUpdate={(data) => updateCaseStep(7, data)}
            onPrev={prevStep}
            caseData={currentCase}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MainLayout
      sidebarCollapsed={appState.sidebarCollapsed}
      onToggleSidebar={() => setAppState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))}
      onNewCase={createNewCase}
      onViewCases={() => console.log('View cases')}
      onClearConversations={() => console.log('Clear conversations')}
      onLightMode={() => console.log('Light mode')}
      onMyAccount={() => console.log('My account')}
      onUpdatesFAQ={() => console.log('Updates & FAQ')}
      onLogout={() => console.log('Logout')}
    >
      <div className="p-6">
        {renderCurrentStep()}
      </div>
    </MainLayout>
  );
}

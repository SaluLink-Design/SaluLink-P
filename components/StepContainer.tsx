import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  onStepClick?: (step: number) => void;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps,
  onStepClick
}) => {
  const steps = [
    'Patient Input',
    'Condition Confirmation',
    'Treatment Protocol',
    'Evidence Upload',
    'Medication Recommendations',
    'Medication Selection',
    'Claim Compilation'
  ];

  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center space-x-4">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <div
              className={`step-indicator ${
                index + 1 === currentStep
                  ? 'active'
                  : index + 1 < currentStep
                  ? 'completed'
                  : 'inactive'
              } ${onStepClick ? 'cursor-pointer' : ''}`}
              onClick={() => onStepClick?.(index + 1)}
            >
              {index + 1 < currentStep ? '✓' : index + 1}
            </div>
            {index < steps.length - 1 && (
              <ChevronRight size={16} className="text-gray-400" />
            )}
          </React.Fragment>
        ))}
      </div>
      
      <div className="text-sm text-gray-500">
        Step {currentStep} of {totalSteps}
      </div>
    </div>
  );
};

interface StepContainerProps {
  title: string;
  description: string;
  children: React.ReactNode;
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
  onPrev?: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
  showNavigation?: boolean;
}

export const StepContainer: React.FC<StepContainerProps> = ({
  title,
  description,
  children,
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  nextDisabled = false,
  nextLabel = 'Next',
  showNavigation = true
}) => {
  return (
    <div className="max-w-4xl mx-auto">
      <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
      
      <div className="card">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{title}</h1>
          <p className="text-gray-600">{description}</p>
        </div>
        
        <div className="mb-8">
          {children}
        </div>
        
        {showNavigation && (
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <button
              onClick={onPrev}
              disabled={currentStep === 1}
              className={`btn-outline ${currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronLeft size={20} className="inline mr-2" />
              Previous
            </button>
            
            <button
              onClick={onNext}
              disabled={nextDisabled}
              className={`btn-primary ${nextDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {nextLabel}
              <ChevronRight size={20} className="inline ml-2" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

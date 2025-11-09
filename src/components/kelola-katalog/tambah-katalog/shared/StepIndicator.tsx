import React from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { WizardStep } from '@/types/tambah-katalog-wizard';

interface StepIndicatorProps {
  steps: WizardStep[];
  currentStep: number;
  onStepClick: (stepId: number) => void;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="w-full py-4">
      <div className="flex items-start justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            {/* Step Container */}
            <div className="flex flex-col items-center min-w-0 flex-1">
              {/* Step Circle */}
              <Button
                variant="ghost"
                size="sm"
                className={`w-12 h-12 rounded-full p-0 border-2 mb-3 transition-all duration-200 ${
                  currentStep === index 
                    ? 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700 hover:border-blue-700' 
                    : step.completed 
                      ? 'bg-green-600 border-green-600 text-white hover:bg-green-700 hover:border-green-700' 
                      : 'bg-white border-gray-300 text-gray-500 hover:border-gray-400 hover:text-gray-600'
                }`}
                onClick={() => onStepClick(index)}
                disabled={!step.completed && index > currentStep}
              >
                {step.completed && currentStep !== index ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </Button>
              
              {/* Step Label */}
              <div className="text-center max-w-24">
                <p className={`text-sm font-medium mb-1 ${
                  currentStep === index 
                    ? 'text-blue-600' 
                    : step.completed 
                      ? 'text-green-600'
                      : 'text-gray-600'
                }`}>
                  {step.title}
                </p>
                <p className="text-xs text-gray-500 leading-tight">
                  {step.description}
                </p>
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="flex items-center pt-6 flex-shrink-0 mx-2">
                <div 
                  className={`h-0.5 w-16 transition-colors duration-200 ${
                    currentStep > index || steps[index].completed
                      ? 'bg-green-500' 
                      : 'bg-gray-300'
                  }`} 
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-6 bg-gray-200 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300 ease-out"
          style={{ 
            width: `${((currentStep + 1) / steps.length) * 100}%` 
          }}
        />
      </div>
      
      {/* Progress Text */}
      <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
        <span>Step {currentStep + 1} of {steps.length}</span>
        <span>{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
      </div>
    </div>
  );
};

export default StepIndicator;
import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, totalSteps, stepLabels }) => {
  const steps = stepLabels || [
    'Donation Type',
    'Select Organization', 
    'Schedule Pickup',
    'Food Safety',
    'Add Photos',
    'Impact Preview',
    'Confirmation'
  ];

  const getStepIcon = (stepIndex) => {
    const icons = [
      'Package',      // Donation Type
      'Building2',    // Select Organization
      'Calendar',     // Schedule Pickup
      'Shield',       // Food Safety
      'Camera',       // Add Photos
      'TrendingUp',   // Impact Preview
      'CheckCircle'   // Confirmation
    ];
    return icons?.[stepIndex] || 'Circle';
  };

  const getStepStatus = (stepIndex) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'current';
    return 'upcoming';
  };

  const getStepStyles = (status) => {
    switch (status) {
      case 'completed':
        return {
          circle: 'bg-success text-success-foreground border-success',
          line: 'bg-success',
          label: 'text-success font-body-medium'
        };
      case 'current':
        return {
          circle: 'bg-primary text-primary-foreground border-primary shadow-warm',
          line: 'bg-border',
          label: 'text-primary font-body-medium'
        };
      case 'upcoming':
        return {
          circle: 'bg-muted text-muted-foreground border-border',
          line: 'bg-border',
          label: 'text-muted-foreground font-body'
        };
      default:
        return {
          circle: 'bg-muted text-muted-foreground border-border',
          line: 'bg-border',
          label: 'text-muted-foreground font-body'
        };
    }
  };

  return (
    <div className="w-full">
      {/* Mobile Progress Bar */}
      <div className="sm:hidden mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-body-medium text-foreground">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-sm font-body text-muted-foreground">
            {Math.round(((currentStep + 1) / totalSteps) * 100)}% Complete
          </span>
        </div>
        
        <div className="w-full bg-border rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
        
        <div className="mt-3 text-center">
          <h3 className="font-body-medium text-foreground">
            {steps?.[currentStep]}
          </h3>
        </div>
      </div>
      {/* Desktop Step Indicator */}
      <div className="hidden sm:block">
        <div className="flex items-center justify-between">
          {steps?.map((step, index) => {
            const status = getStepStatus(index);
            const styles = getStepStyles(status);
            const isLast = index === steps?.length - 1;

            return (
              <div key={index} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  {/* Step Circle */}
                  <div className={`
                    w-10 h-10 rounded-full border-2 flex items-center justify-center
                    transition-all duration-300 relative z-10
                    ${styles?.circle}
                  `}>
                    {status === 'completed' ? (
                      <Icon name="Check" size={20} strokeWidth={2.5} />
                    ) : (
                      <Icon name={getStepIcon(index)} size={20} strokeWidth={1.5} />
                    )}
                  </div>
                  
                  {/* Step Label */}
                  <div className="mt-2 text-center">
                    <span className={`text-xs ${styles?.label} transition-colors duration-300`}>
                      {step}
                    </span>
                  </div>
                </div>
                {/* Connecting Line */}
                {!isLast && (
                  <div className="flex-1 h-0.5 mx-4 relative">
                    <div className="absolute inset-0 bg-border rounded-full" />
                    <div 
                      className={`
                        absolute inset-0 rounded-full transition-all duration-500
                        ${index < currentStep ? 'bg-success' : 'bg-border'}
                      `}
                      style={{
                        width: index < currentStep ? '100%' : '0%'
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress Summary */}
        <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full" />
            <span className="text-muted-foreground font-body">
              {currentStep} completed
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span className="text-muted-foreground font-body">
              Current step
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-muted rounded-full" />
            <span className="text-muted-foreground font-body">
              {totalSteps - currentStep - 1} remaining
            </span>
          </div>
        </div>
      </div>
      {/* Motivational Progress Message */}
      {currentStep > 0 && currentStep < totalSteps - 1 && (
        <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Sparkles" size={16} className="text-accent" />
            <span className="text-sm font-body text-accent">
              {currentStep < 3 
                ? "Great progress! You're building something meaningful for your community."
                : currentStep < 5
                ? "Almost there! Your donation will make a real difference."
                : "Final steps! Your generosity is about to create positive impact."
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressIndicator;
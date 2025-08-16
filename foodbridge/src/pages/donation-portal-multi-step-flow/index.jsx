import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';

// Import all components
import ProgressIndicator from './components/ProgressIndicator';
import DonationTypeSelector from './components/DonationTypeSelector';
import NGOSelector from './components/NGOSelector';
import SchedulingCalendar from './components/SchedulingCalendar';
import FoodSafetyGuidelines from './components/FoodSafetyGuidelines';
import PhotoUpload from './components/PhotoUpload';
import ImpactCalculator from './components/ImpactCalculator';
import ConfirmationScreen from './components/ConfirmationScreen';

const DonationPortalMultiStepFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    donationType: '',
    quantities: {},
    selectedNGO: '',
    selectedDate: '',
    selectedTime: '',
    safetyAcknowledged: false,
    photos: []
  });

  const totalSteps = 7;
  const stepLabels = [
    'Donation Type',
    'Select Organization', 
    'Schedule Pickup',
    'Food Safety',
    'Add Photos',
    'Impact Preview',
    'Confirmation'
  ];

  // Auto-save to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('foodbridge-donation-draft');
    if (savedData && currentStep === 0) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (currentStep > 0 && currentStep < totalSteps - 1) {
      localStorage.setItem('foodbridge-donation-draft', JSON.stringify(formData));
    }
  }, [formData, currentStep]);

  // Validation functions
  const isStepValid = (step) => {
    switch (step) {
      case 0:
        return formData?.donationType && formData?.quantities?.[formData?.donationType];
      case 1:
        return formData?.selectedNGO;
      case 2:
        return formData?.selectedDate && formData?.selectedTime;
      case 3:
        return formData?.safetyAcknowledged;
      case 4:
        return true; // Photos are optional
      case 5:
        return true; // Impact preview is just display
      case 6:
        return true; // Confirmation screen
      default:
        return false;
    }
  };

  const canProceed = () => {
    return isStepValid(currentStep);
  };

  const handleNext = () => {
    if (canProceed() && currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    if (currentStep === totalSteps - 2) { // Impact preview step
      setCurrentStep(totalSteps - 1); // Go to confirmation
      localStorage.removeItem('foodbridge-donation-draft'); // Clear draft
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNewDonation = () => {
    setCurrentStep(0);
    setFormData({
      donationType: '',
      quantities: {},
      selectedNGO: '',
      selectedDate: '',
      selectedTime: '',
      safetyAcknowledged: false,
      photos: []
    });
    localStorage.removeItem('foodbridge-donation-draft');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = (platform) => {
    console.log(`Shared on ${platform}`);
    // Analytics tracking could go here
  };

  // Update form data handlers
  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <DonationTypeSelector
            selectedType={formData?.donationType}
            onTypeSelect={(type) => updateFormData({ donationType: type })}
            quantities={formData?.quantities}
            onQuantityChange={(type, quantity) => 
              updateFormData({ 
                quantities: { ...formData?.quantities, [type]: quantity }
              })
            }
          />
        );
      
      case 1:
        return (
          <NGOSelector
            selectedNGO={formData?.selectedNGO}
            onNGOSelect={(ngo) => updateFormData({ selectedNGO: ngo })}
            donationType={formData?.donationType}
          />
        );
      
      case 2:
        return (
          <SchedulingCalendar
            selectedDate={formData?.selectedDate}
            selectedTime={formData?.selectedTime}
            onDateSelect={(date) => updateFormData({ selectedDate: date })}
            onTimeSelect={(time) => updateFormData({ selectedTime: time })}
            selectedNGO={formData?.selectedNGO}
          />
        );
      
      case 3:
        return (
          <FoodSafetyGuidelines
            donationType={formData?.donationType}
            onAcknowledge={(acknowledged) => updateFormData({ safetyAcknowledged: acknowledged })}
            isAcknowledged={formData?.safetyAcknowledged}
          />
        );
      
      case 4:
        return (
          <PhotoUpload
            photos={formData?.photos}
            onPhotosChange={(photos) => updateFormData({ photos })}
            donationType={formData?.donationType}
          />
        );
      
      case 5:
        return (
          <ImpactCalculator
            donationType={formData?.donationType}
            quantity={formData?.quantities?.[formData?.donationType]}
            selectedNGO={formData?.selectedNGO}
          />
        );
      
      case 6:
        return (
          <ConfirmationScreen
            donationType={formData?.donationType}
            quantity={formData?.quantities?.[formData?.donationType]}
            selectedNGO={formData?.selectedNGO}
            selectedDate={formData?.selectedDate}
            selectedTime={formData?.selectedTime}
            photos={formData?.photos}
            onShare={handleShare}
            onNewDonation={handleNewDonation}
          />
        );
      
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    const titles = [
      'What are you donating?',
      'Who will receive your donation?',
      'When should we pick it up?',
      'Food safety guidelines',
      'Show us your donation',
      'Your community impact',
      'Donation confirmed!'
    ];
    return titles?.[currentStep] || '';
  };

  const getStepDescription = () => {
    const descriptions = [
      'Select the type of food you\'d like to donate and estimate the quantity.',
      'Choose from verified organizations in your area that can use your donation.',
      'Pick a convenient time for our volunteers to collect your donation.',
      'Review important food safety guidelines to ensure recipient safety.',
      'Add photos to help organizations verify and prepare for your donation.',
      'See the positive change your donation will create in your community.',
      'Thank you! Your donation will make a real difference.'
    ];
    return descriptions?.[currentStep] || '';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <div className="bg-gradient-mesh-subtle border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Link 
                  to="/homepage-community-impact-hub"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon name="ArrowLeft" size={16} />
                  <span className="text-sm font-body">Back to Home</span>
                </Link>
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-headline text-foreground mb-4">
                Donate Food to Your Community
              </h1>
              <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
                Transform your surplus food into community nourishment. Our simple process 
                connects your generosity with local organizations serving those in need.
              </p>
            </div>

            {/* Progress Indicator */}
            <ProgressIndicator 
              currentStep={currentStep}
              totalSteps={totalSteps}
              stepLabels={stepLabels}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Step Header */}
          {currentStep < totalSteps - 1 && (
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-headline text-foreground mb-4">
                {getStepTitle()}
              </h2>
              <p className="text-muted-foreground font-body max-w-2xl mx-auto">
                {getStepDescription()}
              </p>
            </div>
          )}

          {/* Step Content */}
          <div className="mb-12">
            {renderStepContent()}
          </div>

          {/* Navigation Buttons */}
          {currentStep < totalSteps - 1 && (
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-8 border-t border-border">
              <div className="flex items-center space-x-4">
                {currentStep > 0 && (
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    iconName="ArrowLeft"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Previous
                  </Button>
                )}
                
                {currentStep > 0 && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      localStorage.removeItem('foodbridge-donation-draft');
                      window.location.href = '/homepage-community-impact-hub';
                    }}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Save & Exit
                  </Button>
                )}
              </div>

              <div className="flex items-center space-x-4">
                {currentStep === totalSteps - 2 ? (
                  <Button
                    variant="default"
                    onClick={handleSubmit}
                    disabled={!canProceed()}
                    iconName="Check"
                    iconPosition="right"
                    iconSize={16}
                    className="bg-energetic-orange hover:bg-energetic-orange/90 shadow-celebration"
                  >
                    Complete Donation
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    iconName="ArrowRight"
                    iconPosition="right"
                    iconSize={16}
                  >
                    {currentStep === 0 ? 'Get Started' : 'Continue'}
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Help Section */}
          {currentStep < totalSteps - 1 && (
            <div className="mt-12 p-6 bg-surface rounded-lg border border-border">
              <div className="flex items-start space-x-4">
                <Icon name="HelpCircle" size={24} className="text-primary mt-1" />
                <div>
                  <h3 className="font-body-medium text-foreground mb-2">
                    Need Help?
                  </h3>
                  <p className="text-sm text-muted-foreground font-body mb-4">
                    Our team is here to support you through the donation process. 
                    Contact us if you have questions or need assistance.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Phone"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Call Support
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="MessageCircle"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Live Chat
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Mail"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Email Us
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        {currentStep < totalSteps - 1 && (
          <div className="bg-gradient-mesh-subtle border-t border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="text-center">
                <Icon name="Heart" size={32} className="text-primary mx-auto mb-4" />
                <h3 className="font-headline text-xl text-foreground mb-2">
                  Every Donation Matters
                </h3>
                <p className="text-muted-foreground font-body">
                  Your generosity creates ripples of positive change throughout our community.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DonationPortalMultiStepFlow;
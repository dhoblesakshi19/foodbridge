import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DonationTypeSelector = ({ selectedType, onTypeSelect, quantities, onQuantityChange }) => {
  const donationTypes = [
    {
      id: 'prepared-food',
      name: 'Prepared Food',
      description: 'Ready-to-eat meals from restaurants, events, or home cooking',
      icon: 'ChefHat',
      color: 'bg-energetic-orange/10 border-energetic-orange/20',
      iconColor: 'text-energetic-orange',
      examples: ['Restaurant surplus', 'Event catering', 'Home-cooked meals'],
      unit: 'servings'
    },
    {
      id: 'groceries',
      name: 'Fresh Groceries',
      description: 'Fresh produce, dairy, and packaged goods with good shelf life',
      icon: 'ShoppingCart',
      color: 'bg-sage-green/10 border-sage-green/20',
      iconColor: 'text-sage-green',
      examples: ['Fresh vegetables', 'Dairy products', 'Canned goods'],
      unit: 'items'
    },
    {
      id: 'catering-surplus',
      name: 'Catering Surplus',
      description: 'Large-scale food from corporate events, weddings, or conferences',
      icon: 'Users',
      color: 'bg-golden-yellow/10 border-golden-yellow/20',
      iconColor: 'text-golden-yellow',
      examples: ['Corporate events', 'Wedding surplus', 'Conference meals'],
      unit: 'portions'
    }
  ];

  const quantityOptions = [
    { value: '1-10', label: '1-10' },
    { value: '11-25', label: '11-25' },
    { value: '26-50', label: '26-50' },
    { value: '51-100', label: '51-100' },
    { value: '100+', label: '100+' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-headline text-foreground mb-2">
          What type of food are you donating?
        </h2>
        <p className="text-muted-foreground font-body">
          Select the category that best describes your donation
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {donationTypes?.map((type) => (
          <div
            key={type?.id}
            className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              selectedType === type?.id
                ? `${type?.color} border-current shadow-warm`
                : 'bg-card border-border hover:border-primary/30 hover:shadow-sm'
            }`}
            onClick={() => onTypeSelect(type?.id)}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className={`w-16 h-16 rounded-full ${type?.color} flex items-center justify-center`}>
                <Icon 
                  name={type?.icon} 
                  size={32} 
                  className={type?.iconColor}
                  strokeWidth={1.5}
                />
              </div>
              
              <div>
                <h3 className="font-headline text-lg text-foreground mb-1">
                  {type?.name}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {type?.description}
                </p>
              </div>

              <div className="text-xs text-muted-foreground">
                <p className="font-body-medium mb-1">Examples:</p>
                <ul className="space-y-1">
                  {type?.examples?.map((example, index) => (
                    <li key={index} className="flex items-center justify-center space-x-1">
                      <Icon name="Check" size={12} className="text-success" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {selectedType === type?.id && (
              <div className="absolute top-3 right-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={16} className="text-primary-foreground" strokeWidth={2.5} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {selectedType && (
        <div className="mt-8 p-6 bg-surface rounded-lg border border-border">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Calculator" size={20} className="text-primary" />
            <h3 className="font-headline text-lg text-foreground">
              Quantity Estimation
            </h3>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-body-medium text-foreground mb-2">
                Estimated {donationTypes?.find(t => t?.id === selectedType)?.unit || 'quantity'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {quantityOptions?.map((option) => (
                  <Button
                    key={option?.value}
                    variant={quantities?.[selectedType] === option?.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => onQuantityChange(selectedType, option?.value)}
                    className="text-xs"
                  >
                    {option?.label}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground font-body">Estimated Impact:</span>
                <span className="font-body-medium text-foreground">
                  {quantities?.[selectedType] ? `${quantities?.[selectedType]} people fed` : 'Select quantity'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground font-body">Food waste saved:</span>
                <span className="font-body-medium text-success">
                  {quantities?.[selectedType] ? '~15 lbs' : '-'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground font-body">CO₂ reduction:</span>
                <span className="font-body-medium text-success">
                  {quantities?.[selectedType] ? '~8.5 kg' : '-'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationTypeSelector;
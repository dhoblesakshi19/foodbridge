import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ImpactCalculator = ({ donationType, quantity, selectedNGO }) => {
  const [animatedValues, setAnimatedValues] = useState({
    meals: 0,
    people: 0,
    waste: 0,
    co2: 0,
    cost: 0
  });

  // Impact calculation logic
  const calculateImpact = () => {
    if (!quantity) return { meals: 0, people: 0, waste: 0, co2: 0, cost: 0 };

    let baseMultiplier = 1;
    
    // Extract numeric value from quantity range
    if (quantity?.includes('-')) {
      const range = quantity?.split('-')?.map(n => parseInt(n));
      baseMultiplier = (range?.[0] + range?.[1]) / 2;
    } else if (quantity?.includes('+')) {
      baseMultiplier = parseInt(quantity?.replace('+', '')) * 1.5;
    } else {
      baseMultiplier = parseInt(quantity) || 1;
    }

    // Different calculations based on donation type
    let impact = { meals: 0, people: 0, waste: 0, co2: 0, cost: 0 };

    switch (donationType) {
      case 'prepared-food':
        impact = {
          meals: Math.round(baseMultiplier * 1.0), // 1 serving = 1 meal
          people: Math.round(baseMultiplier * 0.8), // Accounting for portion sizes
          waste: Math.round(baseMultiplier * 1.2), // lbs of food waste prevented
          co2: Math.round(baseMultiplier * 0.7), // kg CO2 equivalent saved
          cost: Math.round(baseMultiplier * 12) // USD value of food
        };
        break;
      case 'groceries':
        impact = {
          meals: Math.round(baseMultiplier * 2.5), // Groceries can make multiple meals
          people: Math.round(baseMultiplier * 1.5), // More people can benefit
          waste: Math.round(baseMultiplier * 2.0), // More waste prevented per item
          co2: Math.round(baseMultiplier * 1.2), // Higher CO2 savings
          cost: Math.round(baseMultiplier * 15) // Higher value per item
        };
        break;
      case 'catering-surplus':
        impact = {
          meals: Math.round(baseMultiplier * 1.2), // Larger portions
          people: Math.round(baseMultiplier * 1.0), // Direct serving
          waste: Math.round(baseMultiplier * 1.8), // Significant waste prevention
          co2: Math.round(baseMultiplier * 1.0), // Good CO2 savings
          cost: Math.round(baseMultiplier * 18) // High-value catering food
        };
        break;
      default:
        impact = {
          meals: baseMultiplier,
          people: Math.round(baseMultiplier * 0.8),
          waste: Math.round(baseMultiplier * 1.2),
          co2: Math.round(baseMultiplier * 0.7),
          cost: Math.round(baseMultiplier * 12)
        };
    }

    return impact;
  };

  const targetValues = calculateImpact();

  // Animate numbers when values change
  useEffect(() => {
    const duration = 1500; // 1.5 seconds
    const steps = 60; // 60 steps for smooth animation
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setAnimatedValues({
        meals: Math.round(targetValues?.meals * easeOutQuart),
        people: Math.round(targetValues?.people * easeOutQuart),
        waste: Math.round(targetValues?.waste * easeOutQuart),
        co2: Math.round(targetValues?.co2 * easeOutQuart),
        cost: Math.round(targetValues?.cost * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setAnimatedValues(targetValues);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [targetValues?.meals, targetValues?.people, targetValues?.waste, targetValues?.co2, targetValues?.cost]);

  const impactMetrics = [
    {
      id: 'meals',
      label: 'Meals Provided',
      value: animatedValues?.meals,
      icon: 'Utensils',
      color: 'text-energetic-orange',
      bgColor: 'bg-energetic-orange/10',
      borderColor: 'border-energetic-orange/20',
      description: 'Nutritious meals for community members'
    },
    {
      id: 'people',
      label: 'People Fed',
      value: animatedValues?.people,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      description: 'Individuals who will benefit from your donation'
    },
    {
      id: 'waste',
      label: 'Food Waste Prevented',
      value: `${animatedValues?.waste} lbs`,
      icon: 'Leaf',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20',
      description: 'Pounds of food diverted from landfills'
    },
    {
      id: 'co2',
      label: 'CO₂ Reduction',
      value: `${animatedValues?.co2} kg`,
      icon: 'Wind',
      color: 'text-sage-green',
      bgColor: 'bg-sage-green/10',
      borderColor: 'border-sage-green/20',
      description: 'Carbon footprint reduction equivalent'
    }
  ];

  const communityImpact = [
    {
      icon: 'Heart',
      label: 'Community Support',
      description: 'Strengthening local food security networks'
    },
    {
      icon: 'Recycle',
      label: 'Sustainability',
      description: 'Promoting circular economy principles'
    },
    {
      icon: 'Users',
      label: 'Social Connection',
      description: 'Building bridges between community members'
    },
    {
      icon: 'TrendingUp',
      label: 'Economic Value',
      description: `$${animatedValues?.cost} worth of food redirected to those in need`
    }
  ];

  if (!quantity) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <Icon name="Calculator" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-headline text-lg text-foreground mb-2">
            Impact Calculator
          </h3>
          <p className="text-muted-foreground font-body">
            Select a donation type and quantity to see your potential community impact
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="TrendingUp" size={32} className="text-success" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-headline text-foreground mb-2">
          Your Donation Impact
        </h2>
        <p className="text-muted-foreground font-body">
          See the positive change your {quantity} {donationType?.replace('-', ' ')} donation will create
        </p>
      </div>
      {/* Main Impact Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {impactMetrics?.map((metric) => (
          <div
            key={metric?.id}
            className={`p-6 rounded-lg border ${metric?.borderColor} ${metric?.bgColor} text-center transition-all duration-300 hover:shadow-warm`}
          >
            <div className={`w-12 h-12 ${metric?.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <Icon name={metric?.icon} size={24} className={metric?.color} strokeWidth={1.5} />
            </div>
            <div className="space-y-2">
              <div className={`text-2xl font-headline ${metric?.color} font-bold animate-count-up`}>
                {metric?.value}
              </div>
              <div className="text-sm font-body-medium text-foreground">
                {metric?.label}
              </div>
              <div className="text-xs text-muted-foreground font-body leading-relaxed">
                {metric?.description}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Community Impact Section */}
      <div className="p-6 bg-surface rounded-lg border border-border">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Heart" size={24} className="text-primary" />
          <h3 className="font-headline text-xl text-foreground">
            Broader Community Impact
          </h3>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-4">
          {communityImpact?.map((impact, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-card rounded-lg border border-border">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name={impact?.icon} size={20} className="text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-body-medium text-foreground mb-1">
                  {impact?.label}
                </h4>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {impact?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Environmental Impact Breakdown */}
      <div className="p-6 bg-success/5 rounded-lg border border-success/20">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Leaf" size={24} className="text-success" />
          <h3 className="font-headline text-xl text-foreground">
            Environmental Benefits
          </h3>
        </div>
        
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-headline text-success mb-1">
              {animatedValues?.waste} lbs
            </div>
            <div className="text-sm text-muted-foreground font-body">
              Food waste diverted from landfills
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg font-headline text-success mb-1">
              {animatedValues?.co2} kg
            </div>
            <div className="text-sm text-muted-foreground font-body">
              CO₂ emissions prevented
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg font-headline text-success mb-1">
              ~{Math.round(animatedValues?.waste * 0.3)} gal
            </div>
            <div className="text-sm text-muted-foreground font-body">
              Water resources conserved
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-success/10 rounded-lg">
          <p className="text-sm text-success font-body text-center">
            Your donation prevents the equivalent environmental impact of driving {Math.round(animatedValues?.co2 * 2.2)} miles in a typical car.
          </p>
        </div>
      </div>
      {/* NGO Specific Impact */}
      {selectedNGO && (
        <div className="p-6 bg-accent/5 rounded-lg border border-accent/20">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Building2" size={24} className="text-accent" />
            <h3 className="font-headline text-xl text-foreground">
              Organization Impact
            </h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-body">This donation will help:</span>
              <span className="font-body-medium text-foreground">
                {selectedNGO === 'ngo-1' ? 'City Harvest Food Bank' : 
                 selectedNGO === 'ngo-2'? 'Community Kitchen Network' : 'Fresh Start Family Center'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-body">Serve families for:</span>
              <span className="font-body-medium text-accent">
                {Math.round(animatedValues?.meals / 3)} days
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-body">Program support value:</span>
              <span className="font-body-medium text-accent">
                ${animatedValues?.cost}
              </span>
            </div>
          </div>
        </div>
      )}
      {/* Call to Action */}
      <div className="text-center p-6 bg-gradient-mesh-subtle rounded-lg border border-primary/20">
        <Icon name="Sparkles" size={32} className="text-primary mx-auto mb-4" />
        <h3 className="font-headline text-xl text-foreground mb-2">
          Ready to Make This Impact?
        </h3>
        <p className="text-muted-foreground font-body">
          Your donation will create lasting positive change in your community. 
          Every meal matters, and every act of giving creates ripples of hope.
        </p>
      </div>
    </div>
  );
};

export default ImpactCalculator;
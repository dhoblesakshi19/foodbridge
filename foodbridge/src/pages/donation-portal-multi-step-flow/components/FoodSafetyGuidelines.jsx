import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const FoodSafetyGuidelines = ({ donationType, onAcknowledge, isAcknowledged }) => {
  const [expandedSection, setExpandedSection] = useState(null);

  const guidelinesByType = {
    'prepared-food': {
      title: 'Prepared Food Safety Guidelines',
      icon: 'ChefHat',
      color: 'text-energetic-orange',
      bgColor: 'bg-energetic-orange/10',
      borderColor: 'border-energetic-orange/20',
      guidelines: [
        {
          id: 'temperature',
          title: 'Temperature Control',
          icon: 'Thermometer',
          critical: true,
          items: [
            'Hot foods must be kept at 140°F (60°C) or above',
            'Cold foods must be kept at 40°F (4°C) or below',
            'Food should not be in the "danger zone" (40-140°F) for more than 2 hours',
            'Use insulated containers or ice packs for transport'
          ]
        },
        {
          id: 'timing',
          title: 'Timing Requirements',
          icon: 'Clock',
          critical: true,
          items: [
            'Food should be donated within 2 hours of preparation',
            'Clearly label preparation time on containers',
            'Coordinate pickup within the safe time window',
            'Avoid foods that have been sitting out for extended periods'
          ]
        },
        {
          id: 'packaging',
          title: 'Packaging & Labeling',
          icon: 'Package',
          critical: false,
          items: [
            'Use clean, food-grade containers',
            'Label with contents and preparation time',
            'Include allergen information (nuts, dairy, gluten, etc.)',
            'Seal containers properly to prevent contamination'
          ]
        },
        {
          id: 'hygiene',
          title: 'Hygiene Standards',
          icon: 'Droplets',
          critical: true,
          items: [
            'Wash hands thoroughly before handling food',
            'Use clean utensils and serving equipment',
            'Avoid cross-contamination between raw and cooked foods',
            'Ensure preparation area is clean and sanitized'
          ]
        }
      ]
    },
    'groceries': {
      title: 'Fresh Groceries Safety Guidelines',
      icon: 'ShoppingCart',
      color: 'text-sage-green',
      bgColor: 'bg-sage-green/10',
      borderColor: 'border-sage-green/20',
      guidelines: [
        {
          id: 'freshness',
          title: 'Freshness Standards',
          icon: 'Leaf',
          critical: true,
          items: [
            'Check expiration dates - donate items with at least 3 days remaining',
            'Inspect produce for signs of spoilage or damage',
            'Ensure dairy products have been properly refrigerated',
            'Avoid items that smell off or show visible mold'
          ]
        },
        {
          id: 'storage',
          title: 'Storage Requirements',
          icon: 'Archive',
          critical: true,
          items: [
            'Keep refrigerated items cold during transport',
            'Store frozen items with dry ice or in freezer bags',
            'Separate raw meat from other items',
            'Use insulated bags for temperature-sensitive items'
          ]
        },
        {
          id: 'packaging-groceries',
          title: 'Packaging Guidelines',
          icon: 'Package',
          critical: false,
          items: [
            'Keep original packaging when possible',
            'Group similar items together (produce, dairy, pantry)',
            'Label any opened packages with date opened',
            'Use clean bags or containers for loose items'
          ]
        },
        {
          id: 'handling',
          title: 'Safe Handling',
          icon: 'Hand',
          critical: false,
          items: [
            'Wash hands before handling food items',
            'Handle produce gently to avoid bruising',
            'Keep cleaning products separate from food',
            'Transport items in clean vehicles/containers'
          ]
        }
      ]
    },
    'catering-surplus': {
      title: 'Catering Surplus Safety Guidelines',
      icon: 'Users',
      color: 'text-golden-yellow',
      bgColor: 'bg-golden-yellow/10',
      borderColor: 'border-golden-yellow/20',
      guidelines: [
        {
          id: 'volume-handling',
          title: 'Large Volume Handling',
          icon: 'Truck',
          critical: true,
          items: [
            'Maintain temperature control for large quantities',
            'Use commercial-grade insulated containers',
            'Coordinate quick pickup to minimize exposure time',
            'Have adequate refrigeration space at pickup location'
          ]
        },
        {
          id: 'buffet-safety',
          title: 'Buffet & Display Food',
          icon: 'Utensils',
          critical: true,
          items: [
            'Food from buffets should be donated within 1 hour of service end',
            'Items under heat lamps are acceptable if temperature maintained',
            'Avoid foods that guests may have contaminated',
            'Use serving utensils, not guest utensils'
          ]
        },
        {
          id: 'documentation',
          title: 'Documentation',
          icon: 'FileText',
          critical: false,
          items: [
            'Provide menu or ingredient list when possible',
            'Note preparation and service times',
            'Include allergen information for all dishes',
            'Document storage conditions during event'
          ]
        },
        {
          id: 'coordination',
          title: 'Pickup Coordination',
          icon: 'Users',
          critical: false,
          items: [
            'Arrange pickup before event ends when possible',
            'Have designated contact person available',
            'Ensure adequate loading/unloading space',
            'Coordinate with venue staff for smooth pickup'
          ]
        }
      ]
    }
  };

  const currentGuidelines = guidelinesByType?.[donationType] || guidelinesByType?.['prepared-food'];

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className={`w-16 h-16 ${currentGuidelines?.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
          <Icon 
            name={currentGuidelines?.icon} 
            size={32} 
            className={currentGuidelines?.color}
            strokeWidth={1.5}
          />
        </div>
        <h2 className="text-2xl font-headline text-foreground mb-2">
          {currentGuidelines?.title}
        </h2>
        <p className="text-muted-foreground font-body">
          Please review these important safety guidelines before proceeding with your donation
        </p>
      </div>
      {/* Critical Guidelines Alert */}
      <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
          <div>
            <h3 className="font-body-medium text-warning mb-1">Critical Safety Requirements</h3>
            <p className="text-sm text-warning/80 font-body">
              Items marked as "Critical" are essential for food safety and must be followed to ensure the health and safety of recipients.
            </p>
          </div>
        </div>
      </div>
      {/* Guidelines Sections */}
      <div className="space-y-4">
        {currentGuidelines?.guidelines?.map((section) => (
          <div
            key={section?.id}
            className={`border rounded-lg transition-all duration-200 ${
              section?.critical 
                ? 'border-warning/30 bg-warning/5' :'border-border bg-card'
            }`}
          >
            <button
              onClick={() => toggleSection(section?.id)}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-surface/50 transition-colors rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  name={section?.icon} 
                  size={20} 
                  className={section?.critical ? 'text-warning' : 'text-primary'}
                />
                <div>
                  <h3 className="font-body-medium text-foreground flex items-center space-x-2">
                    <span>{section?.title}</span>
                    {section?.critical && (
                      <span className="px-2 py-0.5 bg-warning/20 text-warning text-xs rounded-full font-body">
                        Critical
                      </span>
                    )}
                  </h3>
                </div>
              </div>
              <Icon 
                name={expandedSection === section?.id ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground"
              />
            </button>

            {expandedSection === section?.id && (
              <div className="px-4 pb-4">
                <div className="pl-8 space-y-2">
                  {section?.items?.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon 
                        name="Check" 
                        size={16} 
                        className={section?.critical ? 'text-warning mt-0.5' : 'text-success mt-0.5'}
                      />
                      <span className="text-sm text-foreground font-body leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Legal Protection Information */}
      <div className="p-6 bg-surface rounded-lg border border-border">
        <div className="flex items-start space-x-3 mb-4">
          <Icon name="Shield" size={24} className="text-primary mt-1" />
          <div>
            <h3 className="font-headline text-lg text-foreground mb-2">
              Good Samaritan Food Donation Act Protection
            </h3>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              When you follow these guidelines, you're protected under federal law from liability 
              related to food donations made in good faith. This act encourages food donation by 
              providing legal protection to donors who follow proper food safety practices.
            </p>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm font-body text-foreground">Legal liability protection</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm font-body text-foreground">Good faith donation coverage</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm font-body text-foreground">Federal law compliance</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm font-body text-foreground">Community impact support</span>
          </div>
        </div>
      </div>
      {/* Acknowledgment */}
      <div className="p-6 bg-card rounded-lg border-2 border-primary/20">
        <div className="flex items-start space-x-4">
          <button
            onClick={() => onAcknowledge(!isAcknowledged)}
            className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 ${
              isAcknowledged
                ? 'bg-primary border-primary' :'border-border hover:border-primary/50'
            }`}
          >
            {isAcknowledged && (
              <Icon name="Check" size={16} className="text-primary-foreground" strokeWidth={2.5} />
            )}
          </button>
          <div className="flex-1">
            <p className="text-sm font-body-medium text-foreground mb-2">
              Safety Guidelines Acknowledgment
            </p>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              I have read and understand the food safety guidelines above. I confirm that my donation 
              will meet these safety standards and that I will follow proper food handling practices 
              to ensure the safety of recipients.
            </p>
          </div>
        </div>
      </div>
      {/* Quick Reference Card */}
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <div className="flex items-center space-x-3 mb-3">
          <Icon name="BookOpen" size={20} className="text-accent" />
          <h3 className="font-body-medium text-accent">Quick Reference</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div>
            <span className="font-body-medium text-foreground">Temperature:</span>
            <span className="text-muted-foreground font-body ml-2">Hot &gt;140°F, Cold &lt;40°F</span>
          </div>
          <div>
            <span className="font-body-medium text-foreground">Time Limit:</span>
            <span className="text-muted-foreground font-body ml-2">2 hours max in danger zone</span>
          </div>
          <div>
            <span className="font-body-medium text-foreground">Labeling:</span>
            <span className="text-muted-foreground font-body ml-2">Contents, time, allergens</span>
          </div>
          <div>
            <span className="font-body-medium text-foreground">Hygiene:</span>
            <span className="text-muted-foreground font-body ml-2">Clean hands, utensils, containers</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodSafetyGuidelines;
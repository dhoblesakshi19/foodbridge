import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const OrganizationCard = ({ organization, onDonate, onCompare, isComparing }) => {
  const {
    id,
    name,
    image,
    mission,
    location,
    verificationLevel,
    currentNeeds,
    recentImpact,
    specializations,
    urgentNeed,
    transparencyScore,
    pickupCapable,
    responseTime,
    lastActive
  } = organization;

  const getVerificationBadge = (level) => {
    const badges = {
      'gold': { color: 'bg-golden-yellow', icon: 'Shield', text: 'Gold Verified' },
      'silver': { color: 'bg-gray-400', icon: 'ShieldCheck', text: 'Silver Verified' },
      'bronze': { color: 'bg-amber-600', icon: 'ShieldAlert', text: 'Bronze Verified' }
    };
    return badges?.[level] || badges?.bronze;
  };

  const badge = getVerificationBadge(verificationLevel);

  const getUrgencyColor = (level) => {
    switch(level) {
      case 'critical': return 'text-error bg-error/10 border-error/20';
      case 'high': return 'text-warning bg-warning/10 border-warning/20';
      case 'medium': return 'text-primary bg-primary/10 border-primary/20';
      default: return 'text-success bg-success/10 border-success/20';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-warm-lg transition-all duration-300 group relative">
      {/* Compare Checkbox */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={() => onCompare(id)}
          className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
            isComparing 
              ? 'bg-primary border-primary text-white' :'border-border hover:border-primary bg-white'
          }`}
        >
          {isComparing && <Icon name="Check" size={14} strokeWidth={3} />}
        </button>
      </div>
      {/* Organization Header */}
      <div className="flex items-start space-x-4 mb-4">
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface">
            <Image 
              src={image} 
              alt={`${name} logo`}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Verification Badge */}
          <div className={`absolute -bottom-1 -right-1 ${badge?.color} rounded-full p-1.5 border-2 border-white shadow-sm`}>
            <Icon name={badge?.icon} size={12} color="white" strokeWidth={2.5} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-headline text-lg text-card-foreground font-semibold leading-tight group-hover:text-primary transition-colors">
              {name}
            </h3>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={14} strokeWidth={2} />
              <span>{location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} strokeWidth={2} />
              <span>{responseTime}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {mission}
          </p>
        </div>
      </div>
      {/* Verification & Trust Indicators */}
      <div className="flex items-center justify-between mb-4 p-3 bg-surface rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <Icon name="Award" size={16} color="var(--color-primary)" strokeWidth={2} />
            <span className="text-sm font-body-medium text-primary">{badge?.text}</span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center space-x-1">
            <Icon name="TrendingUp" size={16} color="var(--color-success)" strokeWidth={2} />
            <span className="text-sm font-body-medium text-success">{transparencyScore}% Transparent</span>
          </div>
        </div>
        
        {pickupCapable && (
          <div className="flex items-center space-x-1 text-secondary">
            <Icon name="Truck" size={16} strokeWidth={2} />
            <span className="text-sm font-body-medium">Pickup Available</span>
          </div>
        )}
      </div>
      {/* Current Needs & Urgency */}
      {urgentNeed && (
        <div className={`mb-4 p-3 rounded-lg border ${getUrgencyColor(urgentNeed?.level)}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} strokeWidth={2} />
              <span className="font-body-semibold text-sm">Urgent Need</span>
            </div>
            <span className="text-xs font-body-medium">{urgentNeed?.timeLeft}</span>
          </div>
          <p className="text-sm leading-relaxed">{urgentNeed?.description}</p>
          <div className="mt-2 bg-white/50 rounded-full h-2">
            <div 
              className="h-full rounded-full bg-current opacity-60"
              style={{ width: `${urgentNeed?.fulfillment}%` }}
            ></div>
          </div>
        </div>
      )}
      {/* Specializations */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {specializations?.map((spec, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs font-body-medium"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
      {/* Recent Impact */}
      <div className="mb-6 p-3 bg-gradient-mesh-subtle rounded-lg">
        <h4 className="font-body-semibold text-sm text-card-foreground mb-2">Recent Impact</h4>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="font-headline text-lg text-primary font-bold">{recentImpact?.mealsServed}</div>
            <div className="text-xs text-muted-foreground">Meals Served</div>
          </div>
          <div className="text-center">
            <div className="font-headline text-lg text-secondary font-bold">{recentImpact?.familiesHelped}</div>
            <div className="text-xs text-muted-foreground">Families Helped</div>
          </div>
          <div className="text-center">
            <div className="font-headline text-lg text-accent-foreground font-bold">{recentImpact?.wasteReduced}</div>
            <div className="text-xs text-muted-foreground">Waste Reduced</div>
          </div>
        </div>
      </div>
      {/* Current Needs List */}
      <div className="mb-6">
        <h4 className="font-body-semibold text-sm text-card-foreground mb-3">Current Needs</h4>
        <div className="space-y-2">
          {currentNeeds?.slice(0, 3)?.map((need, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{need?.type}</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-surface rounded-full h-1.5">
                  <div 
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${need?.fulfillment}%` }}
                  ></div>
                </div>
                <span className="text-xs text-muted-foreground w-8">{need?.fulfillment}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-3">
        <Button
          variant="default"
          size="sm"
          iconName="Heart"
          iconPosition="left"
          iconSize={16}
          onClick={() => onDonate(organization)}
          className="flex-1 bg-primary hover:bg-primary/90 text-white shadow-warm"
        >
          Donate Now
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Eye"
          iconPosition="left"
          iconSize={16}
          className="border-primary/20 text-primary hover:bg-primary/5"
        >
          View Profile
        </Button>
      </div>
      {/* Last Active Indicator */}
      <div className="mt-3 pt-3 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last active: {lastActive}</span>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
            <span>Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationCard;
import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadge = ({ title, description, icon, earned = false, progress, target, category = "donation" }) => {
  const categoryColors = {
    donation: "from-primary to-accent",
    volunteer: "from-secondary to-success",
    community: "from-energetic-orange to-warning",
    milestone: "from-deep-forest to-secondary"
  };

  const progressPercentage = progress && target ? Math.min((progress / target) * 100, 100) : 0;

  return (
    <div className={`relative bg-card border rounded-lg p-4 transition-smooth hover:shadow-warm ${
      earned ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5' : 'border-border'
    }`}>
      {/* Badge Icon */}
      <div className="flex items-center justify-center mb-3">
        <div className={`relative w-16 h-16 rounded-full flex items-center justify-center ${
          earned 
            ? `bg-gradient-to-br ${categoryColors?.[category]} shadow-warm` 
            : 'bg-muted border-2 border-dashed border-border'
        }`}>
          <Icon 
            name={icon} 
            size={28} 
            className={earned ? 'text-white' : 'text-muted-foreground'} 
            strokeWidth={2} 
          />
          {earned && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
              <Icon name="Check" size={14} className="text-white" strokeWidth={3} />
            </div>
          )}
        </div>
      </div>
      {/* Badge Content */}
      <div className="text-center space-y-2">
        <h4 className={`font-headline text-sm font-semibold ${
          earned ? 'text-foreground' : 'text-muted-foreground'
        }`}>
          {title}
        </h4>
        <p className="font-body text-xs text-muted-foreground line-clamp-2">
          {description}
        </p>

        {/* Progress Bar for Unearned Badges */}
        {!earned && progress !== undefined && target && (
          <div className="space-y-1">
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 bg-gradient-to-r ${categoryColors?.[category]} rounded-full transition-all duration-500`}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="font-body text-xs text-muted-foreground">
              {progress} / {target}
            </p>
          </div>
        )}

        {/* Earned Date */}
        {earned && (
          <div className="flex items-center justify-center space-x-1 text-xs text-success">
            <Icon name="Calendar" size={12} strokeWidth={2} />
            <span className="font-body-medium">Earned Dec 2024</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AchievementBadge;
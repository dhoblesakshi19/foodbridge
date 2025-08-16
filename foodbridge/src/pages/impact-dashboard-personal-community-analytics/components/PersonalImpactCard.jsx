import React from 'react';
import Icon from '../../../components/AppIcon';

const PersonalImpactCard = ({ title, value, unit, icon, trend, color = "primary", description }) => {
  const colorClasses = {
    primary: "bg-primary/10 text-primary border-primary/20",
    success: "bg-success/10 text-success border-success/20",
    warning: "bg-warning/10 text-warning border-warning/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    secondary: "bg-secondary/10 text-secondary border-secondary/20"
  };

  const iconColorClasses = {
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
    accent: "text-accent",
    secondary: "text-secondary"
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-warm transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses?.[color]}`}>
          <Icon name={icon} size={24} className={iconColorClasses?.[color]} strokeWidth={2} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-body-medium ${
            trend?.type === 'up' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
          }`}>
            <Icon 
              name={trend?.type === 'up' ? 'TrendingUp' : 'TrendingDown'} 
              size={12} 
              strokeWidth={2} 
            />
            <span>{trend?.value}%</span>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="font-body text-sm text-muted-foreground">{title}</h3>
        <div className="flex items-baseline space-x-2">
          <span className="font-headline text-3xl text-foreground font-bold">{value}</span>
          <span className="font-body text-sm text-muted-foreground">{unit}</span>
        </div>
        {description && (
          <p className="font-body text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
};

export default PersonalImpactCard;
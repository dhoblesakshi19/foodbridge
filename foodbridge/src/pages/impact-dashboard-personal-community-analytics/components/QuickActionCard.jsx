import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionCard = ({ title, description, icon, actionText, onAction, variant = "primary", disabled = false }) => {
  const variantStyles = {
    primary: {
      bg: "bg-gradient-to-br from-primary/10 to-accent/10",
      border: "border-primary/20",
      iconBg: "bg-primary",
      iconColor: "text-white"
    },
    secondary: {
      bg: "bg-gradient-to-br from-secondary/10 to-success/10",
      border: "border-secondary/20",
      iconBg: "bg-secondary",
      iconColor: "text-white"
    },
    accent: {
      bg: "bg-gradient-to-br from-accent/10 to-warning/10",
      border: "border-accent/20",
      iconBg: "bg-accent",
      iconColor: "text-foreground"
    },
    energetic: {
      bg: "bg-gradient-to-br from-energetic-orange/10 to-error/10",
      border: "border-energetic-orange/20",
      iconBg: "bg-energetic-orange",
      iconColor: "text-white"
    }
  };

  const style = variantStyles?.[variant];

  return (
    <div className={`${style?.bg} ${style?.border} border rounded-lg p-6 transition-smooth hover:shadow-warm ${
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    }`}>
      {/* Icon */}
      <div className="flex items-center justify-center mb-4">
        <div className={`w-12 h-12 ${style?.iconBg} rounded-lg flex items-center justify-center shadow-sm`}>
          <Icon name={icon} size={24} className={style?.iconColor} strokeWidth={2} />
        </div>
      </div>
      {/* Content */}
      <div className="text-center space-y-3">
        <h3 className="font-headline text-lg text-foreground font-semibold">
          {title}
        </h3>
        <p className="font-body text-sm text-muted-foreground">
          {description}
        </p>

        {/* Action Button */}
        <Button
          variant={variant === 'primary' ? 'default' : 'outline'}
          size="sm"
          onClick={onAction}
          disabled={disabled}
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={16}
          fullWidth
          className={variant === 'primary' ? 'bg-primary hover:bg-primary/90' : ''}
        >
          {actionText}
        </Button>
      </div>
    </div>
  );
};

export default QuickActionCard;
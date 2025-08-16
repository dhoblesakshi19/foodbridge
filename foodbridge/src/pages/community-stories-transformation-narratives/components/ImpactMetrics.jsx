import React from 'react';
import Icon from '../../../components/AppIcon';

const ImpactMetrics = ({ metrics }) => {
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000)?.toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000)?.toFixed(1) + 'K';
    }
    return num?.toLocaleString();
  };

  return (
    <div className="bg-gradient-mesh-subtle rounded-xl p-8 mb-8">
      <div className="text-center mb-8">
        <h2 className="font-headline text-3xl text-foreground mb-3">
          Stories of Impact
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Every number represents a life touched, a community strengthened, and hope restored through collective action.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metrics?.map((metric, index) => (
          <div key={index} className="text-center group">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-warm flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Icon 
                name={metric?.icon} 
                size={32} 
                className="text-primary"
              />
            </div>
            <div className="text-3xl font-headline-bold text-foreground mb-2 animate-count-up">
              {formatNumber(metric?.value)}
            </div>
            <div className="text-sm font-body-medium text-muted-foreground">
              {metric?.label}
            </div>
            {metric?.growth && (
              <div className="flex items-center justify-center space-x-1 mt-2">
                <Icon 
                  name="TrendingUp" 
                  size={14} 
                  className="text-success"
                />
                <span className="text-xs text-success font-body-medium">
                  +{metric?.growth}% this month
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImpactMetrics;
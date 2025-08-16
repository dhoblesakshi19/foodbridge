import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const LocalImpactMetrics = ({ cityData }) => {
  const [animatedValues, setAnimatedValues] = useState({});

  useEffect(() => {
    const animateCounters = () => {
      cityData?.impactMetrics?.forEach((metric, index) => {
        let start = 0;
        const end = parseInt(metric?.value?.replace(/,/g, ''));
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(timer);
          }
          
          setAnimatedValues(prev => ({
            ...prev,
            [index]: start >= 1000 
              ? `${(start / 1000)?.toFixed(1)}k` 
              : Math.floor(start)?.toLocaleString()
          }));
        }, 16);
      });
    };

    const timer = setTimeout(animateCounters, 500);
    return () => clearTimeout(timer);
  }, [cityData?.impactMetrics]);

  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            {cityData?.name} Impact Dashboard
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Real-time metrics showing how our community is transforming lives through food redistribution
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {cityData?.impactMetrics?.map((metric, index) => (
            <div key={index} className="bg-card rounded-xl p-6 shadow-warm text-center group hover:shadow-warm-lg transition-smooth">
              <div className={`w-16 h-16 ${metric?.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth`}>
                <Icon name={metric?.icon} size={28} color="white" strokeWidth={2.5} />
              </div>
              <div className="text-3xl font-headline font-bold text-foreground mb-2 animate-count-up">
                {animatedValues?.[index] || '0'}
              </div>
              <div className="text-muted-foreground font-body text-sm mb-1">
                {metric?.label}
              </div>
              <div className={`text-xs font-body-medium ${metric?.trend === 'up' ? 'text-success' : 'text-warning'} flex items-center justify-center space-x-1`}>
                <Icon 
                  name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                  size={12} 
                  strokeWidth={2} 
                />
                <span>{metric?.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Comparison */}
        <div className="bg-card rounded-xl p-8 shadow-warm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline text-xl font-bold text-foreground">
              Monthly Impact Comparison
            </h3>
            <div className="flex items-center space-x-2 text-success">
              <Icon name="TrendingUp" size={20} strokeWidth={2} />
              <span className="font-body-medium text-sm">
                +{cityData?.monthlyGrowth}% from last month
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cityData?.monthlyComparison?.map((month, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-headline font-bold text-foreground mb-1">
                  {month?.meals}
                </div>
                <div className="text-muted-foreground font-body text-sm mb-2">
                  {month?.month}
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary rounded-full h-2 transition-all duration-1000"
                    style={{ width: `${month?.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalImpactMetrics;
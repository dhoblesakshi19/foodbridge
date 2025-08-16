import React, { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImpactProjection = () => {
  const [timeframe, setTimeframe] = useState('6months');
  const [metric, setMetric] = useState('meals');

  const projectionData = {
    '3months': [
      { name: 'Jan', current: 45, projected: 52 },
      { name: 'Feb', current: 52, projected: 61 },
      { name: 'Mar', current: 48, projected: 58 },
      { name: 'Apr', current: null, projected: 65 },
      { name: 'May', current: null, projected: 72 },
      { name: 'Jun', current: null, projected: 68 }
    ],
    '6months': [
      { name: 'Jan', current: 45, projected: 52 },
      { name: 'Feb', current: 52, projected: 61 },
      { name: 'Mar', current: 48, projected: 58 },
      { name: 'Apr', current: null, projected: 65 },
      { name: 'May', current: null, projected: 72 },
      { name: 'Jun', current: null, projected: 68 },
      { name: 'Jul', current: null, projected: 75 },
      { name: 'Aug', current: null, projected: 82 },
      { name: 'Sep', current: null, projected: 78 }
    ],
    '1year': [
      { name: 'Q1', current: 145, projected: 171 },
      { name: 'Q2', current: null, projected: 205 },
      { name: 'Q3', current: null, projected: 235 },
      { name: 'Q4', current: null, projected: 268 }
    ]
  };

  const metrics = [
    { key: 'meals', label: 'Meals Provided', icon: 'Utensils' },
    { key: 'families', label: 'Families Served', icon: 'Users' },
    { key: 'waste', label: 'Waste Reduced (lbs)', icon: 'Recycle' },
    { key: 'co2', label: 'CO₂ Saved (kg)', icon: 'Leaf' }
  ];

  const timeframes = [
    { key: '3months', label: '3 Months' },
    { key: '6months', label: '6 Months' },
    { key: '1year', label: '1 Year' }
  ];

  const currentData = projectionData?.[timeframe];
  const totalProjected = currentData?.reduce((sum, item) => sum + (item?.projected || 0), 0);
  const totalCurrent = currentData?.reduce((sum, item) => sum + (item?.current || 0), 0);
  const projectedGrowth = totalCurrent > 0 ? Math.round(((totalProjected - totalCurrent) / totalCurrent) * 100) : 0;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-warning rounded-lg flex items-center justify-center">
            <Icon name="TrendingUp" size={20} className="text-white" strokeWidth={2} />
          </div>
          <div>
            <h3 className="font-headline text-lg text-foreground font-semibold">
              Impact Projection
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              Predicted growth based on current trends
            </p>
          </div>
        </div>
      </div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Metric Selection */}
        <div className="flex-1">
          <label className="font-body-medium text-sm text-foreground mb-2 block">
            Metric
          </label>
          <div className="flex flex-wrap gap-2">
            {metrics?.map((metricOption) => (
              <Button
                key={metricOption?.key}
                variant={metric === metricOption?.key ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMetric(metricOption?.key)}
                iconName={metricOption?.icon}
                iconPosition="left"
                iconSize={14}
                className={metric === metricOption?.key ? 'bg-accent hover:bg-accent/90' : ''}
              >
                {metricOption?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Timeframe Selection */}
        <div className="flex-1">
          <label className="font-body-medium text-sm text-foreground mb-2 block">
            Timeframe
          </label>
          <div className="flex gap-2">
            {timeframes?.map((timeframeOption) => (
              <Button
                key={timeframeOption?.key}
                variant={timeframe === timeframeOption?.key ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTimeframe(timeframeOption?.key)}
                className={timeframe === timeframeOption?.key ? 'bg-primary hover:bg-primary/90' : ''}
              >
                {timeframeOption?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Projection Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="font-headline text-2xl text-foreground font-bold">
            {totalCurrent?.toLocaleString()}
          </div>
          <div className="font-body text-sm text-muted-foreground">Current Total</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="font-headline text-2xl text-accent font-bold">
            {totalProjected?.toLocaleString()}
          </div>
          <div className="font-body text-sm text-muted-foreground">Projected Total</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="flex items-center justify-center space-x-1">
            <Icon name="TrendingUp" size={16} className="text-success" strokeWidth={2} />
            <span className="font-headline text-2xl text-success font-bold">
              +{projectedGrowth}%
            </span>
          </div>
          <div className="font-body text-sm text-muted-foreground">Growth Rate</div>
        </div>
      </div>
      {/* Chart */}
      <div className="w-full h-64" aria-label="Impact Projection Chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={currentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="current" 
              stroke="#D2691E" 
              fill="#D2691E20"
              strokeWidth={2}
              name="Current"
            />
            <Area 
              type="monotone" 
              dataKey="projected" 
              stroke="#FFB347" 
              fill="#FFB34720"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Projected"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      {/* Growth Insights */}
      <div className="mt-6 p-4 bg-gradient-to-r from-accent/10 to-warning/10 rounded-lg border border-accent/20">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-accent flex-shrink-0 mt-0.5" strokeWidth={2} />
          <div>
            <h4 className="font-body-semibold text-sm text-foreground mb-1">
              Growth Insight
            </h4>
            <p className="font-body text-xs text-muted-foreground">
              Based on your current donation pattern and community growth trends, you're on track to increase your impact by {projectedGrowth}% over the next {timeframes?.find(t => t?.key === timeframe)?.label?.toLowerCase()}. Consider setting up recurring donations to maximize your projected impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactProjection;
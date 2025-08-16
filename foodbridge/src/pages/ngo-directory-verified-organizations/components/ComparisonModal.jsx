import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ComparisonModal = ({ organizations, onClose, onDonate }) => {
  if (!organizations || organizations?.length === 0) return null;

  const getVerificationBadge = (level) => {
    const badges = {
      'gold': { color: 'bg-golden-yellow', icon: 'Shield', text: 'Gold' },
      'silver': { color: 'bg-gray-400', icon: 'ShieldCheck', text: 'Silver' },
      'bronze': { color: 'bg-amber-600', icon: 'ShieldAlert', text: 'Bronze' }
    };
    return badges?.[level] || badges?.bronze;
  };

  const comparisonRows = [
    { key: 'verification', label: 'Verification Level', type: 'badge' },
    { key: 'location', label: 'Location', type: 'text' },
    { key: 'responseTime', label: 'Response Time', type: 'text' },
    { key: 'transparencyScore', label: 'Transparency Score', type: 'score' },
    { key: 'pickupCapable', label: 'Pickup Available', type: 'boolean' },
    { key: 'specializations', label: 'Specializations', type: 'list' },
    { key: 'recentImpact', label: 'Recent Impact', type: 'impact' },
    { key: 'urgentNeed', label: 'Urgent Needs', type: 'urgent' }
  ];

  const renderCellContent = (org, row) => {
    const value = org?.[row?.key];
    
    switch (row?.type) {
      case 'badge':
        const badge = getVerificationBadge(value);
        return (
          <div className="flex items-center space-x-2">
            <div className={`${badge?.color} rounded-full p-1`}>
              <Icon name={badge?.icon} size={12} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-body-medium">{badge?.text}</span>
          </div>
        );
      
      case 'score':
        return (
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-surface rounded-full h-2">
              <div 
                className="h-full bg-success rounded-full"
                style={{ width: `${value}%` }}
              ></div>
            </div>
            <span className="text-sm font-body-medium text-success">{value}%</span>
          </div>
        );
      
      case 'boolean':
        return (
          <div className="flex items-center space-x-2">
            <Icon 
              name={value ? "CheckCircle" : "XCircle"} 
              size={16} 
              color={value ? "var(--color-success)" : "var(--color-muted-foreground)"} 
              strokeWidth={2} 
            />
            <span className={`text-sm ${value ? 'text-success' : 'text-muted-foreground'}`}>
              {value ? 'Yes' : 'No'}
            </span>
          </div>
        );
      
      case 'list':
        return (
          <div className="space-y-1">
            {value?.slice(0, 3)?.map((item, index) => (
              <span 
                key={index}
                className="inline-block px-2 py-1 bg-accent/20 text-accent-foreground rounded text-xs mr-1 mb-1"
              >
                {item}
              </span>
            ))}
            {value?.length > 3 && (
              <span className="text-xs text-muted-foreground">+{value?.length - 3} more</span>
            )}
          </div>
        );
      
      case 'impact':
        return (
          <div className="space-y-1">
            <div className="text-sm">
              <span className="font-body-semibold text-primary">{value?.mealsServed}</span>
              <span className="text-muted-foreground"> meals</span>
            </div>
            <div className="text-sm">
              <span className="font-body-semibold text-secondary">{value?.familiesHelped}</span>
              <span className="text-muted-foreground"> families</span>
            </div>
          </div>
        );
      
      case 'urgent':
        if (!value) return <span className="text-sm text-muted-foreground">None</span>;
        return (
          <div className="space-y-1">
            <div className={`text-xs px-2 py-1 rounded ${
              value?.level === 'critical' ? 'bg-error/10 text-error' :
              value?.level === 'high'? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
            }`}>
              {value?.level?.toUpperCase()}
            </div>
            <div className="text-xs text-muted-foreground">{value?.timeLeft}</div>
          </div>
        );
      
      default:
        return <span className="text-sm text-foreground">{value}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl shadow-warm-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="font-headline text-2xl text-foreground font-semibold">
              Compare Organizations
            </h2>
            <p className="text-muted-foreground mt-1">
              Side-by-side comparison of {organizations?.length} organizations
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={24} strokeWidth={2} />
          </Button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-auto max-h-[calc(90vh-200px)]">
          <table className="w-full">
            {/* Organization Headers */}
            <thead className="bg-surface sticky top-0 z-10">
              <tr>
                <th className="text-left p-4 font-body-semibold text-foreground w-48">
                  Criteria
                </th>
                {organizations?.map((org) => (
                  <th key={org?.id} className="text-center p-4 min-w-64">
                    <div className="flex flex-col items-center space-y-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-background">
                        <Image 
                          src={org?.image} 
                          alt={`${org?.name} logo`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-headline text-lg text-foreground font-semibold">
                          {org?.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{org?.location}</p>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Comparison Rows */}
            <tbody>
              {comparisonRows?.map((row, index) => (
                <tr key={row?.key} className={index % 2 === 0 ? 'bg-surface/30' : 'bg-transparent'}>
                  <td className="p-4 font-body-medium text-foreground border-r border-border">
                    {row?.label}
                  </td>
                  {organizations?.map((org) => (
                    <td key={org?.id} className="p-4 text-center">
                      {renderCellContent(org, row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Footer */}
        <div className="p-6 border-t border-border bg-surface/30">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Select an organization to proceed with donation
            </div>
            <div className="flex space-x-3">
              {organizations?.map((org) => (
                <Button
                  key={org?.id}
                  variant="default"
                  size="sm"
                  iconName="Heart"
                  iconPosition="left"
                  iconSize={16}
                  onClick={() => onDonate(org)}
                  className="bg-primary hover:bg-primary/90 text-white shadow-warm"
                >
                  Donate to {org?.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;
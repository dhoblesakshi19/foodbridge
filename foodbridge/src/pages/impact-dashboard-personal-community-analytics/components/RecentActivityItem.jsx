import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivityItem = ({ type, title, description, timestamp, status = "completed", impact }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'donation': return { icon: 'Heart', color: 'text-primary' };
      case 'volunteer': return { icon: 'Users', color: 'text-secondary' };
      case 'pickup': return { icon: 'Truck', color: 'text-accent' };
      case 'milestone': return { icon: 'Award', color: 'text-warning' };
      case 'feedback': return { icon: 'MessageCircle', color: 'text-success' };
      default: return { icon: 'Activity', color: 'text-muted-foreground' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'pending': return 'text-warning';
      case 'cancelled': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const activityIcon = getActivityIcon(type);
  const statusColor = getStatusColor(status);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  return (
    <div className="flex items-start space-x-4 p-4 hover:bg-surface rounded-lg transition-smooth">
      {/* Activity Icon */}
      <div className="flex-shrink-0">
        <div className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center">
          <Icon name={activityIcon?.icon} size={18} className={activityIcon?.color} strokeWidth={2} />
        </div>
      </div>
      {/* Activity Content */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-start justify-between">
          <h4 className="font-body-semibold text-sm text-foreground">{title}</h4>
          <span className="font-body text-xs text-muted-foreground flex-shrink-0">
            {formatTimestamp(timestamp)}
          </span>
        </div>
        
        <p className="font-body text-xs text-muted-foreground line-clamp-2">
          {description}
        </p>

        {/* Status and Impact */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full bg-surface ${statusColor}`}>
              <div className={`w-2 h-2 rounded-full ${
                status === 'completed' ? 'bg-success' : 
                status === 'pending' ? 'bg-warning' : 'bg-error'
              }`} />
              <span className="font-body-medium text-xs capitalize">{status}</span>
            </div>
          </div>
          
          {impact && (
            <div className="flex items-center space-x-1 text-xs text-success">
              <Icon name="Plus" size={12} strokeWidth={2} />
              <span className="font-body-medium">{impact}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecentActivityItem;
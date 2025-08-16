import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StoryFilters = ({ 
  activeFilters, 
  onFilterChange, 
  onClearFilters,
  storyCounts 
}) => {
  const stakeholderTypes = [
    { id: 'all', label: 'All Stories', icon: 'Star', count: storyCounts?.all },
    { id: 'donor', label: 'Donor Journeys', icon: 'Heart', count: storyCounts?.donor },
    { id: 'ngo', label: 'NGO Success', icon: 'Building2', count: storyCounts?.ngo },
    { id: 'volunteer', label: 'Volunteer Heroes', icon: 'Users', count: storyCounts?.volunteer },
    { id: 'community', label: 'Community Impact', icon: 'Home', count: storyCounts?.community }
  ];

  const impactCategories = [
    { id: 'hunger-relief', label: 'Hunger Relief', icon: 'Utensils' },
    { id: 'waste-reduction', label: 'Waste Reduction', icon: 'Recycle' },
    { id: 'community-building', label: 'Community Building', icon: 'Users' },
    { id: 'volunteer-growth', label: 'Volunteer Growth', icon: 'TrendingUp' },
    { id: 'partnership', label: 'Partnerships', icon: 'Handshake' }
  ];

  const locations = [
    { id: 'all-locations', label: 'All Locations' },
    { id: 'new-york', label: 'New York' },
    { id: 'los-angeles', label: 'Los Angeles' },
    { id: 'chicago', label: 'Chicago' },
    { id: 'houston', label: 'Houston' },
    { id: 'phoenix', label: 'Phoenix' }
  ];

  const timeframes = [
    { id: 'all-time', label: 'All Time' },
    { id: 'this-month', label: 'This Month' },
    { id: 'last-3-months', label: 'Last 3 Months' },
    { id: 'this-year', label: 'This Year' }
  ];

  const hasActiveFilters = activeFilters?.stakeholder !== 'all' || 
                          activeFilters?.category !== 'all' || 
                          activeFilters?.location !== 'all-locations' || 
                          activeFilters?.timeframe !== 'all-time';

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-lg text-foreground">Filter Stories</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            iconPosition="left"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="space-y-6">
        {/* Stakeholder Type Filter */}
        <div>
          <h4 className="font-body-semibold text-sm text-foreground mb-3">Story Type</h4>
          <div className="flex flex-wrap gap-2">
            {stakeholderTypes?.map((type) => (
              <button
                key={type?.id}
                onClick={() => onFilterChange('stakeholder', type?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-body-medium transition-all ${
                  activeFilters?.stakeholder === type?.id
                    ? 'bg-primary text-primary-foreground shadow-warm'
                    : 'bg-surface text-foreground hover:bg-surface/80 border border-border'
                }`}
              >
                <Icon name={type?.icon} size={16} />
                <span>{type?.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeFilters?.stakeholder === type?.id
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {type?.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Impact Category Filter */}
        <div>
          <h4 className="font-body-semibold text-sm text-foreground mb-3">Impact Category</h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onFilterChange('category', 'all')}
              className={`px-4 py-2 rounded-lg text-sm font-body-medium transition-all ${
                activeFilters?.category === 'all' ?'bg-primary text-primary-foreground shadow-warm' :'bg-surface text-foreground hover:bg-surface/80 border border-border'
              }`}
            >
              All Categories
            </button>
            {impactCategories?.map((category) => (
              <button
                key={category?.id}
                onClick={() => onFilterChange('category', category?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-body-medium transition-all ${
                  activeFilters?.category === category?.id
                    ? 'bg-primary text-primary-foreground shadow-warm'
                    : 'bg-surface text-foreground hover:bg-surface/80 border border-border'
                }`}
              >
                <Icon name={category?.icon} size={16} />
                <span>{category?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Location and Timeframe Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-body-semibold text-sm text-foreground mb-3">Location</h4>
            <div className="flex flex-wrap gap-2">
              {locations?.map((location) => (
                <button
                  key={location?.id}
                  onClick={() => onFilterChange('location', location?.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-body-medium transition-all ${
                    activeFilters?.location === location?.id
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-surface text-foreground hover:bg-surface/80 border border-border'
                  }`}
                >
                  {location?.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-body-semibold text-sm text-foreground mb-3">Timeframe</h4>
            <div className="flex flex-wrap gap-2">
              {timeframes?.map((timeframe) => (
                <button
                  key={timeframe?.id}
                  onClick={() => onFilterChange('timeframe', timeframe?.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-body-medium transition-all ${
                    activeFilters?.timeframe === timeframe?.id
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-surface text-foreground hover:bg-surface/80 border border-border'
                  }`}
                >
                  {timeframe?.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryFilters;
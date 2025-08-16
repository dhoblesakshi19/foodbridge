import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SearchHeader = ({ 
  searchQuery, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange,
  onFilterToggle,
  totalResults,
  compareCount,
  onCompareView
}) => {
  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'proximity', label: 'Nearest First' },
    { value: 'urgency', label: 'Most Urgent Needs' },
    { value: 'impact', label: 'Highest Impact' },
    { value: 'transparency', label: 'Most Transparent' },
    { value: 'recent', label: 'Recently Active' }
  ];

  return (
    <div className="bg-card border-b border-border p-6">
      {/* Main Search Bar */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search organizations by name, mission, location, or food type..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-12 pr-4 py-3 text-base"
            />
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              strokeWidth={2}
            />
          </div>
        </div>
        
        <Button
          variant="outline"
          size="default"
          iconName="SlidersHorizontal"
          iconPosition="left"
          iconSize={20}
          onClick={onFilterToggle}
          className="lg:hidden border-primary/20 text-primary hover:bg-primary/5"
        >
          Filters
        </Button>
      </div>
      {/* Controls Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* Results Count */}
          <div className="flex items-center space-x-2">
            <Icon name="Building2" size={18} color="var(--color-primary)" strokeWidth={2} />
            <span className="font-body-medium text-foreground">
              {totalResults} organizations found
            </span>
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-3">
            <span className="text-sm text-muted-foreground font-body-medium">Sort by:</span>
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={onSortChange}
              className="min-w-48"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Compare Button */}
          {compareCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              iconName="GitCompare"
              iconPosition="left"
              iconSize={16}
              onClick={onCompareView}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              Compare ({compareCount})
            </Button>
          )}

          {/* View Mode Toggle */}
          <div className="flex items-center bg-surface rounded-lg p-1">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded transition-all ${
                viewMode === 'grid' ?'bg-primary text-white shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="Grid3X3" size={18} strokeWidth={2} />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded transition-all ${
                viewMode === 'list' ?'bg-primary text-white shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="List" size={18} strokeWidth={2} />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="MapPin"
              iconPosition="left"
              iconSize={16}
              className="border-primary/20 text-primary hover:bg-primary/5"
            >
              Map View
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              iconSize={16}
              className="border-primary/20 text-primary hover:bg-primary/5"
            >
              Export
            </Button>
          </div>
        </div>
      </div>
      {/* Active Filters Display */}
      <div className="mt-4 flex flex-wrap gap-2">
        {/* This would be populated based on active filters */}
        <div className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
          <span>Downtown District</span>
          <button className="hover:bg-primary/20 rounded-full p-0.5">
            <Icon name="X" size={14} strokeWidth={2} />
          </button>
        </div>
        <div className="flex items-center space-x-2 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm">
          <span>Gold Verified</span>
          <button className="hover:bg-secondary/20 rounded-full p-0.5">
            <Icon name="X" size={14} strokeWidth={2} />
          </button>
        </div>
        <div className="flex items-center space-x-2 bg-accent/10 text-accent-foreground px-3 py-1 rounded-full text-sm">
          <span>Emergency Relief</span>
          <button className="hover:bg-accent/20 rounded-full p-0.5">
            <Icon name="X" size={14} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;
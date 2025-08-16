import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onClose,
  totalResults 
}) => {
  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'downtown', label: 'Downtown District' },
    { value: 'northside', label: 'Northside Community' },
    { value: 'eastend', label: 'East End' },
    { value: 'westside', label: 'West Side' },
    { value: 'southbay', label: 'South Bay Area' }
  ];

  const verificationOptions = [
    { value: 'all', label: 'All Verified' },
    { value: 'gold', label: 'Gold Verified' },
    { value: 'silver', label: 'Silver Verified' },
    { value: 'bronze', label: 'Bronze Verified' }
  ];

  const urgencyOptions = [
    { value: 'all', label: 'All Needs' },
    { value: 'critical', label: 'Critical Needs' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const specializationOptions = [
    'Families with Children',
    'Senior Citizens',
    'Emergency Relief',
    'Food Pantry',
    'Soup Kitchen',
    'Mobile Distribution',
    'School Programs',
    'Community Gardens'
  ];

  const foodTypeOptions = [
    'Fresh Produce',
    'Prepared Meals',
    'Packaged Foods',
    'Dairy Products',
    'Meat & Protein',
    'Baked Goods',
    'Beverages',
    'Baby Food'
  ];

  const handleSpecializationChange = (specialization, checked) => {
    const current = filters?.specializations || [];
    const updated = checked 
      ? [...current, specialization]
      : current?.filter(s => s !== specialization);
    onFilterChange('specializations', updated);
  };

  const handleFoodTypeChange = (foodType, checked) => {
    const current = filters?.foodTypes || [];
    const updated = checked 
      ? [...current, foodType]
      : current?.filter(f => f !== foodType);
    onFilterChange('foodTypes', updated);
  };

  const sidebarContent = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div>
          <h2 className="font-headline text-xl text-foreground font-semibold">Filters</h2>
          <p className="text-sm text-muted-foreground mt-1">{totalResults} organizations found</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="lg:hidden"
        >
          <Icon name="X" size={20} strokeWidth={2} />
        </Button>
      </div>

      {/* Filters Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Search */}
        <div>
          <Input
            label="Search Organizations"
            type="search"
            placeholder="Search by name, mission, or keywords..."
            value={filters?.search || ''}
            onChange={(e) => onFilterChange('search', e?.target?.value)}
            className="mb-4"
          />
        </div>

        {/* Location */}
        <div>
          <Select
            label="Location"
            options={locationOptions}
            value={filters?.location || 'all'}
            onChange={(value) => onFilterChange('location', value)}
            className="mb-4"
          />
        </div>

        {/* Verification Level */}
        <div>
          <Select
            label="Verification Level"
            options={verificationOptions}
            value={filters?.verification || 'all'}
            onChange={(value) => onFilterChange('verification', value)}
            className="mb-4"
          />
        </div>

        {/* Urgency Level */}
        <div>
          <Select
            label="Need Urgency"
            options={urgencyOptions}
            value={filters?.urgency || 'all'}
            onChange={(value) => onFilterChange('urgency', value)}
            className="mb-4"
          />
        </div>

        {/* Distance Range */}
        <div>
          <label className="block text-sm font-body-medium text-foreground mb-3">
            Distance Range
          </label>
          <div className="space-y-3">
            <input
              type="range"
              min="1"
              max="50"
              value={filters?.distance || 25}
              onChange={(e) => onFilterChange('distance', parseInt(e?.target?.value))}
              className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1 mile</span>
              <span className="font-body-medium text-primary">{filters?.distance || 25} miles</span>
              <span>50+ miles</span>
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div>
          <label className="block text-sm font-body-medium text-foreground mb-3">
            Capabilities
          </label>
          <div className="space-y-3">
            <Checkbox
              label="Pickup Available"
              checked={filters?.pickupCapable || false}
              onChange={(e) => onFilterChange('pickupCapable', e?.target?.checked)}
            />
            <Checkbox
              label="Emergency Response"
              checked={filters?.emergencyResponse || false}
              onChange={(e) => onFilterChange('emergencyResponse', e?.target?.checked)}
            />
            <Checkbox
              label="Large Volume Capacity"
              checked={filters?.largeVolume || false}
              onChange={(e) => onFilterChange('largeVolume', e?.target?.checked)}
            />
            <Checkbox
              label="Weekend Operations"
              checked={filters?.weekendOps || false}
              onChange={(e) => onFilterChange('weekendOps', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Specializations */}
        <div>
          <label className="block text-sm font-body-medium text-foreground mb-3">
            Specializations
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {specializationOptions?.map((spec) => (
              <Checkbox
                key={spec}
                label={spec}
                checked={(filters?.specializations || [])?.includes(spec)}
                onChange={(e) => handleSpecializationChange(spec, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Food Types */}
        <div>
          <label className="block text-sm font-body-medium text-foreground mb-3">
            Preferred Food Types
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {foodTypeOptions?.map((type) => (
              <Checkbox
                key={type}
                label={type}
                checked={(filters?.foodTypes || [])?.includes(type)}
                onChange={(e) => handleFoodTypeChange(type, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Transparency Score */}
        <div>
          <label className="block text-sm font-body-medium text-foreground mb-3">
            Minimum Transparency Score
          </label>
          <div className="space-y-3">
            <input
              type="range"
              min="50"
              max="100"
              value={filters?.transparencyScore || 70}
              onChange={(e) => onFilterChange('transparencyScore', parseInt(e?.target?.value))}
              className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>50%</span>
              <span className="font-body-medium text-success">{filters?.transparencyScore || 70}%+</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-border space-y-3">
        <Button
          variant="outline"
          fullWidth
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={16}
          onClick={onClearFilters}
          className="border-primary/20 text-primary hover:bg-primary/5"
        >
          Clear All Filters
        </Button>
        <Button
          variant="default"
          fullWidth
          iconName="Search"
          iconPosition="left"
          iconSize={16}
          onClick={onClose}
          className="lg:hidden bg-primary hover:bg-primary/90 text-white"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 bg-card border-r border-border h-full">
        {sidebarContent}
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div 
            className="flex-1 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          ></div>
          <div className="w-80 bg-card shadow-warm-lg">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default FilterSidebar;
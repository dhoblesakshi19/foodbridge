import React from 'react';
import OrganizationCard from './OrganizationCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OrganizationGrid = ({ 
  organizations, 
  viewMode, 
  onDonate, 
  onCompare, 
  compareList,
  loading,
  hasMore,
  onLoadMore
}) => {
  if (loading && organizations?.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-gentle">
            <Icon name="Building2" size={32} color="var(--color-primary)" strokeWidth={2} />
          </div>
          <h3 className="font-headline text-xl text-foreground font-semibold mb-2">
            Loading Organizations
          </h3>
          <p className="text-muted-foreground">
            Finding verified organizations in your area...
          </p>
        </div>
      </div>
    );
  }

  if (organizations?.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="Search" size={40} color="var(--color-muted-foreground)" strokeWidth={1.5} />
          </div>
          <h3 className="font-headline text-2xl text-foreground font-semibold mb-3">
            No Organizations Found
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            We couldn't find any organizations matching your current filters. 
            Try adjusting your search criteria or expanding your location range.
          </p>
          <div className="space-y-3">
            <Button
              variant="default"
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={16}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Clear All Filters
            </Button>
            <Button
              variant="outline"
              iconName="MapPin"
              iconPosition="left"
              iconSize={16}
              className="border-primary/20 text-primary hover:bg-primary/5"
            >
              Expand Search Area
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">
      {/* Grid/List View */}
      <div className={
        viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-6'
      }>
        {organizations?.map((organization) => (
          <OrganizationCard
            key={organization?.id}
            organization={organization}
            onDonate={onDonate}
            onCompare={onCompare}
            isComparing={compareList?.includes(organization?.id)}
          />
        ))}
      </div>
      {/* Load More */}
      {hasMore && (
        <div className="mt-12 text-center">
          <Button
            variant="outline"
            size="lg"
            iconName="ChevronDown"
            iconPosition="right"
            iconSize={20}
            onClick={onLoadMore}
            loading={loading}
            className="border-primary/20 text-primary hover:bg-primary/5 px-8"
          >
            {loading ? 'Loading...' : 'Load More Organizations'}
          </Button>
        </div>
      )}
      {/* Results Summary */}
      <div className="mt-8 pt-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground">
          Showing {organizations?.length} of {organizations?.length + (hasMore ? 50 : 0)} verified organizations
        </p>
      </div>
    </div>
  );
};

export default OrganizationGrid;
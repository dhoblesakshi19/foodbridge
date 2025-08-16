import React from 'react';
import StoryCard from './StoryCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';



const StoryGrid = ({ stories, onStoryClick, loading = false }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)]?.map((_, index) => (
          <div key={index} className="bg-card rounded-xl border border-border overflow-hidden animate-pulse">
            <div className="h-48 bg-surface"></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="h-4 bg-surface rounded w-20"></div>
                <div className="h-4 bg-surface rounded w-16"></div>
              </div>
              <div className="h-6 bg-surface rounded mb-3"></div>
              <div className="space-y-2 mb-4">
                <div className="h-4 bg-surface rounded"></div>
                <div className="h-4 bg-surface rounded w-3/4"></div>
              </div>
              <div className="flex gap-4 mb-4">
                <div className="text-center">
                  <div className="h-6 bg-surface rounded w-8 mb-1"></div>
                  <div className="h-3 bg-surface rounded w-12"></div>
                </div>
                <div className="text-center">
                  <div className="h-6 bg-surface rounded w-8 mb-1"></div>
                  <div className="h-3 bg-surface rounded w-12"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-surface rounded-full"></div>
                  <div className="h-4 bg-surface rounded w-20"></div>
                </div>
                <div className="h-8 bg-surface rounded w-20"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!stories || stories?.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="BookOpen" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-headline text-xl text-foreground mb-3">
          No Stories Found
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          We couldn't find any stories matching your current filters. Try adjusting your search criteria or check back later for new content.
        </p>
        <Button
          variant="outline"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={() => window.location?.reload()}
        >
          Refresh Page
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {stories?.map((story) => (
        <div key={story?.id} onClick={() => onStoryClick?.(story)}>
          <StoryCard story={story} />
        </div>
      ))}
    </div>
  );
};

export default StoryGrid;
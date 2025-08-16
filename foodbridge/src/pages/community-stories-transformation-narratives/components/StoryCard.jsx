import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StoryCard = ({ story, featured = false }) => {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })?.format(new Date(date));
  };

  const getStakeholderIcon = (type) => {
    switch (type) {
      case 'donor': return 'Heart';
      case 'ngo': return 'Building2';
      case 'volunteer': return 'Users';
      case 'community': return 'Home';
      default: return 'Star';
    }
  };

  const getStakeholderColor = (type) => {
    switch (type) {
      case 'donor': return 'text-energetic-orange';
      case 'ngo': return 'text-sage-green';
      case 'volunteer': return 'text-primary';
      case 'community': return 'text-charcoal-blue';
      default: return 'text-golden-yellow';
    }
  };

  if (featured) {
    return (
      <div className="relative bg-gradient-mesh rounded-2xl overflow-hidden shadow-warm-lg">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative h-96 lg:h-[500px]">
          <Image
            src={story?.image}
            alt={story?.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          <div className="absolute top-6 left-6">
            <div className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2">
              <Icon 
                name={getStakeholderIcon(story?.stakeholderType)} 
                size={16} 
                className={getStakeholderColor(story?.stakeholderType)}
              />
              <span className="text-sm font-body-medium text-foreground capitalize">
                {story?.stakeholderType} Story
              </span>
            </div>
          </div>

          <div className="absolute top-6 right-6">
            <div className="bg-golden-yellow/90 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-xs font-body-semibold text-white">Featured</span>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl lg:text-4xl text-white mb-4 leading-tight">
                {story?.title}
              </h2>
              <p className="text-white/90 text-lg mb-6 line-clamp-3">
                {story?.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 mb-6">
                {story?.metrics?.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-headline-bold text-golden-yellow">
                      {metric?.value}
                    </div>
                    <div className="text-sm text-white/80">{metric?.label}</div>
                  </div>
                ))}
              </div>

              <Button
                variant="default"
                size="lg"
                iconName="ArrowRight"
                iconPosition="right"
                className="bg-white text-foreground hover:bg-white/90"
              >
                Read Full Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-warm transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={story?.image}
          alt={story?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <div className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
            <Icon 
              name={getStakeholderIcon(story?.stakeholderType)} 
              size={14} 
              className={getStakeholderColor(story?.stakeholderType)}
            />
            <span className="text-xs font-body-medium text-foreground capitalize">
              {story?.stakeholderType}
            </span>
          </div>
        </div>
        {story?.hasVideo && (
          <div className="absolute top-4 right-4">
            <div className="bg-black/50 backdrop-blur-sm rounded-full p-2">
              <Icon name="Play" size={16} className="text-white" />
            </div>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">
            {formatDate(story?.publishedDate)}
          </span>
          <div className="flex items-center space-x-1">
            <Icon name="MapPin" size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{story?.location}</span>
          </div>
        </div>

        <h3 className="font-headline text-xl text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {story?.title}
        </h3>

        <p className="text-muted-foreground mb-4 line-clamp-3">
          {story?.excerpt}
        </p>

        <div className="flex flex-wrap gap-4 mb-4">
          {story?.metrics?.slice(0, 2)?.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-lg font-headline-bold text-primary">
                {metric?.value}
              </div>
              <div className="text-xs text-muted-foreground">{metric?.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center">
              <Icon name="User" size={16} className="text-muted-foreground" />
            </div>
            <span className="text-sm font-body-medium text-foreground">
              {story?.author}
            </span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            className="text-primary hover:text-primary/80"
          >
            Read More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
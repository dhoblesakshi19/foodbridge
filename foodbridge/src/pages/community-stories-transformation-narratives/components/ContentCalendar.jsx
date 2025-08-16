import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContentCalendar = ({ upcomingStories, communityEvents }) => {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      weekday: 'short'
    })?.format(new Date(date));
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'story': return 'BookOpen';
      case 'event': return 'Calendar';
      case 'volunteer': return 'Users';
      case 'donation': return 'Heart';
      default: return 'Star';
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'story': return 'text-primary bg-primary/10';
      case 'event': return 'text-energetic-orange bg-energetic-orange/10';
      case 'volunteer': return 'text-sage-green bg-sage-green/10';
      case 'donation': return 'text-golden-yellow bg-golden-yellow/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const allItems = [
    ...upcomingStories?.map(story => ({ ...story, type: 'story' })),
    ...communityEvents?.map(event => ({ ...event, type: 'event' }))
  ]?.sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-headline text-xl text-foreground mb-2">
            What's Coming Next
          </h3>
          <p className="text-muted-foreground">
            Upcoming stories and community events to look forward to
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Calendar"
          iconPosition="left"
          className="border-primary/20 text-primary hover:bg-primary/5"
        >
          View Full Calendar
        </Button>
      </div>
      <div className="space-y-4">
        {allItems?.slice(0, 6)?.map((item, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-surface/50 transition-colors group">
            <div className="flex-shrink-0">
              <div className="text-center">
                <div className="text-sm font-body-semibold text-muted-foreground">
                  {formatDate(item?.date)?.split(' ')?.[0]}
                </div>
                <div className="text-2xl font-headline-bold text-foreground">
                  {formatDate(item?.date)?.split(' ')?.[1]}
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatDate(item?.date)?.split(' ')?.[2]}
                </div>
              </div>
            </div>

            <div className="flex-grow min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getEventTypeColor(item?.type)}`}>
                  <Icon 
                    name={getEventTypeIcon(item?.type)} 
                    size={16}
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-body-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {item?.title}
                  </h4>
                  {item?.type === 'story' && (
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-muted-foreground capitalize">
                        {item?.stakeholderType} Story
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {item?.location}
                      </span>
                    </div>
                  )}
                  {item?.type === 'event' && (
                    <div className="flex items-center space-x-2 mt-1">
                      <Icon name="Clock" size={12} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {item?.time}
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {item?.location}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2">
                {item?.description}
              </p>

              {item?.type === 'story' && item?.expectedMetrics && (
                <div className="flex items-center space-x-4 mt-3">
                  {item?.expectedMetrics?.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="text-sm font-body-semibold text-primary">
                        {metric?.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {metric?.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {item?.type === 'event' && (
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={14} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {item?.expectedAttendees} expected attendees
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="text-primary hover:text-primary/80 text-xs"
                  >
                    Learn More
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Want to share your story or suggest an event?
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            className="border-primary/20 text-primary hover:bg-primary/5"
          >
            Submit Story
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContentCalendar;
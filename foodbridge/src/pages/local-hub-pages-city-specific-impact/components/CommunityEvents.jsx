import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityEvents = ({ cityData }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const eventCategories = [
    { id: 'all', label: 'All Events', icon: 'Calendar' },
    { id: 'volunteer', label: 'Volunteer', icon: 'Users' },
    { id: 'awareness', label: 'Awareness', icon: 'Megaphone' },
    { id: 'celebration', label: 'Celebration', icon: 'PartyPopper' },
    { id: 'training', label: 'Training', icon: 'GraduationCap' }
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? cityData?.communityEvents 
    : cityData?.communityEvents?.filter(event => event?.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date?.getDate(),
      month: date?.toLocaleDateString('en-US', { month: 'short' }),
      weekday: date?.toLocaleDateString('en-US', { weekday: 'short' })
    };
  };

  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            Community Events
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Join upcoming volunteer opportunities, awareness campaigns, and celebration gatherings in {cityData?.name}
          </p>
        </div>

        {/* Event Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {eventCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-body-medium text-sm transition-smooth ${
                selectedCategory === category?.id
                  ? 'bg-primary text-primary-foreground shadow-warm'
                  : 'bg-card text-foreground hover:bg-surface border border-border'
              }`}
            >
              <Icon name={category?.icon} size={16} strokeWidth={2} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>

        {/* Featured Event */}
        {cityData?.featuredEvent && (
          <div className="bg-card rounded-2xl overflow-hidden shadow-warm-lg mb-12">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-80 lg:h-auto">
                <Image
                  src={cityData?.featuredEvent?.image}
                  alt={cityData?.featuredEvent?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-body-medium">
                  Featured Event
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center">
                  <div className="text-2xl font-headline font-bold text-foreground">
                    {formatDate(cityData?.featuredEvent?.date)?.day}
                  </div>
                  <div className="text-muted-foreground font-body text-xs">
                    {formatDate(cityData?.featuredEvent?.date)?.month}
                  </div>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <Icon name={cityData?.featuredEvent?.icon} size={24} color="white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-headline text-2xl font-bold text-foreground">
                      {cityData?.featuredEvent?.title}
                    </h3>
                    <p className="text-primary font-body-medium text-sm">
                      {cityData?.featuredEvent?.category}
                    </p>
                  </div>
                </div>
                
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  {cityData?.featuredEvent?.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="font-body text-sm text-foreground">
                      {cityData?.featuredEvent?.date} at {cityData?.featuredEvent?.time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="font-body text-sm text-foreground">
                      {cityData?.featuredEvent?.location}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon name="Users" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="font-body text-sm text-foreground">
                      {cityData?.featuredEvent?.attendees} attending • {cityData?.featuredEvent?.spotsLeft} spots left
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="default"
                    iconName="Calendar"
                    iconPosition="left"
                    className="flex-1"
                    onClick={() => setSelectedEvent(cityData?.featuredEvent)}
                  >
                    Register Now
                  </Button>
                  <Button
                    variant="outline"
                    iconName="Share"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Share Event
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents?.map((event, index) => (
            <div key={index} className="bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth group">
              <div className="relative h-48">
                <Image
                  src={event?.image}
                  alt={event?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-center">
                  <div className="text-lg font-headline font-bold text-foreground">
                    {formatDate(event?.date)?.day}
                  </div>
                  <div className="text-muted-foreground font-body text-xs">
                    {formatDate(event?.date)?.month}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className={`px-2 py-1 rounded-full text-xs font-body-medium ${
                    event?.category === 'volunteer' ? 'bg-secondary text-white' :
                    event?.category === 'awareness' ? 'bg-accent text-white' :
                    event?.category === 'celebration'? 'bg-success text-white' : 'bg-primary text-white'
                  }`}>
                    {event?.category}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="font-headline text-lg font-bold text-foreground mb-2 line-clamp-1">
                  {event?.title}
                </h4>
                <p className="text-muted-foreground font-body text-sm mb-4 line-clamp-2">
                  {event?.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-muted-foreground font-body text-xs">
                      {event?.time} • {event?.duration}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-muted-foreground font-body text-xs">
                      {event?.location}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-muted-foreground font-body text-xs">
                      {event?.attendees} registered
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Building2" size={14} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-muted-foreground font-body text-xs">
                      {event?.organizer}
                    </span>
                  </div>
                  {event?.isFree && (
                    <div className="bg-success/10 text-success px-2 py-1 rounded-full text-xs font-body-medium">
                      Free
                    </div>
                  )}
                </div>
                
                <Button
                  variant="default"
                  size="sm"
                  iconName="Calendar"
                  iconPosition="left"
                  fullWidth
                  onClick={() => setSelectedEvent(event)}
                >
                  Register
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Event Registration Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-headline text-lg font-bold text-foreground">
                  Register for Event
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => setSelectedEvent(null)}
                />
              </div>
              
              <div className="mb-6">
                <h4 className="font-headline text-xl font-bold text-foreground mb-2">
                  {selectedEvent?.title}
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-foreground">
                      {selectedEvent?.date} at {selectedEvent?.time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-foreground">
                      {selectedEvent?.location}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-body-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-body-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-body-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  iconName="Check"
                  iconPosition="left"
                  className="flex-1"
                >
                  Register
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityEvents;
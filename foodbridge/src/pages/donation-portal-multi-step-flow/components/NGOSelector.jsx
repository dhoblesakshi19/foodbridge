import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const NGOSelector = ({ selectedNGO, onNGOSelect, donationType }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [sortBy, setSortBy] = useState('distance');

  useEffect(() => {
    // Mock geolocation
    setUserLocation({ lat: 40.7128, lng: -74.0060 }); // New York City
  }, []);

  const mockNGOs = [
    {
      id: 'ngo-1',
      name: 'City Harvest Food Bank',
      description: 'Serving downtown communities with fresh meals and groceries for over 15 years',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop',
      distance: '0.8 miles',
      capacity: 'High',
      capacityColor: 'text-success',
      currentNeed: 'Urgent - Prepared meals needed',
      needLevel: 'urgent',
      specialties: ['Prepared Food', 'Fresh Groceries'],
      rating: 4.9,
      totalDonations: 1247,
      peopleServed: 15600,
      lastActive: '2 hours ago',
      pickupTimes: ['9:00 AM - 12:00 PM', '2:00 PM - 6:00 PM'],
      contact: {
        phone: '(555) 123-4567',
        email: 'donations@cityharvest.org'
      },
      verification: {
        status: 'verified',
        badges: ['501(c)(3)', 'Food Safety Certified', 'Community Partner']
      },
      recentImpact: 'Served 450 meals this week',
      acceptedTypes: ['prepared-food', 'groceries']
    },
    {
      id: 'ngo-2',
      name: 'Community Kitchen Network',
      description: 'Mobile food distribution serving underserved neighborhoods across the city',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop',
      distance: '1.2 miles',
      capacity: 'Medium',
      capacityColor: 'text-warning',
      currentNeed: 'Moderate - All food types welcome',
      needLevel: 'moderate',
      specialties: ['Catering Surplus', 'Prepared Food'],
      rating: 4.7,
      totalDonations: 892,
      peopleServed: 8900,
      lastActive: '1 hour ago',
      pickupTimes: ['10:00 AM - 2:00 PM', '4:00 PM - 8:00 PM'],
      contact: {
        phone: '(555) 234-5678',
        email: 'help@communitykitchen.org'
      },
      verification: {
        status: 'verified',
        badges: ['501(c)(3)', 'Mobile Service', 'Youth Programs']
      },
      recentImpact: 'Distributed food to 12 locations this week',
      acceptedTypes: ['prepared-food', 'catering-surplus']
    },
    {
      id: 'ngo-3',
      name: 'Fresh Start Family Center',
      description: 'Supporting families with children through nutrition programs and food assistance',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop',
      distance: '2.1 miles',
      capacity: 'Low',
      capacityColor: 'text-error',
      currentNeed: 'Low - Currently well-stocked',
      needLevel: 'low',
      specialties: ['Fresh Groceries', 'Family Meals'],
      rating: 4.8,
      totalDonations: 634,
      peopleServed: 4200,
      lastActive: '30 minutes ago',
      pickupTimes: ['8:00 AM - 11:00 AM', '1:00 PM - 5:00 PM'],
      contact: {
        phone: '(555) 345-6789',
        email: 'donations@freshstartfc.org'
      },
      verification: {
        status: 'verified',
        badges: ['501(c)(3)', 'Family Focus', 'Nutrition Education']
      },
      recentImpact: 'Supported 85 families this month',
      acceptedTypes: ['groceries', 'prepared-food']
    }
  ];

  const filteredNGOs = mockNGOs?.filter(ngo => 
    ngo?.acceptedTypes?.includes(donationType)
  );

  const sortedNGOs = [...filteredNGOs]?.sort((a, b) => {
    switch (sortBy) {
      case 'distance':
        return parseFloat(a?.distance) - parseFloat(b?.distance);
      case 'capacity':
        const capacityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
        return capacityOrder?.[b?.capacity] - capacityOrder?.[a?.capacity];
      case 'rating':
        return b?.rating - a?.rating;
      default:
        return 0;
    }
  });

  const getNeedLevelColor = (level) => {
    switch (level) {
      case 'urgent': return 'text-error bg-error/10 border-error/20';
      case 'moderate': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-muted-foreground bg-muted border-border';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-headline text-foreground mb-2">
          Choose a verified organization
        </h2>
        <p className="text-muted-foreground font-body">
          We've found {filteredNGOs?.length} organizations near you that accept your donation type
        </p>
      </div>
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-surface rounded-lg border border-border">
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={16} className="text-primary" />
          <span className="text-sm font-body text-foreground">
            Showing organizations within 5 miles
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm font-body-medium text-foreground">Sort by:</span>
          <div className="flex space-x-1">
            {[
              { value: 'distance', label: 'Distance', icon: 'MapPin' },
              { value: 'capacity', label: 'Capacity', icon: 'TrendingUp' },
              { value: 'rating', label: 'Rating', icon: 'Star' }
            ]?.map((option) => (
              <Button
                key={option?.value}
                variant={sortBy === option?.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy(option?.value)}
                iconName={option?.icon}
                iconPosition="left"
                iconSize={14}
                className="text-xs"
              >
                {option?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* NGO Cards */}
      <div className="space-y-4">
        {sortedNGOs?.map((ngo) => (
          <div
            key={ngo?.id}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              selectedNGO === ngo?.id
                ? 'border-primary bg-primary/5 shadow-warm'
                : 'border-border bg-card hover:border-primary/30 hover:shadow-sm'
            }`}
            onClick={() => onNGOSelect(ngo?.id)}
          >
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Image */}
              <div className="flex-shrink-0">
                <div className="w-full lg:w-32 h-32 rounded-lg overflow-hidden">
                  <Image
                    src={ngo?.image}
                    alt={ngo?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-headline text-xl text-foreground">
                        {ngo?.name}
                      </h3>
                      {ngo?.verification?.status === 'verified' && (
                        <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 border border-success/20 rounded-full">
                          <Icon name="CheckCircle" size={14} className="text-success" />
                          <span className="text-xs font-body-medium text-success">Verified</span>
                        </div>
                      )}
                    </div>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">
                      {ngo?.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex items-center space-x-1">
                      <Icon name="MapPin" size={14} className="text-muted-foreground" />
                      <span className="text-sm font-body-medium text-foreground">{ngo?.distance}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} className="text-golden-yellow" />
                      <span className="text-sm font-body-medium text-foreground">{ngo?.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Status and Need */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className={`px-3 py-1 rounded-full border text-xs font-body-medium ${getNeedLevelColor(ngo?.needLevel)}`}>
                    {ngo?.currentNeed}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-body-medium ${ngo?.capacityColor} bg-current/10`}>
                    {ngo?.capacity} Capacity
                  </div>
                  <div className="text-xs text-muted-foreground font-body">
                    Active {ngo?.lastActive}
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2">
                  {ngo?.specialties?.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent border border-accent/20 rounded text-xs font-body"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                {/* Stats and Pickup Times */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground font-body">Total donations:</span>
                      <span className="font-body-medium text-foreground">{ngo?.totalDonations?.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground font-body">People served:</span>
                      <span className="font-body-medium text-foreground">{ngo?.peopleServed?.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-success font-body-medium">
                      {ngo?.recentImpact}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-body-medium text-foreground">Pickup Times:</div>
                    {ngo?.pickupTimes?.map((time, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <Icon name="Clock" size={14} className="text-muted-foreground" />
                        <span className="text-muted-foreground font-body">{time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {ngo?.verification?.badges?.map((badge, index) => (
                    <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-muted rounded text-xs">
                      <Icon name="Shield" size={12} className="text-muted-foreground" />
                      <span className="text-muted-foreground font-body">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedNGO === ngo?.id && (
                <div className="flex-shrink-0 flex items-center">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="Check" size={20} className="text-primary-foreground" strokeWidth={2.5} />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {filteredNGOs?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-headline text-lg text-foreground mb-2">
            No organizations found
          </h3>
          <p className="text-muted-foreground font-body">
            We couldn't find any organizations in your area that accept this donation type.
            Try expanding your search radius or contact us for assistance.
          </p>
        </div>
      )}
    </div>
  );
};

export default NGOSelector;
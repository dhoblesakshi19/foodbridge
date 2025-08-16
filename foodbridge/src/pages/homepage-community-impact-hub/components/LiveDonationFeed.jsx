import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveDonationFeed = () => {
  const [donations, setDonations] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('live-feed');
    if (element) observer?.observe(element);

    return () => observer?.disconnect();
  }, []);

  // Mock live donation data
  const mockDonations = [
    {
      id: 1,
      donor: "Green Leaf Restaurant",
      donorType: "business",
      avatar: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=100&h=100&fit=crop",
      recipient: "Downtown Community Kitchen",
      items: "45 prepared meals + fresh salads",
      location: "Capitol Hill, Seattle",
      timeAgo: "2 minutes ago",
      status: "pickup_confirmed",
      impact: "45 meals",
      isAnonymous: false,
      pickupTime: "6:30 PM today",
      volunteer: "Sarah M."
    },
    {
      id: 2,
      donor: "Anonymous Donor",
      donorType: "individual",
      avatar: null,
      recipient: "Eastside Food Bank",
      items: "Grocery surplus: bread, produce, dairy",
      location: "Bellevue, WA",
      timeAgo: "8 minutes ago",
      status: "in_transit",
      impact: "32 meals",
      isAnonymous: true,
      pickupTime: "5:45 PM today",
      volunteer: "Marcus J."
    },
    {
      id: 3,
      donor: "Sunset Grocery",
      donorType: "business",
      avatar: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop",
      recipient: "Northgate Family Services",
      items: "Fresh produce + bakery items",
      location: "Northgate, Seattle",
      timeAgo: "15 minutes ago",
      status: "delivered",
      impact: "28 meals",
      isAnonymous: false,
      pickupTime: "4:30 PM today",
      volunteer: "Elena R."
    },
    {
      id: 4,
      donor: "Community Member",
      donorType: "individual",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      recipient: "Seattle Community Kitchen",
      items: "Home-cooked meals for 20",
      location: "Queen Anne, Seattle",
      timeAgo: "22 minutes ago",
      status: "delivered",
      impact: "20 meals",
      isAnonymous: false,
      pickupTime: "3:15 PM today",
      volunteer: "David L."
    },
    {
      id: 5,
      donor: "Fresh Market Co.",
      donorType: "business",
      avatar: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop",
      recipient: "Riverside Community Kitchen",
      items: "End-of-day fresh items",
      location: "South Seattle",
      timeAgo: "35 minutes ago",
      status: "delivered",
      impact: "38 meals",
      isAnonymous: false,
      pickupTime: "2:45 PM today",
      volunteer: "Jennifer K."
    }
  ];

  useEffect(() => {
    setDonations(mockDonations);
    
    // Simulate live updates
    const interval = setInterval(() => {
      setDonations(prev => {
        const updated = [...prev];
        // Randomly update status of in-transit items
        const inTransitIndex = updated?.findIndex(d => d?.status === 'in_transit');
        if (inTransitIndex !== -1) {
          updated[inTransitIndex] = {
            ...updated?.[inTransitIndex],
            status: 'delivered',
            timeAgo: `${Math.floor(Math.random() * 5) + 1} minutes ago`
          };
        }
        return updated;
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pickup_confirmed':
        return {
          color: 'text-warning bg-warning/10 border-warning/20',
          icon: 'Clock',
          label: 'Pickup Confirmed'
        };
      case 'in_transit':
        return {
          color: 'text-primary bg-primary/10 border-primary/20',
          icon: 'Truck',
          label: 'In Transit'
        };
      case 'delivered':
        return {
          color: 'text-success bg-success/10 border-success/20',
          icon: 'CheckCircle',
          label: 'Delivered'
        };
      default:
        return {
          color: 'text-muted-foreground bg-muted border-border',
          icon: 'Circle',
          label: 'Unknown'
        };
    }
  };

  const getDonorTypeIcon = (type) => {
    return type === 'business' ? 'Building2' : 'User';
  };

  return (
    <section id="live-feed" className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <h2 className="text-3xl sm:text-4xl font-headline-bold text-foreground">
              Live Donation Feed
            </h2>
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
          </div>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Real-time updates showing the generosity and impact happening right now in our community.
          </p>
        </div>

        {/* Live Stats Bar */}
        <div className={`bg-card rounded-xl border border-border shadow-warm p-6 mb-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-headline-bold text-primary mb-1">
                {donations?.filter(d => d?.status === 'delivered')?.length}
              </div>
              <div className="text-sm text-muted-foreground font-body-medium">
                Completed Today
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-headline-bold text-warning mb-1">
                {donations?.filter(d => d?.status === 'in_transit')?.length}
              </div>
              <div className="text-sm text-muted-foreground font-body-medium">
                In Transit
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-headline-bold text-secondary mb-1">
                {donations?.filter(d => d?.status === 'pickup_confirmed')?.length}
              </div>
              <div className="text-sm text-muted-foreground font-body-medium">
                Pickup Scheduled
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-headline-bold text-accent mb-1">
                {donations?.reduce((sum, d) => sum + parseInt(d?.impact?.split(' ')?.[0]), 0)}
              </div>
              <div className="text-sm text-muted-foreground font-body-medium">
                Total Meals
              </div>
            </div>
          </div>
        </div>

        {/* Donation Feed */}
        <div className={`space-y-4 mb-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {donations?.map((donation, index) => {
            const statusConfig = getStatusConfig(donation?.status);
            
            return (
              <div 
                key={donation?.id}
                className={`bg-card rounded-xl border border-border shadow-warm p-6 hover:shadow-warm-lg transition-all duration-300 animate-slide-in-right`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-4">
                  {/* Donor Avatar */}
                  <div className="relative flex-shrink-0">
                    {donation?.isAnonymous ? (
                      <div className="w-12 h-12 bg-gradient-mesh rounded-full flex items-center justify-center">
                        <Icon name="User" size={20} color="white" strokeWidth={2} />
                      </div>
                    ) : (
                      <img 
                        src={donation?.avatar} 
                        alt={donation?.donor}
                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                      />
                    )}
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-card border-2 border-card rounded-full flex items-center justify-center">
                      <Icon 
                        name={getDonorTypeIcon(donation?.donorType)} 
                        size={12} 
                        className="text-primary" 
                        strokeWidth={2.5} 
                      />
                    </div>
                  </div>

                  {/* Donation Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-body-semibold text-foreground">
                            {donation?.donor}
                          </h4>
                          <Icon name="ArrowRight" size={14} className="text-muted-foreground" />
                          <span className="font-body-medium text-primary">
                            {donation?.recipient}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Icon name="MapPin" size={12} />
                            <span>{donation?.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Icon name="Clock" size={12} />
                            <span>{donation?.timeAgo}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Status Badge */}
                      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-body-semibold border ${statusConfig?.color}`}>
                        <Icon name={statusConfig?.icon} size={12} strokeWidth={2.5} />
                        <span>{statusConfig?.label}</span>
                      </div>
                    </div>

                    {/* Items & Impact */}
                    <div className="bg-surface/50 rounded-lg p-3 mb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-body-medium text-foreground mb-1">
                            {donation?.items}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Impact: <span className="font-body-semibold text-primary">{donation?.impact}</span>
                          </div>
                        </div>
                        <div className="text-right text-sm text-muted-foreground">
                          <div>Pickup: {donation?.pickupTime}</div>
                          <div>Volunteer: {donation?.volunteer}</div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {donation?.status === 'delivered' && (
                      <div className="flex items-center space-x-3">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          iconName="Heart"
                          iconPosition="left"
                          iconSize={14}
                          className="text-primary hover:bg-primary/5"
                        >
                          Thank Donor
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          iconName="Share2"
                          iconPosition="left"
                          iconSize={14}
                          className="text-muted-foreground hover:bg-surface"
                        >
                          Share Impact
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className={`text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gradient-mesh-subtle rounded-2xl p-8 border border-primary/10">
            <h3 className="text-2xl font-headline-bold text-foreground mb-4">
              Be Part of the Live Feed
            </h3>
            <p className="text-muted-foreground font-body mb-6 max-w-2xl mx-auto">
              Your donation could be the next one celebrating impact in our community. Join the movement of generosity happening right now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donation-portal-multi-step-flow">
                <Button 
                  variant="default" 
                  size="lg"
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={18}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-warm"
                >
                  Schedule Donation
                </Button>
              </Link>
              <Link to="/impact-dashboard-personal-community-analytics">
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="BarChart3"
                  iconPosition="left"
                  iconSize={18}
                  className="border-primary/20 text-primary hover:bg-primary/5"
                >
                  View Full Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDonationFeed;
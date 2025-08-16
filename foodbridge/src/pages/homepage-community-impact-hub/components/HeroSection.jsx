import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [impactMetrics, setImpactMetrics] = useState({
    mealsToday: 0,
    familiesWeek: 0,
    poundsWaste: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Animate counters
    const animateCounter = (target, key, duration = 2000) => {
      const start = 0;
      const increment = target / (duration / 16);
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setImpactMetrics(prev => ({
          ...prev,
          [key]: Math.floor(current)
        }));
      }, 16);
    };

    setTimeout(() => {
      animateCounter(247, 'mealsToday');
      animateCounter(89, 'familiesWeek');
      animateCounter(1834, 'poundsWaste');
    }, 500);
  }, []);

  const liveActivities = [
    {
      id: 1,
      location: "Downtown Seattle",
      type: "Restaurant Donation",
      time: "2 min ago",
      meals: 15
    },
    {
      id: 2,
      location: "Capitol Hill",
      type: "Grocery Surplus",
      time: "5 min ago",
      meals: 32
    },
    {
      id: 3,
      location: "Ballard",
      type: "Community Kitchen",
      time: "8 min ago",
      meals: 28
    }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-warm-cream via-background to-surface overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-accent rounded-full blur-2xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Hero Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Impact Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-card/80 backdrop-blur-sm rounded-xl border border-border shadow-warm">
                <div className="text-2xl sm:text-3xl font-headline-bold text-primary animate-count-up">
                  {impactMetrics?.mealsToday?.toLocaleString()}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-body-medium">
                  Meals Today
                </div>
              </div>
              <div className="text-center p-4 bg-card/80 backdrop-blur-sm rounded-xl border border-border shadow-warm">
                <div className="text-2xl sm:text-3xl font-headline-bold text-secondary animate-count-up">
                  {impactMetrics?.familiesWeek?.toLocaleString()}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-body-medium">
                  Families This Week
                </div>
              </div>
              <div className="text-center p-4 bg-card/80 backdrop-blur-sm rounded-xl border border-border shadow-warm">
                <div className="text-2xl sm:text-3xl font-headline-bold text-accent animate-count-up">
                  {impactMetrics?.poundsWaste?.toLocaleString()}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-body-medium">
                  Lbs Saved
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline-bold text-foreground leading-tight">
                Transform{' '}
                <span className="text-primary">Surplus</span>
                <br />
                into{' '}
                <span className="text-secondary">Support</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground font-body leading-relaxed max-w-xl">
                Join our community-driven platform connecting food donors with local organizations. Every donation creates ripples of positive change in your neighborhood.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/donation-portal-multi-step-flow">
                <Button 
                  variant="default" 
                  size="lg"
                  iconName="Heart"
                  iconPosition="left"
                  iconSize={20}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-warm-lg w-full sm:w-auto"
                >
                  Donate Food Now
                </Button>
              </Link>
              
              <Link to="/ngo-directory-verified-organizations">
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="Search"
                  iconPosition="left"
                  iconSize={20}
                  className="border-secondary text-secondary hover:bg-secondary/5 w-full sm:w-auto"
                >
                  Find Food Assistance
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} className="text-success" />
                <span className="text-sm font-body-medium text-foreground">Verified Organizations</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={20} className="text-primary" />
                <span className="text-sm font-body-medium text-foreground">Real-time Tracking</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} className="text-secondary" />
                <span className="text-sm font-body-medium text-foreground">Community Driven</span>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Map & Live Feed */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Interactive Map */}
            <div className="bg-card rounded-2xl border border-border shadow-warm-lg overflow-hidden">
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-lg text-foreground">Live Donation Activity</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span className="text-sm font-body text-muted-foreground">Live</span>
                  </div>
                </div>
              </div>
              
              <div className="relative h-64 bg-surface">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Seattle Community Impact Map"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=47.6062,-122.3321&z=12&output=embed"
                  className="border-0"
                />
                
                {/* Activity Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-body-medium animate-pulse">
                    3 active donations
                  </div>
                </div>
              </div>
            </div>

            {/* Live Activity Feed */}
            <div className="bg-card rounded-2xl border border-border shadow-warm-lg">
              <div className="p-4 border-b border-border">
                <h3 className="font-headline text-lg text-foreground">Recent Activity</h3>
              </div>
              
              <div className="p-4 space-y-3">
                {liveActivities?.map((activity, index) => (
                  <div 
                    key={activity?.id}
                    className={`flex items-center justify-between p-3 bg-surface/50 rounded-lg transition-all duration-300 animate-slide-in-right`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-mesh rounded-lg flex items-center justify-center">
                        <Icon name="MapPin" size={16} color="white" />
                      </div>
                      <div>
                        <div className="font-body-medium text-foreground text-sm">
                          {activity?.location}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {activity?.type} • {activity?.time}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-body-semibold text-primary text-sm">
                        +{activity?.meals} meals
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-border">
                <Link to="/impact-dashboard-personal-community-analytics">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    iconName="ArrowRight"
                    iconPosition="right"
                    iconSize={16}
                    fullWidth
                    className="text-primary hover:bg-primary/5"
                  >
                    View Full Impact Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunityImpactDashboard = () => {
  const [activeTab, setActiveTab] = useState('weekly');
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

    const element = document.getElementById('community-impact');
    if (element) observer?.observe(element);

    return () => observer?.disconnect();
  }, []);

  const weeklyStats = {
    mealsServed: 1247,
    familiesHelped: 89,
    volunteersActive: 34,
    organizationsPartnered: 12,
    wasteReduced: 2834,
    co2Saved: 1.2
  };

  const transformationStories = [
    {
      id: 1,
      title: "Riverside Community Kitchen",
      before: "Serving 50 meals/week",
      after: "Now serving 180 meals/week",
      impact: "+260% increase",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop",
      description: "Through consistent donations from local restaurants, this community kitchen tripled their capacity to serve families in need."
    },
    {
      id: 2,
      title: "Green Valley Food Bank",
      before: "Limited fresh produce",
      after: "Daily fresh donations",
      impact: "100% fresh food access",
      image: "https://images.pexels.com/photos/6995247/pexels-photo-6995247.jpeg?w=400&h=300&fit=crop",
      description: "Partnerships with grocery stores now provide daily fresh produce, improving nutrition for 200+ families."
    },
    {
      id: 3,
      title: "Downtown Shelter Network",
      before: "Inconsistent meal supply",
      after: "Reliable daily meals",
      impact: "365 days covered",
      image: "https://images.pixabay.com/photo/2017/08/10/14/09/restaurant-2623071_1280.jpg?w=400&h=300&fit=crop",
      description: "Coordinated donations ensure no one goes hungry, with backup systems for emergency situations."
    }
  ];

  const volunteerSpotlights = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Pickup Coordinator",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      impact: "Coordinated 150+ pickups",
      quote: "Every pickup feels like a small victory for our community."
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "Restaurant Liaison",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      impact: "Connected 25 restaurants",
      quote: "Building bridges between businesses and those in need."
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Community Organizer",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      impact: "Organized 12 events",
      quote: "Community comes together when we focus on shared values."
    }
  ];

  const environmentalImpact = [
    {
      metric: "CO₂ Emissions Saved",
      value: "1.2 tons",
      icon: "Leaf",
      description: "Equivalent to planting 15 trees"
    },
    {
      metric: "Water Conserved",
      value: "8,400 gal",
      icon: "Droplets",
      description: "Enough for 280 showers"
    },
    {
      metric: "Landfill Diverted",
      value: "2,834 lbs",
      icon: "Recycle",
      description: "Reducing methane emissions"
    }
  ];

  return (
    <section id="community-impact" className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-headline-bold text-foreground mb-4">
            Community Impact Dashboard
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Real transformation happening in our community through collective action and shared compassion.
          </p>
        </div>

        {/* Weekly Impact Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-card rounded-xl p-4 border border-border shadow-warm text-center">
            <div className="text-2xl font-headline-bold text-primary mb-1">
              {weeklyStats?.mealsServed?.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground font-body-medium">
              Meals Served
            </div>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border shadow-warm text-center">
            <div className="text-2xl font-headline-bold text-secondary mb-1">
              {weeklyStats?.familiesHelped}
            </div>
            <div className="text-xs text-muted-foreground font-body-medium">
              Families Helped
            </div>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border shadow-warm text-center">
            <div className="text-2xl font-headline-bold text-accent mb-1">
              {weeklyStats?.volunteersActive}
            </div>
            <div className="text-xs text-muted-foreground font-body-medium">
              Active Volunteers
            </div>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border shadow-warm text-center">
            <div className="text-2xl font-headline-bold text-success mb-1">
              {weeklyStats?.organizationsPartnered}
            </div>
            <div className="text-xs text-muted-foreground font-body-medium">
              Partner NGOs
            </div>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border shadow-warm text-center">
            <div className="text-2xl font-headline-bold text-warning mb-1">
              {weeklyStats?.wasteReduced?.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground font-body-medium">
              Lbs Waste Saved
            </div>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border shadow-warm text-center">
            <div className="text-2xl font-headline-bold text-energetic-orange mb-1">
              {weeklyStats?.co2Saved}T
            </div>
            <div className="text-xs text-muted-foreground font-body-medium">
              CO₂ Saved
            </div>
          </div>
        </div>

        {/* Transformation Stories */}
        <div className={`mb-12 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-headline-bold text-foreground">
              Transformation Stories
            </h3>
            <Link to="/community-stories-transformation-narratives">
              <Button 
                variant="outline" 
                size="sm"
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={16}
                className="border-primary/20 text-primary hover:bg-primary/5"
              >
                View All Stories
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transformationStories?.map((story, index) => (
              <div 
                key={story?.id}
                className={`bg-card rounded-xl border border-border shadow-warm overflow-hidden hover:shadow-warm-lg transition-all duration-300 animate-slide-in-right`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={story?.image} 
                    alt={story?.title}
                    className="w-full h-full object-cover filter-warm"
                  />
                  <div className="absolute top-4 right-4 bg-success text-success-foreground px-3 py-1 rounded-full text-xs font-body-semibold">
                    {story?.impact}
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="font-headline text-lg text-foreground mb-3">
                    {story?.title}
                  </h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Before:</span>
                      <span className="font-body-medium text-foreground">{story?.before}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">After:</span>
                      <span className="font-body-medium text-primary">{story?.after}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {story?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environmental Impact */}
        <div className={`mb-12 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl font-headline-bold text-foreground mb-8 text-center">
            Environmental Impact
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {environmentalImpact?.map((item, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 border border-border shadow-warm text-center hover:shadow-warm-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-mesh rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={item?.icon} size={24} color="white" strokeWidth={2} />
                </div>
                
                <div className="text-2xl font-headline-bold text-foreground mb-2">
                  {item?.value}
                </div>
                
                <div className="font-body-semibold text-foreground mb-2">
                  {item?.metric}
                </div>
                
                <div className="text-sm text-muted-foreground font-body">
                  {item?.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Volunteer Spotlights */}
        <div className={`transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl font-headline-bold text-foreground mb-8 text-center">
            Volunteer Spotlights
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {volunteerSpotlights?.map((volunteer, index) => (
              <div 
                key={volunteer?.id}
                className="bg-card rounded-xl p-6 border border-border shadow-warm text-center hover:shadow-warm-lg transition-all duration-300"
              >
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <img 
                    src={volunteer?.avatar} 
                    alt={volunteer?.name}
                    className="w-full h-full rounded-full object-cover border-4 border-primary/20"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Heart" size={12} color="white" strokeWidth={3} />
                  </div>
                </div>
                
                <h4 className="font-headline text-lg text-foreground mb-1">
                  {volunteer?.name}
                </h4>
                
                <div className="text-sm text-primary font-body-medium mb-2">
                  {volunteer?.role}
                </div>
                
                <div className="text-sm text-muted-foreground font-body-semibold mb-3">
                  {volunteer?.impact}
                </div>
                
                <blockquote className="text-sm text-foreground font-body italic">
                  "{volunteer?.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityImpactDashboard;
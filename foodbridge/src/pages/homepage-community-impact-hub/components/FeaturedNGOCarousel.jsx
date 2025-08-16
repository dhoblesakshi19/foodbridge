import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedNGOCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const featuredNGOs = [
    {
      id: 1,
      name: "Seattle Community Kitchen",
      verified: true,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&h=400&fit=crop",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop&crop=face",
      description: "Serving nutritious meals to families in need across downtown Seattle. Our community kitchen operates 7 days a week, providing not just food but a welcoming space for connection.",
      currentNeeds: [
        { item: "Fresh Vegetables", urgency: "high", quantity: "50 lbs" },
        { item: "Prepared Meals", urgency: "medium", quantity: "30 servings" },
        { item: "Dairy Products", urgency: "low", quantity: "20 items" }
      ],
      stats: {
        mealsServed: 2847,
        familiesHelped: 156,
        volunteersActive: 23
      },
      successStory: "Last month, we served 2,847 meals to 156 families, including 89 children. Our partnership with local restaurants has increased our capacity by 40%.",
      contact: {
        phone: "(206) 555-0123",
        email: "contact@seattlekitchen.org",
        address: "123 Community St, Seattle, WA"
      }
    },
    {
      id: 2,
      name: "Eastside Food Bank",
      verified: true,
      rating: 4.8,
      image: "https://images.pexels.com/photos/6995247/pexels-photo-6995247.jpeg?w=600&h=400&fit=crop",
      logo: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?w=80&h=80&fit=crop",
      description: "Providing fresh produce and pantry staples to families across the Eastside. We focus on nutrition education and sustainable food access for long-term community health.",
      currentNeeds: [
        { item: "Canned Goods", urgency: "high", quantity: "100 items" },
        { item: "Fresh Fruit", urgency: "high", quantity: "40 lbs" },
        { item: "Bread & Bakery", urgency: "medium", quantity: "25 loaves" }
      ],
      stats: {
        mealsServed: 3421,
        familiesHelped: 203,
        volunteersActive: 31
      },
      successStory: "Through our mobile pantry program, we've reached 203 families this month, including seniors and families with young children who face transportation barriers.",
      contact: {
        phone: "(425) 555-0156",
        email: "info@eastsidebank.org",
        address: "456 Eastside Ave, Bellevue, WA"
      }
    },
    {
      id: 3,
      name: "Northgate Family Services",
      verified: true,
      rating: 4.7,
      image: "https://images.pixabay.com/photo/2017/08/10/14/09/restaurant-2623071_1280.jpg?w=600&h=400&fit=crop",
      logo: "https://images.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg?w=80&h=80&fit=crop",
      description: "Comprehensive family support including emergency food assistance, nutrition education, and community programs. We believe in addressing root causes of food insecurity.",
      currentNeeds: [
        { item: "Baby Formula", urgency: "high", quantity: "15 containers" },
        { item: "Frozen Meals", urgency: "medium", quantity: "40 meals" },
        { item: "Snack Items", urgency: "low", quantity: "60 packages" }
      ],
      stats: {
        mealsServed: 1923,
        familiesHelped: 98,
        volunteersActive: 18
      },
      successStory: "Our family-centered approach has helped 98 families this month, with 85% reporting improved food security and 70% participating in our nutrition education programs.",
      contact: {
        phone: "(206) 555-0189",
        email: "help@northgatefs.org",
        address: "789 Northgate Blvd, Seattle, WA"
      }
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredNGOs?.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, featuredNGOs?.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredNGOs?.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredNGOs?.length) % featuredNGOs?.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const currentNGO = featuredNGOs?.[currentSlide];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-headline-bold text-foreground mb-4">
            Featured Partner Organizations
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Meet our verified local organizations making real impact in the community. Each partnership creates lasting change.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Carousel */}
          <div className="bg-card rounded-2xl border border-border shadow-warm-lg overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left Column - Image & Basic Info */}
              <div className="relative">
                <div className="relative h-64 lg:h-full overflow-hidden">
                  <img 
                    src={currentNGO?.image} 
                    alt={currentNGO?.name}
                    className="w-full h-full object-cover filter-warm transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Verification Badge */}
                  <div className="absolute top-4 left-4 flex items-center space-x-2 bg-success/90 text-success-foreground px-3 py-1 rounded-full">
                    <Icon name="Shield" size={14} strokeWidth={2.5} />
                    <span className="text-xs font-body-semibold">Verified</span>
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute top-4 right-4 flex items-center space-x-1 bg-card/90 px-3 py-1 rounded-full">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span className="text-xs font-body-semibold text-foreground">{currentNGO?.rating}</span>
                  </div>
                </div>
                
                {/* Organization Header */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center space-x-4 mb-2">
                    <img 
                      src={currentNGO?.logo} 
                      alt={`${currentNGO?.name} logo`}
                      className="w-12 h-12 rounded-full border-2 border-white/20"
                    />
                    <div>
                      <h3 className="text-xl font-headline-bold">{currentNGO?.name}</h3>
                      <div className="flex items-center space-x-4 text-sm opacity-90">
                        <span>{currentNGO?.stats?.familiesHelped} families helped</span>
                        <span>{currentNGO?.stats?.volunteersActive} volunteers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Details & Actions */}
              <div className="p-6 lg:p-8 space-y-6">
                {/* Description */}
                <div>
                  <p className="text-foreground font-body leading-relaxed">
                    {currentNGO?.description}
                  </p>
                </div>

                {/* Current Needs */}
                <div>
                  <h4 className="font-headline text-lg text-foreground mb-4">Current Needs</h4>
                  <div className="space-y-3">
                    {currentNGO?.currentNeeds?.map((need, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`px-2 py-1 rounded-full text-xs font-body-semibold border ${getUrgencyColor(need?.urgency)}`}>
                            {need?.urgency}
                          </div>
                          <span className="font-body-medium text-foreground">{need?.item}</span>
                        </div>
                        <span className="text-sm text-muted-foreground font-body">{need?.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Success Story */}
                <div className="bg-primary/5 border border-primary/10 rounded-lg p-4">
                  <h5 className="font-body-semibold text-foreground mb-2">This Month's Impact</h5>
                  <p className="text-sm text-foreground font-body leading-relaxed">
                    {currentNGO?.successStory}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/donation-portal-multi-step-flow" className="flex-1">
                    <Button 
                      variant="default" 
                      size="default"
                      iconName="Heart"
                      iconPosition="left"
                      iconSize={18}
                      fullWidth
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Donate Now
                    </Button>
                  </Link>
                  
                  <Link to="/ngo-directory-verified-organizations" className="flex-1">
                    <Button 
                      variant="outline" 
                      size="default"
                      iconName="ExternalLink"
                      iconPosition="right"
                      iconSize={18}
                      fullWidth
                      className="border-primary/20 text-primary hover:bg-primary/5"
                    >
                      View Profile
                    </Button>
                  </Link>
                </div>

                {/* Contact Info */}
                <div className="pt-4 border-t border-border">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <Icon name="Phone" size={14} className="text-muted-foreground" />
                      <span className="text-foreground font-body">{currentNGO?.contact?.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Mail" size={14} className="text-muted-foreground" />
                      <span className="text-foreground font-body">{currentNGO?.contact?.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6">
            {/* Previous/Next Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-surface transition-colors"
              >
                <Icon name="ChevronLeft" size={20} className="text-foreground" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-surface transition-colors"
              >
                <Icon name="ChevronRight" size={20} className="text-foreground" />
              </button>
            </div>

            {/* Slide Indicators */}
            <div className="flex items-center space-x-2">
              {featuredNGOs?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-primary scale-110' :'bg-border hover:bg-muted-foreground'
                  }`}
                />
              ))}
            </div>

            {/* View All Button */}
            <Link to="/ngo-directory-verified-organizations">
              <Button 
                variant="ghost" 
                size="sm"
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={16}
                className="text-primary hover:bg-primary/5"
              >
                View All Organizations
              </Button>
            </Link>
          </div>

          {/* Auto-play Indicator */}
          <div className="flex items-center justify-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon name={isAutoPlaying ? "Pause" : "Play"} size={14} />
              <span className="font-body">{isAutoPlaying ? "Auto-playing" : "Paused"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedNGOCarousel;
import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedNGOs = ({ cityData }) => {
  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            Featured Local NGOs
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Verified organizations making the biggest impact in {cityData?.name} communities
          </p>
        </div>

        {/* Hero NGO */}
        <div className="bg-card rounded-2xl overflow-hidden shadow-warm-lg mb-12">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative h-80 lg:h-auto">
              <Image
                src={cityData?.heroNGO?.image}
                alt={cityData?.heroNGO?.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-body-medium">
                NGO of the Month
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={20} color="var(--color-primary)" strokeWidth={2} />
                  <span className="font-body-medium text-sm text-foreground">
                    Verified Partner
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Icon name={cityData?.heroNGO?.icon} size={24} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-headline text-2xl font-bold text-foreground">
                    {cityData?.heroNGO?.name}
                  </h3>
                  <p className="text-primary font-body-medium text-sm">
                    {cityData?.heroNGO?.focus}
                  </p>
                </div>
              </div>
              
              <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                {cityData?.heroNGO?.description}
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                {cityData?.heroNGO?.stats?.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-headline font-bold text-foreground">
                      {stat?.value}
                    </div>
                    <div className="text-muted-foreground font-body text-xs">
                      {stat?.label}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="default"
                  iconName="Heart"
                  iconPosition="left"
                  className="flex-1"
                >
                  Donate Now
                </Button>
                <Button
                  variant="outline"
                  iconName="ExternalLink"
                  iconPosition="right"
                  className="flex-1"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* NGO Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cityData?.featuredNGOs?.map((ngo, index) => (
            <div key={index} className="bg-card rounded-xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth group">
              <div className="relative h-48">
                <Image
                  src={ngo?.image}
                  alt={ngo?.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <Icon name={ngo?.icon} size={16} color="white" strokeWidth={2.5} />
                      </div>
                      <span className="text-white font-body-medium text-sm">
                        {ngo?.category}
                      </span>
                    </div>
                    {ngo?.isVerified && (
                      <div className="bg-success text-white px-2 py-1 rounded-full text-xs font-body-medium">
                        Verified
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="font-headline text-lg font-bold text-foreground mb-2">
                  {ngo?.name}
                </h4>
                <p className="text-muted-foreground font-body text-sm mb-4 line-clamp-2">
                  {ngo?.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-xl font-headline font-bold text-primary">
                      {ngo?.mealsServed}
                    </div>
                    <div className="text-muted-foreground font-body text-xs">
                      Meals This Month
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-headline font-bold text-secondary">
                      {ngo?.familiesHelped}
                    </div>
                    <div className="text-muted-foreground font-body text-xs">
                      Families Helped
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                    <span className="text-muted-foreground font-body text-sm">
                      {ngo?.location}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={14}
                        color={i < ngo?.rating ? "var(--color-warning)" : "var(--color-muted)"}
                        strokeWidth={2}
                        className={i < ngo?.rating ? "fill-current" : ""}
                      />
                    ))}
                    <span className="text-muted-foreground font-body text-xs ml-1">
                      ({ngo?.reviews})
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Heart"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Support
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Info"
                    className="px-3"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All NGOs */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            iconName="ArrowRight"
            iconPosition="right"
            className="border-primary text-primary hover:bg-primary/5"
          >
            View All {cityData?.totalNGOs} NGOs in {cityData?.name}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedNGOs;
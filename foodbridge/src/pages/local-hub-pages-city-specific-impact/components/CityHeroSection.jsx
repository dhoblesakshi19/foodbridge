import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CityHeroSection = ({ cityData, onEmergencyResponse }) => {
  return (
    <div className="relative bg-gradient-mesh min-h-[500px] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Icon name="MapPin" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="font-headline text-4xl lg:text-5xl font-bold">
                  {cityData?.name}
                </h1>
                <p className="text-white/80 font-body text-lg">
                  {cityData?.state} • Population {cityData?.population}
                </p>
              </div>
            </div>

            <p className="text-xl text-white/90 font-body mb-8 leading-relaxed">
              {cityData?.description}
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {cityData?.quickStats?.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-headline font-bold text-white mb-1">
                    {stat?.value}
                  </div>
                  <div className="text-white/80 font-body text-sm">
                    {stat?.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                iconName="Heart"
                iconPosition="left"
                className="bg-white text-primary hover:bg-white/90 shadow-warm"
              >
                Donate in {cityData?.name}
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Users"
                iconPosition="left"
                className="border-white text-white hover:bg-white/10"
              >
                Find Local NGOs
              </Button>
              {cityData?.hasEmergencyNeed && (
                <Button
                  variant="default"
                  size="lg"
                  iconName="AlertTriangle"
                  iconPosition="left"
                  onClick={onEmergencyResponse}
                  className="bg-error text-white hover:bg-error/90 animate-pulse-gentle"
                >
                  Emergency Response
                </Button>
              )}
            </div>
          </div>

          {/* City Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-warm-lg">
              <Image
                src={cityData?.heroImage}
                alt={`${cityData?.name} community impact`}
                className="w-full h-80 object-cover filter-warm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Impact Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-warm-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
                  <Icon name="TrendingUp" size={20} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="font-headline text-lg font-bold text-foreground">
                    +{cityData?.monthlyGrowth}%
                  </div>
                  <div className="text-muted-foreground font-body text-sm">
                    Impact Growth
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CityHeroSection;
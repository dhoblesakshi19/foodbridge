import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LocalPartnerships = ({ cityData }) => {
  return (
    <div className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            Community Partnerships
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Local leaders, businesses, and organizations making food redistribution possible in {cityData?.name}
          </p>
        </div>

        {/* Government Partners */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Building" size={20} color="white" strokeWidth={2.5} />
            </div>
            <h3 className="font-headline text-2xl font-bold text-foreground">
              Government Support
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cityData?.governmentPartners?.map((partner, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-warm hover:shadow-warm-lg transition-smooth">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name={partner?.icon} size={24} color="var(--color-primary)" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-headline text-lg font-bold text-foreground mb-2">
                      {partner?.name}
                    </h4>
                    <p className="text-muted-foreground font-body text-sm mb-3">
                      {partner?.role}
                    </p>
                    <div className="flex items-center space-x-2 text-success">
                      <Icon name="CheckCircle" size={16} strokeWidth={2} />
                      <span className="font-body-medium text-sm">
                        {partner?.contribution}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Partners */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <Icon name="Store" size={20} color="white" strokeWidth={2.5} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-foreground">
                Business Partners
              </h3>
            </div>
            <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
              Join Partnership
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Featured Business */}
            <div className="bg-card rounded-xl overflow-hidden shadow-warm">
              <div className="relative h-48">
                <Image
                  src={cityData?.featuredBusiness?.image}
                  alt={cityData?.featuredBusiness?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-success text-white px-3 py-1 rounded-full text-xs font-body-medium">
                  Partner of the Month
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-headline text-xl font-bold text-foreground mb-2">
                  {cityData?.featuredBusiness?.name}
                </h4>
                <p className="text-muted-foreground font-body text-sm mb-4">
                  {cityData?.featuredBusiness?.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-headline font-bold text-primary">
                      {cityData?.featuredBusiness?.mealsProvided}
                    </div>
                    <div className="text-muted-foreground font-body text-xs">
                      Meals Provided
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-headline font-bold text-secondary">
                      {cityData?.featuredBusiness?.yearsActive}
                    </div>
                    <div className="text-muted-foreground font-body text-xs">
                      Years Active
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-success">
                  <Icon name="Award" size={16} strokeWidth={2} />
                  <span className="font-body-medium text-sm">
                    {cityData?.featuredBusiness?.achievement}
                  </span>
                </div>
              </div>
            </div>

            {/* Business List */}
            <div className="space-y-4">
              {cityData?.businessPartners?.map((business, index) => (
                <div key={index} className="bg-card rounded-xl p-4 shadow-warm flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-mesh rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={business?.icon} size={20} color="white" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-headline text-sm font-bold text-foreground">
                      {business?.name}
                    </h5>
                    <p className="text-muted-foreground font-body text-xs">
                      {business?.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-headline font-bold text-primary">
                      {business?.donations}
                    </div>
                    <div className="text-muted-foreground font-body text-xs">
                      This Month
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community Leaders */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} color="white" strokeWidth={2.5} />
            </div>
            <h3 className="font-headline text-2xl font-bold text-foreground">
              Community Leaders
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cityData?.communityLeaders?.map((leader, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-warm text-center hover:shadow-warm-lg transition-smooth">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <Image
                    src={leader?.avatar}
                    alt={leader?.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle" size={14} color="white" strokeWidth={2.5} />
                  </div>
                </div>
                <h4 className="font-headline text-lg font-bold text-foreground mb-1">
                  {leader?.name}
                </h4>
                <p className="text-primary font-body-medium text-sm mb-3">
                  {leader?.role}
                </p>
                <p className="text-muted-foreground font-body text-sm mb-4 italic">
                  "{leader?.quote}"
                </p>
                <div className="flex items-center justify-center space-x-2 text-success">
                  <Icon name="Heart" size={16} strokeWidth={2} />
                  <span className="font-body-medium text-sm">
                    {leader?.contribution}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalPartnerships;
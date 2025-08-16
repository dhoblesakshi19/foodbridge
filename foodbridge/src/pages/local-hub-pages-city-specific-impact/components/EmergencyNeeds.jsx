import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyNeeds = ({ cityData, onEmergencyResponse }) => {
  const [selectedNeed, setSelectedNeed] = useState(null);

  const urgencyColors = {
    critical: 'bg-error text-white',
    high: 'bg-warning text-white',
    medium: 'bg-accent text-white'
  };

  const urgencyIcons = {
    critical: 'AlertTriangle',
    high: 'Clock',
    medium: 'Info'
  };

  return (
    <div className="bg-error/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-error rounded-xl flex items-center justify-center animate-pulse-gentle">
              <Icon name="AlertTriangle" size={24} color="white" strokeWidth={2.5} />
            </div>
            <h2 className="font-headline text-3xl font-bold text-foreground">
              Emergency Needs
            </h2>
          </div>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Urgent food assistance requests from verified organizations in {cityData?.name}
          </p>
        </div>

        {/* Active Emergency Banner */}
        {cityData?.hasActiveEmergency && (
          <div className="bg-error text-white rounded-xl p-6 mb-8 animate-pulse-gentle">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Icon name="Siren" size={24} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold mb-1">
                    Active Emergency Response
                  </h3>
                  <p className="text-white/90 font-body">
                    {cityData?.activeEmergency?.description}
                  </p>
                </div>
              </div>
              <Button
                variant="default"
                size="lg"
                iconName="Heart"
                iconPosition="left"
                onClick={() => onEmergencyResponse(cityData?.activeEmergency)}
                className="bg-white text-error hover:bg-white/90"
              >
                Respond Now
              </Button>
            </div>
          </div>
        )}

        {/* Emergency Needs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cityData?.emergencyNeeds?.map((need, index) => (
            <div key={index} className="bg-card rounded-xl p-6 shadow-warm hover:shadow-warm-lg transition-smooth border-l-4 border-error">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-full text-xs font-body-medium ${urgencyColors?.[need?.urgency]}`}>
                    <div className="flex items-center space-x-1">
                      <Icon name={urgencyIcons?.[need?.urgency]} size={12} strokeWidth={2} />
                      <span>{need?.urgency?.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="text-muted-foreground font-body text-sm">
                    {need?.timeAgo}
                  </div>
                </div>
              </div>

              <h4 className="font-headline text-lg font-bold text-foreground mb-2">
                {need?.title}
              </h4>
              <p className="text-muted-foreground font-body text-sm mb-4">
                {need?.description}
              </p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-body text-sm">
                    People Affected:
                  </span>
                  <span className="font-body-medium text-foreground">
                    {need?.peopleAffected}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-body text-sm">
                    Meals Needed:
                  </span>
                  <span className="font-body-medium text-foreground">
                    {need?.mealsNeeded}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-body text-sm">
                    Location:
                  </span>
                  <span className="font-body-medium text-foreground">
                    {need?.location}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-body text-sm">
                    Response Progress
                  </span>
                  <span className="font-body-medium text-foreground">
                    {need?.progress}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary rounded-full h-2 transition-all duration-500"
                    style={{ width: `${need?.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Building2" size={16} color="var(--color-muted-foreground)" strokeWidth={2} />
                  <span className="text-muted-foreground font-body text-sm">
                    {need?.organization}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={16} color="var(--color-success)" strokeWidth={2} />
                  <span className="text-success font-body text-sm">Verified</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  iconName="Heart"
                  iconPosition="left"
                  onClick={() => onEmergencyResponse(need)}
                  className="flex-1 bg-error hover:bg-error/90"
                >
                  Help Now
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Share"
                  className="px-3"
                  onClick={() => setSelectedNeed(need)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Response Stats */}
        <div className="bg-card rounded-xl p-8 shadow-warm">
          <div className="text-center mb-6">
            <h3 className="font-headline text-xl font-bold text-foreground mb-2">
              Emergency Response Impact
            </h3>
            <p className="text-muted-foreground font-body">
              Community response to urgent needs in the last 30 days
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cityData?.emergencyStats?.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${stat?.bgColor} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <Icon name={stat?.icon} size={24} color="white" strokeWidth={2.5} />
                </div>
                <div className="text-2xl font-headline font-bold text-foreground mb-1">
                  {stat?.value}
                </div>
                <div className="text-muted-foreground font-body text-sm">
                  {stat?.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Share Modal */}
        {selectedNeed && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card rounded-xl p-6 max-w-md w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-headline text-lg font-bold text-foreground">
                  Share Emergency Need
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => setSelectedNeed(null)}
                />
              </div>
              
              <p className="text-muted-foreground font-body text-sm mb-6">
                Help spread awareness about this urgent need in your community
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" iconName="Facebook" iconPosition="left" size="sm">
                  Facebook
                </Button>
                <Button variant="outline" iconName="Twitter" iconPosition="left" size="sm">
                  Twitter
                </Button>
                <Button variant="outline" iconName="MessageCircle" iconPosition="left" size="sm">
                  WhatsApp
                </Button>
                <Button variant="outline" iconName="Copy" iconPosition="left" size="sm">
                  Copy Link
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyNeeds;
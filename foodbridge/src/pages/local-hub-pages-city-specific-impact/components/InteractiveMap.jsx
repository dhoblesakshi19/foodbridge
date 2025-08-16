import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveMap = ({ cityData }) => {
  const [activeLayer, setActiveLayer] = useState('donations');
  const [selectedArea, setSelectedArea] = useState(null);

  const mapLayers = [
    { id: 'donations', label: 'Donation Density', icon: 'Heart', color: 'bg-primary' },
    { id: 'pickups', label: 'Pickup Routes', icon: 'Truck', color: 'bg-secondary' },
    { id: 'volunteers', label: 'Volunteer Coverage', icon: 'Users', color: 'bg-accent' },
    { id: 'ngos', label: 'NGO Locations', icon: 'Building2', color: 'bg-success' }
  ];

  return (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            Live Community Map
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Interactive visualization of food redistribution activity across {cityData?.name}
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Map Controls */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl p-6 shadow-warm sticky top-24">
              <h3 className="font-headline text-lg font-bold text-foreground mb-4">
                Map Layers
              </h3>
              
              <div className="space-y-3 mb-6">
                {mapLayers?.map((layer) => (
                  <button
                    key={layer?.id}
                    onClick={() => setActiveLayer(layer?.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-smooth ${
                      activeLayer === layer?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-surface text-foreground'
                    }`}
                  >
                    <div className={`w-8 h-8 ${layer?.color} rounded-lg flex items-center justify-center`}>
                      <Icon name={layer?.icon} size={16} color="white" strokeWidth={2} />
                    </div>
                    <span className="font-body-medium text-sm">{layer?.label}</span>
                  </button>
                ))}
              </div>

              {/* Real-time Activity */}
              <div className="border-t border-border pt-4">
                <h4 className="font-headline text-sm font-bold text-foreground mb-3">
                  Live Activity
                </h4>
                <div className="space-y-3">
                  {cityData?.liveActivity?.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 ${activity?.color} rounded-full mt-2 animate-pulse`}></div>
                      <div>
                        <div className="font-body text-xs text-foreground">
                          {activity?.action}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {activity?.location} • {activity?.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-xl overflow-hidden shadow-warm">
              <div className="h-96 relative">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title={`${cityData?.name} Food Distribution Map`}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${cityData?.coordinates?.lat},${cityData?.coordinates?.lng}&z=12&output=embed`}
                  className="w-full h-full"
                ></iframe>
                
                {/* Map Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Activity Indicators */}
                  {cityData?.mapMarkers?.map((marker, index) => (
                    <div
                      key={index}
                      className={`absolute w-4 h-4 ${marker?.color} rounded-full animate-ping pointer-events-auto cursor-pointer`}
                      style={{
                        left: `${marker?.x}%`,
                        top: `${marker?.y}%`
                      }}
                      onClick={() => setSelectedArea(marker)}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Map Stats */}
              <div className="p-6 bg-surface">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {cityData?.mapStats?.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-headline font-bold text-foreground">
                        {stat?.value}
                      </div>
                      <div className="text-muted-foreground font-body text-sm">
                        {stat?.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Area Details */}
            {selectedArea && (
              <div className="mt-6 bg-card rounded-xl p-6 shadow-warm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-headline text-lg font-bold text-foreground">
                    {selectedArea?.name}
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    onClick={() => setSelectedArea(null)}
                  />
                </div>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-xl font-headline font-bold text-primary">
                      {selectedArea?.donations}
                    </div>
                    <div className="text-muted-foreground font-body text-sm">
                      Weekly Donations
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-headline font-bold text-secondary">
                      {selectedArea?.volunteers}
                    </div>
                    <div className="text-muted-foreground font-body text-sm">
                      Active Volunteers
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-headline font-bold text-success">
                      {selectedArea?.ngos}
                    </div>
                    <div className="text-muted-foreground font-body text-sm">
                      Partner NGOs
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
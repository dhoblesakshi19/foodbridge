import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const ConfirmationScreen = ({ 
  donationType, 
  quantity, 
  selectedNGO, 
  selectedDate, 
  selectedTime, 
  photos,
  onShare,
  onNewDonation 
}) => {
  const [isSharing, setIsSharing] = useState(false);

  // Mock NGO data
  const ngoData = {
    'ngo-1': {
      name: 'City Harvest Food Bank',
      contact: '(555) 123-4567',
      email: 'donations@cityharvest.org',
      address: '123 Community Street, New York, NY 10001'
    },
    'ngo-2': {
      name: 'Community Kitchen Network',
      contact: '(555) 234-5678',
      email: 'help@communitykitchen.org',
      address: '456 Service Avenue, New York, NY 10002'
    },
    'ngo-3': {
      name: 'Fresh Start Family Center',
      contact: '(555) 345-6789',
      email: 'donations@freshstartfc.org',
      address: '789 Family Lane, New York, NY 10003'
    }
  };

  const currentNGO = ngoData?.[selectedNGO] || ngoData?.['ngo-1'];

  // Calculate impact metrics
  const calculateImpact = () => {
    let baseMultiplier = 1;
    
    if (quantity && quantity?.includes('-')) {
      const range = quantity?.split('-')?.map(n => parseInt(n));
      baseMultiplier = (range?.[0] + range?.[1]) / 2;
    } else if (quantity && quantity?.includes('+')) {
      baseMultiplier = parseInt(quantity?.replace('+', '')) * 1.5;
    } else if (quantity) {
      baseMultiplier = parseInt(quantity) || 1;
    }

    switch (donationType) {
      case 'prepared-food':
        return {
          meals: Math.round(baseMultiplier * 1.0),
          people: Math.round(baseMultiplier * 0.8),
          waste: Math.round(baseMultiplier * 1.2),
          co2: Math.round(baseMultiplier * 0.7)
        };
      case 'groceries':
        return {
          meals: Math.round(baseMultiplier * 2.5),
          people: Math.round(baseMultiplier * 1.5),
          waste: Math.round(baseMultiplier * 2.0),
          co2: Math.round(baseMultiplier * 1.2)
        };
      case 'catering-surplus':
        return {
          meals: Math.round(baseMultiplier * 1.2),
          people: Math.round(baseMultiplier * 1.0),
          waste: Math.round(baseMultiplier * 1.8),
          co2: Math.round(baseMultiplier * 1.0)
        };
      default:
        return { meals: 0, people: 0, waste: 0, co2: 0 };
    }
  };

  const impact = calculateImpact();
  const confirmationNumber = `FB${Date.now()?.toString()?.slice(-8)}`;

  const formatDonationType = (type) => {
    return type?.split('-')?.map(word => 
      word?.charAt(0)?.toUpperCase() + word?.slice(1)
    )?.join(' ');
  };

  const formatDate = (dateString) => {
    return new Date(dateString + 'T00:00:00')?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleShare = async (platform) => {
    setIsSharing(true);
    
    const shareText = `I just donated ${quantity} ${formatDonationType(donationType)?.toLowerCase()} through FoodBridge! 🍽️ This will provide ${impact?.meals} meals and help ${impact?.people} people in our community. Join me in fighting food waste and hunger! #FoodBridge #CommunityImpact`;
    
    const shareUrl = window.location?.origin;

    try {
      switch (platform) {
        case 'native':
          if (navigator.share) {
            await navigator.share({
              title: 'My FoodBridge Donation Impact',
              text: shareText,
              url: shareUrl
            });
          }
          break;
        case 'twitter':
          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
          break;
        case 'facebook':
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`, '_blank');
          break;
        case 'linkedin':
          window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&summary=${encodeURIComponent(shareText)}`, '_blank');
          break;
        case 'copy':
          await navigator.clipboard?.writeText(`${shareText} ${shareUrl}`);
          alert('Link copied to clipboard!');
          break;
      }
      
      if (onShare) onShare(platform);
    } catch (error) {
      console.error('Error sharing:', error);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-subtle">
          <Icon name="CheckCircle" size={40} className="text-success" strokeWidth={1.5} />
        </div>
        <h1 className="text-3xl font-headline text-foreground mb-4">
          Donation Confirmed! 🎉
        </h1>
        <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
          Thank you for your generous donation! Your food will make a real difference in your community.
        </p>
      </div>
      {/* Confirmation Details Card */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="FileText" size={24} className="text-primary" />
          <h2 className="text-xl font-headline text-foreground">
            Donation Details
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Confirmation #:</span>
              <span className="font-body-medium text-foreground font-mono">{confirmationNumber}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Donation Type:</span>
              <span className="font-body-medium text-foreground">{formatDonationType(donationType)}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Quantity:</span>
              <span className="font-body-medium text-foreground">{quantity}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Photos:</span>
              <span className="font-body-medium text-foreground">{photos?.length} uploaded</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Organization:</span>
              <span className="font-body-medium text-foreground">{currentNGO?.name}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Pickup Date:</span>
              <span className="font-body-medium text-foreground">{formatDate(selectedDate)}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Pickup Time:</span>
              <span className="font-body-medium text-foreground">{selectedTime}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground font-body">Contact:</span>
              <span className="font-body-medium text-foreground">{currentNGO?.contact}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Impact Summary */}
      <div className="bg-gradient-mesh-subtle rounded-lg border border-primary/20 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="TrendingUp" size={24} className="text-primary" />
          <h2 className="text-xl font-headline text-foreground">
            Your Impact Summary
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <div className="text-2xl font-headline text-energetic-orange mb-1">
              {impact?.meals}
            </div>
            <div className="text-sm text-muted-foreground font-body">Meals Provided</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <div className="text-2xl font-headline text-primary mb-1">
              {impact?.people}
            </div>
            <div className="text-sm text-muted-foreground font-body">People Fed</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <div className="text-2xl font-headline text-success mb-1">
              {impact?.waste} lbs
            </div>
            <div className="text-sm text-muted-foreground font-body">Waste Prevented</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border border-border">
            <div className="text-2xl font-headline text-sage-green mb-1">
              {impact?.co2} kg
            </div>
            <div className="text-sm text-muted-foreground font-body">CO₂ Saved</div>
          </div>
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Clock" size={24} className="text-primary" />
          <h2 className="text-xl font-headline text-foreground">
            What Happens Next?
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-sm font-body-medium text-primary">1</span>
            </div>
            <div>
              <h3 className="font-body-medium text-foreground mb-1">Confirmation Sent</h3>
              <p className="text-sm text-muted-foreground font-body">
                We've notified {currentNGO?.name} about your donation. They'll prepare for pickup.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-sm font-body-medium text-primary">2</span>
            </div>
            <div>
              <h3 className="font-body-medium text-foreground mb-1">Pickup Reminders</h3>
              <p className="text-sm text-muted-foreground font-body">
                You'll receive reminders 24 hours and 1 hour before your scheduled pickup time.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-sm font-body-medium text-primary">3</span>
            </div>
            <div>
              <h3 className="font-body-medium text-foreground mb-1">Pickup & Impact</h3>
              <p className="text-sm text-muted-foreground font-body">
                After pickup, you'll receive an impact report showing how your donation helped the community.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Contact Information */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Phone" size={24} className="text-primary" />
          <h2 className="text-xl font-headline text-foreground">
            Pickup Contact Information
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Icon name="Building2" size={16} className="text-muted-foreground" />
              <span className="font-body text-foreground">{currentNGO?.name}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Icon name="Phone" size={16} className="text-muted-foreground" />
              <span className="font-body text-foreground">{currentNGO?.contact}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Icon name="Mail" size={16} className="text-muted-foreground" />
              <span className="font-body text-foreground">{currentNGO?.email}</span>
            </div>
          </div>
          <div>
            <div className="flex items-start space-x-3">
              <Icon name="MapPin" size={16} className="text-muted-foreground mt-1" />
              <span className="font-body text-foreground">{currentNGO?.address}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Social Sharing */}
      <div className="bg-accent/5 rounded-lg border border-accent/20 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Share2" size={24} className="text-accent" />
          <h2 className="text-xl font-headline text-foreground">
            Share Your Impact
          </h2>
        </div>

        <p className="text-muted-foreground font-body mb-6">
          Inspire others to join the movement! Share your donation and encourage friends to make a difference too.
        </p>

        <div className="flex flex-wrap gap-3">
          {navigator.share && (
            <Button
              variant="outline"
              onClick={() => handleShare('native')}
              disabled={isSharing}
              iconName="Share"
              iconPosition="left"
              iconSize={16}
            >
              Share
            </Button>
          )}
          
          <Button
            variant="outline"
            onClick={() => handleShare('twitter')}
            disabled={isSharing}
            iconName="Twitter"
            iconPosition="left"
            iconSize={16}
            className="text-blue-500 border-blue-500/20 hover:bg-blue-500/10"
          >
            Twitter
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('facebook')}
            disabled={isSharing}
            iconName="Facebook"
            iconPosition="left"
            iconSize={16}
            className="text-blue-600 border-blue-600/20 hover:bg-blue-600/10"
          >
            Facebook
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('linkedin')}
            disabled={isSharing}
            iconName="Linkedin"
            iconPosition="left"
            iconSize={16}
            className="text-blue-700 border-blue-700/20 hover:bg-blue-700/10"
          >
            LinkedIn
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('copy')}
            disabled={isSharing}
            iconName="Copy"
            iconPosition="left"
            iconSize={16}
          >
            Copy Link
          </Button>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-6">
        <Button
          variant="outline"
          size="lg"
          onClick={onNewDonation}
          iconName="Plus"
          iconPosition="left"
          iconSize={20}
          className="flex-1"
        >
          Make Another Donation
        </Button>
        
        <Button
          variant="default"
          size="lg"
          onClick={() => window.location.href = '/impact-dashboard-personal-community-analytics'}
          iconName="BarChart3"
          iconPosition="left"
          iconSize={20}
          className="flex-1 bg-energetic-orange hover:bg-energetic-orange/90"
        >
          View My Impact Dashboard
        </Button>
      </div>
      {/* Thank You Message */}
      <div className="text-center p-8 bg-gradient-mesh-subtle rounded-lg border border-primary/20">
        <Icon name="Heart" size={32} className="text-primary mx-auto mb-4" />
        <h3 className="text-xl font-headline text-foreground mb-3">
          Thank You for Making a Difference!
        </h3>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed">
          Your generosity creates ripples of positive change throughout our community. 
          Every meal matters, every person counts, and every act of giving builds a stronger, 
          more connected community for all.
        </p>
      </div>
    </div>
  );
};

export default ConfirmationScreen;
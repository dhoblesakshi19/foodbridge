import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialSharing = ({ story, isVisible, onClose }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location?.origin}/community-stories-transformation-narratives/${story?.id}`;
  
  const shareMessages = {
    twitter: `Inspiring story from @FoodBridge: "${story?.title}" - See how our community is transforming lives through food sharing. ${shareUrl} #CommunityImpact #FoodBridge`,
    facebook: `Check out this amazing transformation story from our FoodBridge community! "${story?.title}" shows the incredible impact we can make together.`,
    linkedin: `Proud to share this inspiring story from our FoodBridge community: "${story?.title}". This is what happens when we come together to address food insecurity with dignity and purpose.`,
    email: `I wanted to share this inspiring story with you from FoodBridge: "${story?.title}". It's a beautiful example of how our community is making a real difference in addressing food insecurity. You can read the full story here: ${shareUrl}`
  };

  const handleShare = async (platform) => {
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessages?.twitter)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareMessages?.facebook)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&summary=${encodeURIComponent(shareMessages?.linkedin)}`,
      email: `mailto:?subject=${encodeURIComponent(`Inspiring Story: ${story?.title}`)}&body=${encodeURIComponent(shareMessages?.email)}`
    };

    if (platform === 'copy') {
      try {
        await navigator.clipboard?.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy link:', err);
      }
    } else {
      window.open(urls?.[platform], '_blank', 'width=600,height=400');
    }
  };

  if (!isVisible || !story) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-warm-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-headline text-xl text-foreground">
            Share This Story
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface transition-colors"
          >
            <Icon name="X" size={20} className="text-muted-foreground" />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-start space-x-3 p-4 bg-surface rounded-lg">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="BookOpen" size={20} className="text-primary" />
            </div>
            <div className="flex-grow min-w-0">
              <h4 className="font-body-semibold text-foreground line-clamp-2 mb-1">
                {story?.title}
              </h4>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {story?.excerpt}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            variant="outline"
            fullWidth
            iconName="Twitter"
            iconPosition="left"
            onClick={() => handleShare('twitter')}
            className="justify-start border-blue-200 text-blue-600 hover:bg-blue-50"
          >
            Share on Twitter
          </Button>

          <Button
            variant="outline"
            fullWidth
            iconName="Facebook"
            iconPosition="left"
            onClick={() => handleShare('facebook')}
            className="justify-start border-blue-200 text-blue-800 hover:bg-blue-50"
          >
            Share on Facebook
          </Button>

          <Button
            variant="outline"
            fullWidth
            iconName="Linkedin"
            iconPosition="left"
            onClick={() => handleShare('linkedin')}
            className="justify-start border-blue-200 text-blue-700 hover:bg-blue-50"
          >
            Share on LinkedIn
          </Button>

          <Button
            variant="outline"
            fullWidth
            iconName="Mail"
            iconPosition="left"
            onClick={() => handleShare('email')}
            className="justify-start border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            Share via Email
          </Button>

          <div className="border-t border-border pt-3">
            <Button
              variant="outline"
              fullWidth
              iconName={copied ? "Check" : "Copy"}
              iconPosition="left"
              onClick={() => handleShare('copy')}
              className={`justify-start ${
                copied 
                  ? 'border-success/20 text-success bg-success/5' :'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {copied ? 'Link Copied!' : 'Copy Link'}
            </Button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gradient-mesh-subtle rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Heart" size={20} className="text-energetic-orange flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-body-medium text-foreground mb-1">
                Help us spread the impact!
              </p>
              <p className="text-xs text-muted-foreground">
                Every share helps more people discover how they can make a difference in their community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialSharing;
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    {
      name: 'Community Hub',
      path: '/homepage-community-impact-hub',
      icon: 'Home'
    },
    {
      name: 'Donate Food',
      path: '/donation-portal-multi-step-flow',
      icon: 'Heart'
    },
    {
      name: 'Find Organizations',
      path: '/ngo-directory-verified-organizations',
      icon: 'Building2'
    },
    {
      name: 'My Impact',
      path: '/impact-dashboard-personal-community-analytics',
      icon: 'BarChart3'
    }
  ];

  const secondaryItems = [
    {
      name: 'Community Stories',
      path: '/community-stories-transformation-narratives',
      icon: 'BookOpen'
    },
    {
      name: 'Local Hubs',
      path: '/local-hub-pages-city-specific-impact',
      icon: 'MapPin'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const Logo = () => (
    <Link to="/homepage-community-impact-hub" className="flex items-center space-x-3">
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-mesh rounded-lg flex items-center justify-center shadow-warm">
          <Icon name="Wheat" size={24} color="white" strokeWidth={2.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-golden-yellow rounded-full flex items-center justify-center animate-bounce-subtle">
          <Icon name="Heart" size={10} color="white" strokeWidth={3} />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-headline text-xl text-foreground font-bold tracking-tight">
          FoodBridge
        </span>
        <span className="font-body text-xs text-muted-foreground -mt-1">
          Community Impact
        </span>
      </div>
    </Link>
  );

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-warm shadow-warm border-b border-border' 
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-body-medium transition-smooth ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-warm'
                    : 'text-foreground hover:bg-surface hover:text-primary'
                }`}
              >
                <Icon name={item?.icon} size={18} strokeWidth={2} />
                <span>{item?.name}</span>
              </Link>
            ))}

            {/* More Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-body-medium text-foreground hover:bg-surface hover:text-primary transition-smooth">
                <Icon name="MoreHorizontal" size={18} strokeWidth={2} />
                <span>More</span>
              </button>
              
              {/* Dropdown */}
              <div className="absolute top-full right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-warm-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  {secondaryItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`flex items-center space-x-3 px-4 py-3 text-sm font-body hover:bg-surface transition-smooth ${
                        isActivePath(item?.path)
                          ? 'text-primary bg-surface' :'text-popover-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} strokeWidth={2} />
                      <span>{item?.name}</span>
                    </Link>
                  ))}
                  <div className="border-t border-border my-2"></div>
                  <button className="flex items-center space-x-3 px-4 py-3 text-sm font-body text-popover-foreground hover:bg-surface transition-smooth w-full text-left">
                    <Icon name="Settings" size={16} strokeWidth={2} />
                    <span>Settings</span>
                  </button>
                  <button className="flex items-center space-x-3 px-4 py-3 text-sm font-body text-popover-foreground hover:bg-surface transition-smooth w-full text-left">
                    <Icon name="HelpCircle" size={16} strokeWidth={2} />
                    <span>Help & Support</span>
                  </button>
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="sm"
              iconName="Bell"
              iconPosition="left"
              iconSize={16}
              className="border-primary/20 text-primary hover:bg-primary/5"
            >
              Alerts
            </Button>
            <Button 
              variant="default" 
              size="sm"
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
              className="bg-energetic-orange hover:bg-energetic-orange/90 text-white shadow-celebration"
            >
              Quick Donate
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-foreground hover:bg-surface transition-smooth"
            >
              <Icon name={isMenuOpen ? "X" : "Menu"} size={24} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-warm">
            <div className="px-4 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-body-medium transition-smooth ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-surface'
                  }`}
                >
                  <Icon name={item?.icon} size={20} strokeWidth={2} />
                  <span>{item?.name}</span>
                </Link>
              ))}
              
              <div className="border-t border-border my-3"></div>
              
              {secondaryItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-body transition-smooth ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-surface'
                  }`}
                >
                  <Icon name={item?.icon} size={20} strokeWidth={2} />
                  <span>{item?.name}</span>
                </Link>
              ))}
              
              <div className="border-t border-border my-3"></div>
              
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  iconName="Bell"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                  className="border-primary/20 text-primary hover:bg-primary/5"
                >
                  Alerts
                </Button>
                <Button 
                  variant="default" 
                  size="sm"
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                  className="bg-energetic-orange hover:bg-energetic-orange/90 text-white shadow-celebration"
                >
                  Quick Donate
                </Button>
              </div>
              
              <div className="border-t border-border my-3"></div>
              
              <button className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-body text-foreground hover:bg-surface transition-smooth w-full text-left">
                <Icon name="Settings" size={20} strokeWidth={2} />
                <span>Settings</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-body text-foreground hover:bg-surface transition-smooth w-full text-left">
                <Icon name="HelpCircle" size={20} strokeWidth={2} />
                <span>Help & Support</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
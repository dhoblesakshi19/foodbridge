import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import LiveDonationFeed from './components/LiveDonationFeed';
import CommunityImpactDashboard from './components/CommunityImpactDashboard';
import FeaturedNGOCarousel from './components/FeaturedNGOCarousel';

const HomepageCommunityImpactHub = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section with Real-time Metrics */}
        <HeroSection />
        
        {/* Live Donation Feed */}
        <LiveDonationFeed />
        
        {/* Community Impact Dashboard */}
        <CommunityImpactDashboard />
        
        {/* Featured NGO Carousel */}
        <FeaturedNGOCarousel />
      </main>
      {/* Footer */}
      <footer className="bg-charcoal-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-mesh rounded-lg flex items-center justify-center">
                  <span className="text-white font-headline-bold text-lg">FB</span>
                </div>
                <div>
                  <div className="font-headline text-lg font-bold">FoodBridge</div>
                  <div className="text-sm opacity-80">Community Impact</div>
                </div>
              </div>
              <p className="text-sm opacity-80 leading-relaxed">
                Transforming surplus into support, building bridges between abundance and need in our community.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-headline text-sm font-semibold mb-4">Quick Actions</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/donation-portal-multi-step-flow" className="opacity-80 hover:opacity-100 transition-opacity">Donate Food</a></li>
                <li><a href="/ngo-directory-verified-organizations" className="opacity-80 hover:opacity-100 transition-opacity">Find Organizations</a></li>
                <li><a href="/impact-dashboard-personal-community-analytics" className="opacity-80 hover:opacity-100 transition-opacity">View Impact</a></li>
                <li><a href="/community-stories-transformation-narratives" className="opacity-80 hover:opacity-100 transition-opacity">Success Stories</a></li>
              </ul>
            </div>
            
            {/* Community */}
            <div>
              <h4 className="font-headline text-sm font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/local-hub-pages-city-specific-impact" className="opacity-80 hover:opacity-100 transition-opacity">Local Hubs</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Volunteer</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Partner with Us</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Resources</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-headline text-sm font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Contact Us</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Support</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a></li>
                <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <div className="text-sm opacity-60">
              © {new Date()?.getFullYear()} FoodBridge. All rights reserved.
            </div>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <span className="text-sm opacity-60">Follow us:</span>
              <div className="flex space-x-3">
                <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">
                  <span className="sr-only">Facebook</span>
                  <div className="w-5 h-5 bg-white/20 rounded"></div>
                </a>
                <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">
                  <span className="sr-only">Twitter</span>
                  <div className="w-5 h-5 bg-white/20 rounded"></div>
                </a>
                <a href="#" className="opacity-60 hover:opacity-100 transition-opacity">
                  <span className="sr-only">Instagram</span>
                  <div className="w-5 h-5 bg-white/20 rounded"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomepageCommunityImpactHub;
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StoryCard from './components/StoryCard';
import StoryFilters from './components/StoryFilters';
import ImpactMetrics from './components/ImpactMetrics';
import ContentCalendar from './components/ContentCalendar';
import SocialSharing from './components/SocialSharing';
import StoryGrid from './components/StoryGrid';

const CommunityStoriesPage = () => {
  const [activeFilters, setActiveFilters] = useState({
    stakeholder: 'all',
    category: 'all',
    location: 'all-locations',
    timeframe: 'all-time'
  });
  
  const [selectedStory, setSelectedStory] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock data for impact metrics
  const impactMetrics = [
    {
      icon: 'BookOpen',
      value: 247,
      label: 'Stories Shared',
      growth: 23
    },
    {
      icon: 'Users',
      value: 15600,
      label: 'Lives Touched',
      growth: 18
    },
    {
      icon: 'Heart',
      value: 89,
      label: 'Active Storytellers',
      growth: 31
    },
    {
      icon: 'Share2',
      value: 3420,
      label: 'Story Shares',
      growth: 45
    }
  ];

  // Mock data for stories
  const allStories = [
    {
      id: 1,
      title: "From Food Waste to Community Feast: Maria\'s Restaurant Revolution",
      excerpt: `Maria's family restaurant was throwing away dozens of meals daily until she discovered FoodBridge. Now, her 'surplus' feeds 200 families weekly while building stronger community connections and reducing waste by 85%.`,
      stakeholderType: 'donor',category: 'waste-reduction',location: 'New York',publishedDate: '2025-01-10',author: 'Sarah Chen',image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      hasVideo: true,
      metrics: [
        { value: '200+', label: 'Families Fed Weekly' },
        { value: '85%', label: 'Waste Reduction' },
        { value: '12', label: 'Partner NGOs' }
      ]
    },
    {
      id: 2,
      title: "Building Bridges: How Unity Kitchen Transformed East Oakland",
      excerpt: `Unity Kitchen started as a small food pantry serving 50 families. Through FoodBridge partnerships, they now coordinate with 15 local restaurants and serve 800 families monthly while training 25 community volunteers in food safety and distribution.`,
      stakeholderType: 'ngo',category: 'community-building',location: 'Los Angeles',publishedDate: '2025-01-08',author: 'Marcus Johnson',image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop',
      hasVideo: false,
      metrics: [
        { value: '800', label: 'Families Served' },
        { value: '15', label: 'Restaurant Partners' },
        { value: '25', label: 'Trained Volunteers' }
      ]
    },
    {
      id: 3,
      title: "The Volunteer Who Became a Community Hero: James\'s Journey",
      excerpt: `James started as a weekend volunteer driver. Today, he coordinates pickup routes for 12 volunteers, has facilitated 2,400+ meal deliveries, and helped establish FoodBridge hubs in three neighboring communities.`,
      stakeholderType: 'volunteer',category: 'volunteer-growth',location: 'Chicago',publishedDate: '2025-01-05',author: 'Lisa Rodriguez',image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop',
      hasVideo: true,
      metrics: [
        { value: '2,400+', label: 'Meals Delivered' },
        { value: '12', label: 'Volunteers Coordinated' },
        { value: '3', label: 'New Hubs Established' }
      ]
    },
    {
      id: 4,
      title: "Riverside Community\'s Food Security Transformation",
      excerpt: `The Riverside neighborhood went from having one small food bank to a thriving network of 8 distribution points, 23 donor businesses, and a community garden that supplements fresh produce for 500+ families.`,
      stakeholderType: 'community',category: 'hunger-relief',location: 'Houston',publishedDate: '2025-01-03',author: 'David Park',image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop',
      hasVideo: false,
      metrics: [
        { value: '500+', label: 'Families Supported' },
        { value: '8', label: 'Distribution Points' },
        { value: '23', label: 'Donor Businesses' }
      ]
    },
    {
      id: 5,
      title: "Corporate Partnership Success: TechCorp\'s Employee Engagement",
      excerpt: `TechCorp's partnership with FoodBridge has engaged 340 employees in volunteer activities, donated 15,000 meals through payroll giving, and established on-site food drives that collect 2,000 pounds monthly.`,
      stakeholderType: 'donor',
      category: 'partnership',
      location: 'Phoenix',
      publishedDate: '2025-01-01',
      author: 'Amanda Foster',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop',
      hasVideo: true,
      metrics: [
        { value: '340', label: 'Employee Volunteers' },
        { value: '15,000', label: 'Meals Donated' },
        { value: '2,000 lbs', label: 'Monthly Collections' }
      ]
    },
    {
      id: 6,
      title: "Fresh Start Food Hub: From Struggle to Sustainability",
      excerpt: `Fresh Start Food Hub overcame funding challenges and operational hurdles to become a model organization, now serving 1,200 families monthly with fresh produce, prepared meals, and nutrition education programs.`,
      stakeholderType: 'ngo',
      category: 'hunger-relief',
      location: 'New York',
      publishedDate: '2024-12-28',
      author: 'Jennifer Kim',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
      hasVideo: false,
      metrics: [
        { value: '1,200', label: 'Families Served' },
        { value: '95%', label: 'Fresh Produce' },
        { value: '24', label: 'Education Programs' }
      ]
    }
  ];

  // Featured story (first story)
  const featuredStory = allStories?.[0];

  // Mock data for upcoming stories and events
  const upcomingStories = [
    {
      id: 'upcoming-1',
      title: "The Grocery Store Manager Who Changed Everything",
      description: "How one manager's initiative turned food waste into community support, creating a model for sustainable food redistribution.",
      stakeholderType: 'donor',
      location: 'Seattle',
      date: '2025-01-20',
      expectedMetrics: [
        { value: '300+', label: 'Families' },
        { value: '90%', label: 'Waste Reduced' }
      ]
    },
    {
      id: 'upcoming-2',
      title: "Community Garden to Table: A Neighborhood\'s Journey",
      description: "From vacant lot to thriving community garden that feeds 150 families and brings neighbors together.",
      stakeholderType: 'community',
      location: 'Denver',
      date: '2025-01-25',
      expectedMetrics: [
        { value: '150', label: 'Families' },
        { value: '5,000 lbs', label: 'Fresh Produce' }
      ]
    }
  ];

  const communityEvents = [
    {
      id: 'event-1',
      title: 'Community Impact Celebration',
      description: 'Join us for an evening celebrating our community heroes and sharing stories of transformation.',
      location: 'Downtown Community Center',
      date: '2025-01-22',
      time: '6:00 PM - 8:00 PM',
      expectedAttendees: 150
    },
    {
      id: 'event-2',
      title: 'Volunteer Training Workshop',
      description: 'Learn best practices for food handling, community outreach, and volunteer coordination.',
      location: 'FoodBridge Training Center',
      date: '2025-01-27',
      time: '10:00 AM - 2:00 PM',
      expectedAttendees: 45
    }
  ];

  // Story counts for filters
  const storyCounts = {
    all: allStories?.length,
    donor: allStories?.filter(s => s?.stakeholderType === 'donor')?.length,
    ngo: allStories?.filter(s => s?.stakeholderType === 'ngo')?.length,
    volunteer: allStories?.filter(s => s?.stakeholderType === 'volunteer')?.length,
    community: allStories?.filter(s => s?.stakeholderType === 'community')?.length
  };

  // Filter stories based on active filters
  const filteredStories = allStories?.filter(story => {
    if (activeFilters?.stakeholder !== 'all' && story?.stakeholderType !== activeFilters?.stakeholder) {
      return false;
    }
    if (activeFilters?.category !== 'all' && story?.category !== activeFilters?.category) {
      return false;
    }
    if (activeFilters?.location !== 'all-locations' && story?.location?.toLowerCase() !== activeFilters?.location?.replace('-', ' ')) {
      return false;
    }
    return true;
  });

  const handleFilterChange = (filterType, value) => {
    setLoading(true);
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    
    // Simulate loading delay
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const handleClearFilters = () => {
    setLoading(true);
    setActiveFilters({
      stakeholder: 'all',
      category: 'all',
      location: 'all-locations',
      timeframe: 'all-time'
    });
    
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const handleStoryClick = (story) => {
    setSelectedStory(story);
    setShowShareModal(true);
  };

  const handleShare = (story) => {
    setSelectedStory(story);
    setShowShareModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Community Stories - Transformation Narratives | FoodBridge</title>
        <meta name="description" content="Discover inspiring transformation stories from our FoodBridge community. Read about donor journeys, NGO successes, volunteer heroes, and community impact that's changing lives through food sharing." />
        <meta name="keywords" content="community stories, food donation success, volunteer stories, NGO impact, community transformation, food sharing narratives" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section with Featured Story */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-body-medium mb-6">
                <Icon name="BookOpen" size={16} />
                <span>Community Stories</span>
              </div>
              <h1 className="font-headline text-4xl lg:text-6xl text-foreground mb-6 leading-tight">
                Stories of <span className="text-primary">Transformation</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Every meal shared creates ripples of positive change. Discover authentic stories from our community members who are transforming lives through food sharing, building bridges between abundance and need.
              </p>
            </div>

            {/* Featured Story */}
            <div className="mb-16">
              <StoryCard story={featuredStory} featured={true} />
            </div>
          </div>
        </section>

        {/* Impact Metrics */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface">
          <div className="max-w-7xl mx-auto">
            <ImpactMetrics metrics={impactMetrics} />
          </div>
        </section>

        {/* Stories Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Main Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="font-headline text-3xl text-foreground mb-2">
                      All Stories
                    </h2>
                    <p className="text-muted-foreground">
                      {filteredStories?.length} {filteredStories?.length === 1 ? 'story' : 'stories'} found
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    iconName="Plus"
                    iconPosition="left"
                    className="border-primary/20 text-primary hover:bg-primary/5"
                  >
                    Submit Your Story
                  </Button>
                </div>

                {/* Filters */}
                <StoryFilters
                  activeFilters={activeFilters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  storyCounts={storyCounts}
                />

                {/* Stories Grid */}
                <StoryGrid
                  stories={filteredStories?.slice(1)} // Exclude featured story
                  onStoryClick={handleStoryClick}
                  loading={loading}
                />

                {/* Load More */}
                {filteredStories?.length > 6 && (
                  <div className="text-center mt-12">
                    <Button
                      variant="outline"
                      size="lg"
                      iconName="ChevronDown"
                      iconPosition="right"
                      className="border-primary/20 text-primary hover:bg-primary/5"
                    >
                      Load More Stories
                    </Button>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:w-80">
                <ContentCalendar
                  upcomingStories={upcomingStories}
                  communityEvents={communityEvents}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-mesh">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-warm-lg">
              <Icon name="Heart" size={48} className="text-energetic-orange mx-auto mb-6" />
              <h2 className="font-headline text-3xl lg:text-4xl text-foreground mb-6">
                Your Story Matters
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Have you been part of a food sharing success? Whether you're a donor, volunteer, NGO member, or community beneficiary, your story can inspire others to take action.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="PenTool"
                  iconPosition="left"
                  className="bg-primary hover:bg-primary/90"
                >
                  Share Your Story
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Camera"
                  iconPosition="left"
                  className="border-primary/20 text-primary hover:bg-primary/5"
                >
                  Submit Photos/Videos
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Social Sharing Modal */}
      <SocialSharing
        story={selectedStory}
        isVisible={showShareModal}
        onClose={() => {
          setShowShareModal(false);
          setSelectedStory(null);
        }}
      />
      {/* Footer */}
      <footer className="bg-charcoal-blue text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Wheat" size={24} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <span className="font-headline text-xl font-bold">FoodBridge</span>
                  <div className="text-sm opacity-80">Community Impact</div>
                </div>
              </div>
              <p className="text-white/80 mb-6 max-w-md">
                Transforming food waste into community nourishment through authentic stories and meaningful connections.
              </p>
              <div className="flex space-x-4">
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon name="Facebook" size={20} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon name="Twitter" size={20} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon name="Instagram" size={20} />
                </button>
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon name="Linkedin" size={20} />
                </button>
              </div>
            </div>

            <div>
              <h4 className="font-body-semibold text-lg mb-4">Stories</h4>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Donor Journeys</a></li>
                <li><a href="#" className="hover:text-white transition-colors">NGO Success</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Volunteer Heroes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community Impact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Submit Story</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-body-semibold text-lg mb-4">Community</h4>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Events Calendar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Media Kit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; {new Date()?.getFullYear()} FoodBridge. All rights reserved. Building bridges between abundance and need.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CommunityStoriesPage;
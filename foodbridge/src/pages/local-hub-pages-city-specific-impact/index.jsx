import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CityHeroSection from './components/CityHeroSection';
import LocalImpactMetrics from './components/LocalImpactMetrics';
import InteractiveMap from './components/InteractiveMap';
import LocalPartnerships from './components/LocalPartnerships';
import FeaturedNGOs from './components/FeaturedNGOs';
import EmergencyNeeds from './components/EmergencyNeeds';
import CommunityEvents from './components/CommunityEvents';
import MediaCoverage from './components/MediaCoverage';

const LocalHubPage = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Mock data for Austin, Texas
  const cityData = {
    name: "Austin",
    state: "Texas",
    population: "2.3M",
    description: "Join Austin's thriving food redistribution community where local businesses, volunteers, and organizations work together to eliminate food waste and hunger in our vibrant city.",
    coordinates: {
      lat: 30.2672,
      lng: -97.7431
    },
    monthlyGrowth: 23,
    hasEmergencyNeed: true,
    hasActiveEmergency: true,
    totalNGOs: 47,
    heroImage: "https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=800&h=600&fit=crop",
    
    quickStats: [
      { value: "12.4K", label: "Meals Saved" },
      { value: "847", label: "Families Fed" },
      { value: "23", label: "Active NGOs" }
    ],

    impactMetrics: [
      {
        icon: "Utensils",
        value: "12,400",
        label: "Meals Redistributed",
        bgColor: "bg-primary",
        trend: "up",
        change: "+18%"
      },
      {
        icon: "Users",
        value: "847",
        label: "Families Served",
        bgColor: "bg-secondary",
        trend: "up",
        change: "+12%"
      },
      {
        icon: "Building2",
        value: "23",
        label: "Partner NGOs",
        bgColor: "bg-success",
        trend: "up",
        change: "+4%"
      },
      {
        icon: "Leaf",
        value: "8.2",
        label: "Tons CO₂ Saved",
        bgColor: "bg-accent",
        trend: "up",
        change: "+25%"
      }
    ],

    monthlyComparison: [
      { month: "November", meals: "12.4K", percentage: 100 },
      { month: "October", meals: "10.5K", percentage: 85 },
      { month: "September", meals: "9.8K", percentage: 79 }
    ],

    liveActivity: [
      {
        action: "New donation pickup scheduled",
        location: "Downtown Austin",
        time: "2 min ago",
        color: "bg-success"
      },
      {
        action: "Emergency need fulfilled",
        location: "East Austin",
        time: "5 min ago",
        color: "bg-primary"
      },
      {
        action: "Volunteer registered",
        location: "South Austin",
        time: "8 min ago",
        color: "bg-secondary"
      }
    ],

    mapMarkers: [
      { x: 25, y: 30, color: "bg-primary", name: "Downtown Hub" },
      { x: 60, y: 45, color: "bg-secondary", name: "East Austin Center" },
      { x: 40, y: 70, color: "bg-success", name: "South Austin NGO" }
    ],

    mapStats: [
      { value: "47", label: "Active Locations" },
      { value: "12", label: "Pickup Routes" },
      { value: "156", label: "Volunteers" },
      { value: "23", label: "NGO Partners" }
    ],

    activeEmergency: {
      id: 1,
      title: "Winter Storm Emergency Response",
      description: "Urgent food assistance needed for families affected by power outages in East Austin. 200+ families without access to fresh food."
    },

    emergencyNeeds: [
      {
        id: 1,
        title: "Winter Storm Relief",
        description: "Families in East Austin need immediate food assistance due to extended power outages affecting 200+ households.",
        urgency: "critical",
        timeAgo: "2 hours ago",
        peopleAffected: "200+",
        mealsNeeded: "600",
        location: "East Austin",
        organization: "Austin Food Bank",
        progress: 35
      },
      {
        id: 2,
        title: "School Holiday Support",
        description: "Children who rely on school meals need weekend food packages during holiday break.",
        urgency: "high",
        timeAgo: "6 hours ago",
        peopleAffected: "150",
        mealsNeeded: "450",
        location: "Central Austin",
        organization: "Kids Food Network",
        progress: 67
      },
      {
        id: 3,
        title: "Senior Center Shortage",
        description: "Local senior center running low on fresh produce and protein for daily meal program.",
        urgency: "medium",
        timeAgo: "1 day ago",
        peopleAffected: "80",
        mealsNeeded: "240",
        location: "North Austin",
        organization: "Golden Years Center",
        progress: 82
      }
    ],

    emergencyStats: [
      {
        icon: "Clock",
        value: "4.2",
        label: "Avg Response Time (hrs)",
        bgColor: "bg-primary"
      },
      {
        icon: "Users",
        value: "1,247",
        label: "People Helped",
        bgColor: "bg-success"
      },
      {
        icon: "AlertTriangle",
        value: "18",
        label: "Emergency Responses",
        bgColor: "bg-warning"
      },
      {
        icon: "Heart",
        value: "89%",
        label: "Needs Fulfilled",
        bgColor: "bg-secondary"
      }
    ],

    governmentPartners: [
      {
        name: "City of Austin",
        role: "Municipal Partner",
        icon: "Building",
        contribution: "Policy support & permits"
      },
      {
        name: "Travis County",
        role: "County Government",
        icon: "MapPin",
        contribution: "Funding & coordination"
      },
      {
        name: "Texas Health Dept",
        role: "State Agency",
        icon: "Shield",
        contribution: "Food safety oversight"
      }
    ],

    featuredBusiness: {
      name: "Franklin Barbecue",
      description: "Austin's legendary BBQ joint has been our most consistent partner, donating surplus food daily and inspiring other local restaurants to join our mission.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
      mealsProvided: "2,400",
      yearsActive: "3",
      achievement: "Top Donor 2024"
    },

    businessPartners: [
      {
        name: "Whole Foods Market",
        type: "Grocery Chain",
        icon: "ShoppingCart",
        donations: "340"
      },
      {
        name: "Torchy\'s Tacos",
        type: "Restaurant",
        icon: "UtensilsCrossed",
        donations: "180"
      },
      {
        name: "Amy\'s Ice Cream",
        type: "Local Chain",
        icon: "IceCream",
        donations: "95"
      },
      {
        name: "Central Market",
        type: "Specialty Grocer",
        icon: "Store",
        donations: "220"
      }
    ],

    communityLeaders: [
      {
        name: "Mayor Kirk Watson",
        role: "Mayor of Austin",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        quote: "FoodBridge represents the best of Austin\'s community spirit.",
        contribution: "Policy Champion"
      },
      {
        name: "Sarah Martinez",
        role: "City Council Member",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        quote: "This platform has transformed how we address food insecurity.",
        contribution: "Legislative Support"
      },
      {
        name: "Dr. James Wilson",
        role: "Public Health Director",
        avatar: "https://randomuser.me/api/portraits/men/38.jpg",
        quote: "The health impact on our community has been remarkable.",
        contribution: "Health Advocacy"
      }
    ],

    heroNGO: {
      name: "Austin Food Bank",
      focus: "Community Food Distribution",
      icon: "Heart",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&h=400&fit=crop",
      description: "Austin Food Bank has been serving our community for over 15 years, providing comprehensive food assistance programs and emergency response services. Their innovative approach to food redistribution has helped thousands of families achieve food security.",
      stats: [
        { value: "3.2K", label: "Monthly Meals" },
        { value: "450", label: "Families Served" },
        { value: "15", label: "Years Active" }
      ]
    },

    featuredNGOs: [
      {
        name: "Central Texas Food Bank",
        category: "Food Distribution",
        icon: "Truck",
        image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop",
        description: "Serving Central Texas with mobile food pantries and emergency food assistance programs.",
        mealsServed: "1.8K",
        familiesHelped: "280",
        location: "Central Austin",
        rating: 5,
        reviews: 124,
        isVerified: true
      },
      {
        name: "Kids Food Network",
        category: "Child Nutrition",
        icon: "Baby",
        image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=300&fit=crop",
        description: "Focused on providing nutritious meals to children and families in need throughout Austin.",
        mealsServed: "950",
        familiesHelped: "145",
        location: "East Austin",
        rating: 5,
        reviews: 89,
        isVerified: true
      },
      {
        name: "Senior Nutrition Program",
        category: "Senior Care",
        icon: "Users",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
        description: "Dedicated to ensuring seniors in Austin have access to nutritious meals and social connection.",
        mealsServed: "720",
        familiesHelped: "95",
        location: "North Austin",
        rating: 4,
        reviews: 67,
        isVerified: true
      },
      {
        name: "Homeless Outreach Austin",
        category: "Homeless Services",
        icon: "Home",
        image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=300&fit=crop",
        description: "Providing meals and support services to Austin\'s homeless population with dignity and respect.",
        mealsServed: "1.2K",
        familiesHelped: "200",
        location: "Downtown Austin",
        rating: 5,
        reviews: 156,
        isVerified: true
      },
      {
        name: "Community Garden Network",
        category: "Fresh Produce",
        icon: "Leaf",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
        description: "Connecting community gardens with families in need of fresh, healthy produce.",
        mealsServed: "640",
        familiesHelped: "110",
        location: "South Austin",
        rating: 4,
        reviews: 43,
        isVerified: true
      }
    ],

    featuredEvent: {
      title: "Austin Food Rescue Volunteer Training",
      category: "Training",
      icon: "GraduationCap",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop",
      description: "Learn how to safely collect and distribute surplus food from local businesses. This comprehensive training covers food safety, logistics, and community engagement.",
      date: "December 28, 2024",
      time: "10:00 AM",
      location: "Austin Community Center",
      attendees: 45,
      spotsLeft: 15
    },

    communityEvents: [
      {
        title: "Holiday Food Drive",
        category: "volunteer",
        icon: "Gift",
        image: "https://images.unsplash.com/photo-1607344645866-009c7d0f2e8d?w=400&h=300&fit=crop",
        description: "Help collect and sort holiday food donations for families in need.",
        date: "December 22, 2024",
        time: "9:00 AM",
        duration: "4 hours",
        location: "Austin Convention Center",
        attendees: 120,
        organizer: "Austin Food Bank",
        isFree: true
      },
      {
        title: "Food Waste Awareness Workshop",
        category: "awareness",
        icon: "Recycle",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop",
        description: "Learn about food waste reduction strategies for businesses and households.",
        date: "December 30, 2024",
        time: "2:00 PM",
        duration: "2 hours",
        location: "Austin Public Library",
        attendees: 35,
        organizer: "Sustainable Austin",
        isFree: true
      },
      {
        title: "Community Impact Celebration",
        category: "celebration",
        icon: "PartyPopper",
        image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop",
        description: "Celebrate our community\'s achievements in food redistribution with local partners.",
        date: "January 5, 2025",
        time: "6:00 PM",
        duration: "3 hours",
        location: "Zilker Park Pavilion",
        attendees: 200,
        organizer: "FoodBridge Austin",
        isFree: true
      },
      {
        title: "Restaurant Partnership Meeting",
        category: "awareness",
        icon: "UtensilsCrossed",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
        description: "Monthly meeting for restaurant partners to share best practices and coordinate efforts.",
        date: "January 8, 2025",
        time: "11:00 AM",
        duration: "1.5 hours",
        location: "Austin Chamber of Commerce",
        attendees: 28,
        organizer: "Austin Restaurant Association",
        isFree: true
      },
      {
        title: "Mobile Food Pantry Setup",
        category: "volunteer",
        icon: "Truck",
        image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop",
        description: "Help set up and operate mobile food pantry in underserved neighborhoods.",
        date: "January 12, 2025",
        time: "8:00 AM",
        duration: "5 hours",
        location: "Various East Austin Locations",
        attendees: 25,
        organizer: "Central Texas Food Bank",
        isFree: true
      }
    ],

    featuredMedia: {
      title: "Austin\'s Food Redistribution Success Story",
      excerpt: "How FoodBridge has transformed Austin's approach to food waste and hunger, creating a model for other cities nationwide.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop",
      outlet: {
        name: "Austin American-Statesman",
        logo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=100&h=100&fit=crop"
      },
      date: "December 10, 2024",
      views: "12.5K",
      shares: "847"
    },

    mediaStories: [
      {
        title: "Local Restaurants Lead Food Waste Reduction",
        excerpt: "Austin's restaurant community has embraced food redistribution, with over 150 establishments now participating in the FoodBridge program.",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
        outlet: {
          name: "KXAN News",
          logo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=50&h=50&fit=crop"
        },
        date: "December 5, 2024",
        type: "news",
        views: "8.2K",
        shares: "234",
        rating: 5
      },
      {
        title: "Interview: Mayor Watson on Food Security",
        excerpt: "Austin\'s mayor discusses the city\'s partnership with FoodBridge and future plans for addressing food insecurity.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
        outlet: {
          name: "Austin Business Journal",
          logo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=50&h=50&fit=crop"
        },
        date: "November 28, 2024",
        type: "interview",
        views: "5.7K",
        shares: "156",
        rating: 4
      },
      {
        title: "Community Volunteers Make the Difference",
        excerpt: "Meet the dedicated volunteers who make Austin's food redistribution network possible, one delivery at a time.",
        image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop",
        outlet: {
          name: "Community Impact",
          logo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=50&h=50&fit=crop"
        },
        date: "November 20, 2024",
        type: "feature",
        views: "6.3K",
        shares: "289",
        rating: 5
      }
    ],

    awards: [
      {
        title: "Community Impact Award",
        organization: "Austin Chamber of Commerce",
        description: "Outstanding contribution to community welfare",
        icon: "Award",
        year: "2024"
      },
      {
        title: "Sustainability Excellence",
        organization: "City of Austin",
        description: "Leadership in environmental sustainability",
        icon: "Leaf",
        year: "2024"
      },
      {
        title: "Innovation in Social Good",
        organization: "Texas Nonprofit Council",
        description: "Innovative approach to social challenges",
        icon: "Lightbulb",
        year: "2023"
      }
    ],

    testimonials: [
      {
        name: "Dr. Rebecca Chen",
        title: "Public Health Director",
        organization: "Travis County Health Department",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        quote: "FoodBridge has significantly improved food security in our community. The data shows a 40% reduction in food-related health issues in areas where they operate most actively.",
        date: "November 2024"
      },
      {
        name: "Michael Rodriguez",
        title: "Executive Director",
        organization: "Austin Food Bank",
        avatar: "https://randomuser.me/api/portraits/men/52.jpg",
        quote: "This platform has revolutionized how we coordinate with other organizations and reach families in need. The transparency and efficiency are unmatched.",
        date: "October 2024"
      }
    ]
  };

  const handleEmergencyResponse = (emergency) => {
    console.log('Emergency response triggered for:', emergency);
    // Handle emergency response logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <CityHeroSection 
          cityData={cityData} 
          onEmergencyResponse={handleEmergencyResponse}
        />
        
        <LocalImpactMetrics cityData={cityData} />
        
        <InteractiveMap cityData={cityData} />
        
        <LocalPartnerships cityData={cityData} />
        
        <FeaturedNGOs cityData={cityData} />
        
        <EmergencyNeeds 
          cityData={cityData} 
          onEmergencyResponse={handleEmergencyResponse}
        />
        
        <CommunityEvents cityData={cityData} />
        
        <MediaCoverage cityData={cityData} />
      </main>
    </div>
  );
};

export default LocalHubPage;
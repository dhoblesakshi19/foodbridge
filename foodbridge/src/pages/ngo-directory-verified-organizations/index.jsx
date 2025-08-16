import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import FilterSidebar from './components/FilterSidebar';
import SearchHeader from './components/SearchHeader';
import OrganizationGrid from './components/OrganizationGrid';
import ComparisonModal from './components/ComparisonModal';
import DonationModal from './components/DonationModal';

const NGODirectory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedOrganization, setSelectedOrganization] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({
    location: 'all',
    verification: 'all',
    urgency: 'all',
    distance: 25,
    transparencyScore: 70,
    pickupCapable: false,
    emergencyResponse: false,
    largeVolume: false,
    weekendOps: false,
    specializations: [],
    foodTypes: []
  });

  // Mock organizations data
  const mockOrganizations = [
    {
      id: 1,
      name: "Community Food Network",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=400&fit=crop",
      mission: "Connecting surplus food with families in need through community partnerships and volunteer networks.",
      location: "Downtown District",
      verificationLevel: "gold",
      currentNeeds: [
        { type: "Fresh Produce", fulfillment: 65 },
        { type: "Prepared Meals", fulfillment: 40 },
        { type: "Dairy Products", fulfillment: 80 }
      ],
      recentImpact: {
        mealsServed: "2,450",
        familiesHelped: "340",
        wasteReduced: "1.2 tons"
      },
      specializations: ["Families with Children", "Emergency Relief", "Food Pantry"],
      urgentNeed: {
        level: "high",
        description: "Critical need for fresh produce and dairy products for weekend distribution to 150 families.",
        timeLeft: "2 days left",
        fulfillment: 45
      },
      transparencyScore: 95,
      pickupCapable: true,
      responseTime: "< 2 hours",
      lastActive: "5 minutes ago"
    },
    {
      id: 2,
      name: "Seniors First Nutrition",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=400&fit=crop",
      mission: "Providing nutritious meals and food assistance specifically designed for senior citizens in our community.",
      location: "Northside Community",
      verificationLevel: "gold",
      currentNeeds: [
        { type: "Soft Foods", fulfillment: 70 },
        { type: "Nutritional Supplements", fulfillment: 30 },
        { type: "Prepared Meals", fulfillment: 55 }
      ],
      recentImpact: {
        mealsServed: "1,890",
        familiesHelped: "280",
        wasteReduced: "0.8 tons"
      },
      specializations: ["Senior Citizens", "Mobile Distribution", "Nutritional Support"],
      urgentNeed: null,
      transparencyScore: 92,
      pickupCapable: true,
      responseTime: "< 1 hour",
      lastActive: "12 minutes ago"
    },
    {
      id: 3,
      name: "Emergency Response Kitchen",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop",
      mission: "Rapid response food distribution during emergencies and disasters, serving displaced families and individuals.",
      location: "East End",
      verificationLevel: "silver",
      currentNeeds: [
        { type: "Non-perishable Foods", fulfillment: 85 },
        { type: "Water & Beverages", fulfillment: 60 },
        { type: "Ready-to-eat Meals", fulfillment: 35 }
      ],
      recentImpact: {
        mealsServed: "3,200",
        familiesHelped: "520",
        wasteReduced: "1.8 tons"
      },
      specializations: ["Emergency Relief", "Disaster Response", "Mobile Distribution"],
      urgentNeed: {
        level: "critical",
        description: "Immediate need for ready-to-eat meals for emergency shelter housing 200 displaced individuals.",
        timeLeft: "6 hours left",
        fulfillment: 25
      },
      transparencyScore: 88,
      pickupCapable: false,
      responseTime: "< 30 minutes",
      lastActive: "2 minutes ago"
    },
    {
      id: 4,
      name: "School Nutrition Alliance",
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=400&fit=crop",
      mission: "Ensuring no child goes hungry by providing weekend food packs and after-school meal programs.",
      location: "West Side",
      verificationLevel: "gold",
      currentNeeds: [
        { type: "Kid-friendly Snacks", fulfillment: 50 },
        { type: "Breakfast Items", fulfillment: 75 },
        { type: "Fresh Fruits", fulfillment: 40 }
      ],
      recentImpact: {
        mealsServed: "4,100",
        familiesHelped: "680",
        wasteReduced: "2.1 tons"
      },
      specializations: ["School Programs", "Families with Children", "Weekend Packs"],
      urgentNeed: {
        level: "medium",
        description: "Weekend food packs needed for 300 students before Friday distribution.",
        timeLeft: "3 days left",
        fulfillment: 60
      },
      transparencyScore: 96,
      pickupCapable: true,
      responseTime: "< 4 hours",
      lastActive: "1 hour ago"
    },
    {
      id: 5,
      name: "Community Garden Collective",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
      mission: "Growing fresh, organic produce for local food banks while teaching sustainable farming practices.",
      location: "South Bay Area",
      verificationLevel: "bronze",
      currentNeeds: [
        { type: "Garden Supplies", fulfillment: 20 },
        { type: "Volunteer Hours", fulfillment: 45 },
        { type: "Fresh Produce", fulfillment: 90 }
      ],
      recentImpact: {
        mealsServed: "1,200",
        familiesHelped: "180",
        wasteReduced: "0.5 tons"
      },
      specializations: ["Community Gardens", "Fresh Produce", "Education Programs"],
      urgentNeed: null,
      transparencyScore: 82,
      pickupCapable: false,
      responseTime: "< 6 hours",
      lastActive: "3 hours ago"
    },
    {
      id: 6,
      name: "Mobile Meals Network",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=400&fit=crop",
      mission: "Bringing hot, nutritious meals directly to underserved neighborhoods through our mobile kitchen fleet.",
      location: "Downtown District",
      verificationLevel: "silver",
      currentNeeds: [
        { type: "Prepared Meals", fulfillment: 30 },
        { type: "Fuel & Transportation", fulfillment: 65 },
        { type: "Disposable Containers", fulfillment: 80 }
      ],
      recentImpact: {
        mealsServed: "2,800",
        familiesHelped: "420",
        wasteReduced: "1.4 tons"
      },
      specializations: ["Mobile Distribution", "Hot Meals", "Neighborhood Outreach"],
      urgentNeed: {
        level: "high",
        description: "Fuel costs for mobile units to serve 5 neighborhoods this week.",
        timeLeft: "1 day left",
        fulfillment: 35
      },
      transparencyScore: 90,
      pickupCapable: true,
      responseTime: "< 3 hours",
      lastActive: "30 minutes ago"
    }
  ];

  const [organizations, setOrganizations] = useState(mockOrganizations);
  const [filteredOrganizations, setFilteredOrganizations] = useState(mockOrganizations);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...organizations];

    // Search filter
    if (searchQuery) {
      filtered = filtered?.filter(org => 
        org?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        org?.mission?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        org?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        org?.specializations?.some(spec => spec?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Location filter
    if (filters?.location !== 'all') {
      filtered = filtered?.filter(org => 
        org?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase())
      );
    }

    // Verification filter
    if (filters?.verification !== 'all') {
      filtered = filtered?.filter(org => org?.verificationLevel === filters?.verification);
    }

    // Urgency filter
    if (filters?.urgency !== 'all') {
      if (filters?.urgency === 'critical') {
        filtered = filtered?.filter(org => org?.urgentNeed?.level === 'critical');
      } else if (filters?.urgency === 'high') {
        filtered = filtered?.filter(org => org?.urgentNeed?.level === 'high');
      } else if (filters?.urgency === 'medium') {
        filtered = filtered?.filter(org => org?.urgentNeed?.level === 'medium');
      } else if (filters?.urgency === 'low') {
        filtered = filtered?.filter(org => !org?.urgentNeed || org?.urgentNeed?.level === 'low');
      }
    }

    // Pickup capability filter
    if (filters?.pickupCapable) {
      filtered = filtered?.filter(org => org?.pickupCapable);
    }

    // Transparency score filter
    filtered = filtered?.filter(org => org?.transparencyScore >= filters?.transparencyScore);

    // Specializations filter
    if (filters?.specializations?.length > 0) {
      filtered = filtered?.filter(org => 
        filters?.specializations?.some(spec => org?.specializations?.includes(spec))
      );
    }

    // Sort logic
    switch (sortBy) {
      case 'urgency':
        filtered?.sort((a, b) => {
          const urgencyOrder = { critical: 4, high: 3, medium: 2, low: 1 };
          const aUrgency = a?.urgentNeed?.level || 'low';
          const bUrgency = b?.urgentNeed?.level || 'low';
          return urgencyOrder?.[bUrgency] - urgencyOrder?.[aUrgency];
        });
        break;
      case 'transparency':
        filtered?.sort((a, b) => b?.transparencyScore - a?.transparencyScore);
        break;
      case 'impact':
        filtered?.sort((a, b) => {
          const aImpact = parseInt(a?.recentImpact?.mealsServed?.replace(',', ''));
          const bImpact = parseInt(b?.recentImpact?.mealsServed?.replace(',', ''));
          return bImpact - aImpact;
        });
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredOrganizations(filtered);
  }, [searchQuery, filters, sortBy, organizations]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      location: 'all',
      verification: 'all',
      urgency: 'all',
      distance: 25,
      transparencyScore: 70,
      pickupCapable: false,
      emergencyResponse: false,
      largeVolume: false,
      weekendOps: false,
      specializations: [],
      foodTypes: []
    });
    setSearchQuery('');
  };

  const handleCompare = (orgId) => {
    setCompareList(prev => {
      if (prev?.includes(orgId)) {
        return prev?.filter(id => id !== orgId);
      } else if (prev?.length < 3) {
        return [...prev, orgId];
      }
      return prev;
    });
  };

  const handleCompareView = () => {
    const compareOrgs = organizations?.filter(org => compareList?.includes(org?.id));
    setShowComparison(true);
  };

  const handleDonate = (organization) => {
    setSelectedOrganization(organization);
  };

  const handleDonationSubmit = (donationData) => {
    console.log('Donation submitted:', donationData);
    setSelectedOrganization(null);
    // Here you would typically send the data to your backend
  };

  const handleLoadMore = () => {
    setLoading(true);
    // Simulate loading more organizations
    setTimeout(() => {
      setLoading(false);
      setHasMore(false);
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>NGO Directory - Verified Organizations | FoodBridge</title>
        <meta name="description" content="Find verified local organizations accepting food donations. Browse detailed profiles, compare impact metrics, and connect with trusted community partners." />
        <meta name="keywords" content="NGO directory, food donation, verified organizations, community impact, food banks, soup kitchens" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="pt-16 flex h-screen">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            totalResults={filteredOrganizations?.length}
          />

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Search Header */}
            <SearchHeader
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onFilterToggle={() => setIsFilterOpen(true)}
              totalResults={filteredOrganizations?.length}
              compareCount={compareList?.length}
              onCompareView={handleCompareView}
            />

            {/* Organization Grid */}
            <OrganizationGrid
              organizations={filteredOrganizations}
              viewMode={viewMode}
              onDonate={handleDonate}
              onCompare={handleCompare}
              compareList={compareList}
              loading={loading}
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
            />
          </div>
        </div>

        {/* Comparison Modal */}
        {showComparison && (
          <ComparisonModal
            organizations={organizations?.filter(org => compareList?.includes(org?.id))}
            onClose={() => setShowComparison(false)}
            onDonate={handleDonate}
          />
        )}

        {/* Donation Modal */}
        {selectedOrganization && (
          <DonationModal
            organization={selectedOrganization}
            onClose={() => setSelectedOrganization(null)}
            onDonate={handleDonationSubmit}
          />
        )}
      </div>
    </>
  );
};

export default NGODirectory;
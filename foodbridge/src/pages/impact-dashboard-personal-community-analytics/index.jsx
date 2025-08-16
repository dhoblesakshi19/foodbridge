import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import PersonalImpactCard from './components/PersonalImpactCard';
import CommunityMetricsChart from './components/CommunityMetricsChart';
import AchievementBadge from './components/AchievementBadge';
import LeaderboardCard from './components/LeaderboardCard';
import RecentActivityItem from './components/RecentActivityItem';
import QuickActionCard from './components/QuickActionCard';
import ImpactProjection from './components/ImpactProjection';

const ImpactDashboard = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [timeRange, setTimeRange] = useState('month');
  const [userType, setUserType] = useState('donor'); // donor, ngo, volunteer

  // Mock personal impact data
  const personalImpactData = [
    {
      title: "Meals Provided",
      value: 1247,
      unit: "meals",
      icon: "Utensils",
      trend: { type: "up", value: 23 },
      color: "primary",
      description: "This month\'s contribution"
    },
    {
      title: "Families Served",
      value: 89,
      unit: "families",
      icon: "Users",
      trend: { type: "up", value: 15 },
      color: "success",
      description: "Directly impacted households"
    },
    {
      title: "Food Waste Reduced",
      value: 342,
      unit: "lbs",
      icon: "Recycle",
      trend: { type: "up", value: 31 },
      color: "secondary",
      description: "Environmental impact"
    },
    {
      title: "CO₂ Emissions Saved",
      value: 156,
      unit: "kg",
      icon: "Leaf",
      trend: { type: "up", value: 18 },
      color: "accent",
      description: "Carbon footprint reduction"
    }
  ];

  // Mock community metrics data
  const communityChartsData = {
    monthlyDonations: [
      { name: 'Jan', value: 2400 },
      { name: 'Feb', value: 2800 },
      { name: 'Mar', value: 3200 },
      { name: 'Apr', value: 2900 },
      { name: 'May', value: 3600 },
      { name: 'Jun', value: 4100 },
      { name: 'Jul', value: 3800 },
      { name: 'Aug', value: 4300 },
      { name: 'Sep', value: 4800 },
      { name: 'Oct', value: 4500 },
      { name: 'Nov', value: 5200 },
      { name: 'Dec', value: 5800 }
    ],
    volunteerHours: [
      { name: 'Week 1', value: 120 },
      { name: 'Week 2', value: 145 },
      { name: 'Week 3', value: 132 },
      { name: 'Week 4', value: 168 },
      { name: 'Week 5', value: 155 }
    ],
    wasteReduction: [
      { name: 'Q1', value: 1200 },
      { name: 'Q2', value: 1450 },
      { name: 'Q3', value: 1680 },
      { name: 'Q4', value: 1920 }
    ]
  };

  // Mock achievements data
  const achievements = [
    {
      title: "First Donation",
      description: "Made your first food donation to the community",
      icon: "Heart",
      earned: true,
      category: "donation"
    },
    {
      title: "Consistent Giver",
      description: "Donated food for 5 consecutive months",
      icon: "Calendar",
      earned: true,
      category: "donation"
    },
    {
      title: "Community Champion",
      description: "Helped serve 100+ families in your neighborhood",
      icon: "Award",
      earned: false,
      progress: 89,
      target: 100,
      category: "milestone"
    },
    {
      title: "Volunteer Hero",
      description: "Completed 50 hours of volunteer service",
      icon: "Users",
      earned: false,
      progress: 32,
      target: 50,
      category: "volunteer"
    },
    {
      title: "Eco Warrior",
      description: "Prevented 500 lbs of food waste",
      icon: "Leaf",
      earned: true,
      category: "community"
    },
    {
      title: "Social Connector",
      description: "Referred 10 friends to join FoodBridge",
      icon: "Share2",
      earned: false,
      progress: 6,
      target: 10,
      category: "community"
    }
  ];

  // Mock leaderboard data
  const leaderboardData = [
    {
      rank: 1,
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      impact: 2847,
      category: "meals"
    },
    {
      rank: 2,
      name: "Michael Rodriguez",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      impact: 2156,
      category: "meals"
    },
    {
      rank: 3,
      name: "Emily Johnson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      impact: 1923,
      category: "meals"
    },
    {
      rank: 4,
      name: "David Park",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      impact: 1247,
      category: "meals",
      isCurrentUser: true
    },
    {
      rank: 5,
      name: "Lisa Thompson",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
      impact: 1089,
      category: "meals"
    }
  ];

  // Mock recent activities
  const recentActivities = [
    {
      type: "donation",
      title: "Food Donation Completed",
      description: "Donated 25 meals to Downtown Community Kitchen. Your contribution helped serve dinner to 25 families in need.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      status: "completed",
      impact: "+25 meals"
    },
    {
      type: "pickup",
      title: "Pickup Scheduled",
      description: "Volunteer pickup scheduled for tomorrow at 2:00 PM from Sunset Restaurant. 40 meals expected.",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      status: "pending",
      impact: "+40 meals"
    },
    {
      type: "milestone",
      title: "Achievement Unlocked!",
      description: "Congratulations! You've reached the 'Consistent Giver' milestone by donating for 5 consecutive months.",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      status: "completed"
    },
    {
      type: "volunteer",
      title: "Volunteer Session",
      description: "Completed 4-hour volunteer session at Central Food Hub. Helped sort and package donations for distribution.",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      status: "completed",
      impact: "+4 hours"
    },
    {
      type: "feedback",
      title: "Recipient Feedback",
      description: "Maria from Hope Family Center shared: \'Thank you for the fresh vegetables! My kids loved the healthy meal.'",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      status: "completed"
    }
  ];

  // Mock quick actions
  const quickActions = [
    {
      title: "Schedule Donation",
      description: "Set up your next food donation pickup",
      icon: "Calendar",
      actionText: "Schedule Now",
      variant: "primary",
      onAction: () => console.log("Navigate to donation scheduling")
    },
    {
      title: "Find Volunteers",
      description: "Connect with local volunteers for pickup",
      icon: "Users",
      actionText: "Find Help",
      variant: "secondary",
      onAction: () => console.log("Navigate to volunteer finder")
    },
    {
      title: "Share Impact",
      description: "Celebrate your achievements on social media",
      icon: "Share2",
      actionText: "Share Story",
      variant: "accent",
      onAction: () => console.log("Open social sharing")
    },
    {
      title: "Emergency Need",
      description: "Respond to urgent community food requests",
      icon: "AlertTriangle",
      actionText: "Help Now",
      variant: "energetic",
      onAction: () => console.log("Navigate to emergency needs")
    }
  ];

  const tabs = [
    { key: 'personal', label: 'Personal Impact', icon: 'User' },
    { key: 'community', label: 'Community Metrics', icon: 'Users' },
    { key: 'achievements', label: 'Achievements', icon: 'Award' },
    { key: 'leaderboard', label: 'Leaderboard', icon: 'Trophy' }
  ];

  const timeRanges = [
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' },
    { key: 'quarter', label: 'This Quarter' },
    { key: 'year', label: 'This Year' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="font-headline text-4xl md:text-5xl text-foreground font-bold mb-4">
                  Your Impact Dashboard
                </h1>
                <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
                  Track your personal contributions and see how your generosity creates ripples of positive change in the community.
                </p>
              </motion.div>
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 text-center">
                <div className="font-headline text-2xl text-primary font-bold">1,247</div>
                <div className="font-body text-sm text-muted-foreground">Total Meals</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 text-center">
                <div className="font-headline text-2xl text-success font-bold">89</div>
                <div className="font-body text-sm text-muted-foreground">Families Served</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 text-center">
                <div className="font-headline text-2xl text-secondary font-bold">342</div>
                <div className="font-body text-sm text-muted-foreground">Lbs Saved</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 text-center">
                <div className="font-headline text-2xl text-accent font-bold">156</div>
                <div className="font-body text-sm text-muted-foreground">CO₂ Reduced</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Dashboard */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Dashboard Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
              {/* Tabs */}
              <div className="flex flex-wrap gap-2">
                {tabs?.map((tab) => (
                  <Button
                    key={tab?.key}
                    variant={activeTab === tab?.key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab(tab?.key)}
                    iconName={tab?.icon}
                    iconPosition="left"
                    iconSize={16}
                    className={activeTab === tab?.key ? 'bg-primary hover:bg-primary/90' : ''}
                  >
                    {tab?.label}
                  </Button>
                ))}
              </div>

              {/* Time Range Selector */}
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-muted-foreground" strokeWidth={2} />
                <div className="flex gap-1">
                  {timeRanges?.map((range) => (
                    <Button
                      key={range?.key}
                      variant={timeRange === range?.key ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setTimeRange(range?.key)}
                      className={timeRange === range?.key ? 'bg-accent hover:bg-accent/90' : ''}
                    >
                      {range?.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-8">
              {/* Personal Impact Tab */}
              {activeTab === 'personal' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  {/* Personal Impact Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {personalImpactData?.map((data, index) => (
                      <PersonalImpactCard key={index} {...data} />
                    ))}
                  </div>

                  {/* Impact Projection */}
                  <ImpactProjection />

                  {/* Recent Activity */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-headline text-lg text-foreground font-semibold">
                        Recent Activity
                      </h3>
                      <Button variant="ghost" size="sm" iconName="ExternalLink" iconPosition="right" iconSize={14}>
                        View All
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {recentActivities?.slice(0, 5)?.map((activity, index) => (
                        <RecentActivityItem key={index} {...activity} />
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h3 className="font-headline text-lg text-foreground font-semibold mb-6">
                      Quick Actions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {quickActions?.map((action, index) => (
                        <QuickActionCard key={index} {...action} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Community Metrics Tab */}
              {activeTab === 'community' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  {/* Community Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-card border border-border rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon name="Users" size={24} className="text-primary" strokeWidth={2} />
                      </div>
                      <div className="font-headline text-3xl text-foreground font-bold mb-2">2,847</div>
                      <div className="font-body text-sm text-muted-foreground">Active Community Members</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon name="Building2" size={24} className="text-success" strokeWidth={2} />
                      </div>
                      <div className="font-headline text-3xl text-foreground font-bold mb-2">156</div>
                      <div className="font-body text-sm text-muted-foreground">Partner Organizations</div>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon name="MapPin" size={24} className="text-accent" strokeWidth={2} />
                      </div>
                      <div className="font-headline text-3xl text-foreground font-bold mb-2">23</div>
                      <div className="font-body text-sm text-muted-foreground">Neighborhoods Served</div>
                    </div>
                  </div>

                  {/* Community Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <CommunityMetricsChart
                      data={communityChartsData?.monthlyDonations}
                      type="bar"
                      title="Monthly Community Donations"
                      color="#D2691E"
                    />
                    <CommunityMetricsChart
                      data={communityChartsData?.volunteerHours}
                      type="line"
                      title="Weekly Volunteer Hours"
                      color="#8FBC8F"
                    />
                  </div>

                  <CommunityMetricsChart
                    data={communityChartsData?.wasteReduction}
                    type="area"
                    title="Quarterly Food Waste Reduction"
                    color="#FFB347"
                  />
                </motion.div>
              )}

              {/* Achievements Tab */}
              {activeTab === 'achievements' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  {/* Achievement Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 text-center">
                      <div className="font-headline text-3xl text-primary font-bold mb-2">3</div>
                      <div className="font-body text-sm text-muted-foreground">Badges Earned</div>
                    </div>
                    <div className="bg-gradient-to-br from-secondary/10 to-success/10 border border-secondary/20 rounded-lg p-6 text-center">
                      <div className="font-headline text-3xl text-secondary font-bold mb-2">3</div>
                      <div className="font-body text-sm text-muted-foreground">In Progress</div>
                    </div>
                    <div className="bg-gradient-to-br from-accent/10 to-warning/10 border border-accent/20 rounded-lg p-6 text-center">
                      <div className="font-headline text-3xl text-accent font-bold mb-2">67%</div>
                      <div className="font-body text-sm text-muted-foreground">Completion Rate</div>
                    </div>
                  </div>

                  {/* Achievement Badges */}
                  <div>
                    <h3 className="font-headline text-lg text-foreground font-semibold mb-6">
                      Your Achievements
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {achievements?.map((achievement, index) => (
                        <AchievementBadge key={index} {...achievement} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Leaderboard Tab */}
              {activeTab === 'leaderboard' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  {/* Leaderboard Header */}
                  <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-headline text-lg text-foreground font-semibold mb-2">
                          Community Leaderboard
                        </h3>
                        <p className="font-body text-sm text-muted-foreground">
                          Celebrating our top contributors this month
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="font-headline text-2xl text-primary font-bold">#4</div>
                        <div className="font-body text-xs text-muted-foreground">Your Rank</div>
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard List */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="space-y-3">
                      {leaderboardData?.map((user, index) => (
                        <LeaderboardCard key={index} {...user} />
                      ))}
                    </div>
                  </div>

                  {/* Leaderboard Categories */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-card border border-border rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon name="Utensils" size={24} className="text-primary" strokeWidth={2} />
                      </div>
                      <div className="font-headline text-lg text-foreground font-semibold mb-2">
                        Most Meals Donated
                      </div>
                      <div className="font-body text-sm text-muted-foreground mb-3">
                        Sarah Chen - 2,847 meals
                      </div>
                      <Button variant="outline" size="sm" fullWidth>
                        View Category
                      </Button>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon name="Clock" size={24} className="text-secondary" strokeWidth={2} />
                      </div>
                      <div className="font-headline text-lg text-foreground font-semibold mb-2">
                        Most Volunteer Hours
                      </div>
                      <div className="font-body text-sm text-muted-foreground mb-3">
                        Michael Rodriguez - 156 hours
                      </div>
                      <Button variant="outline" size="sm" fullWidth>
                        View Category
                      </Button>
                    </div>
                    <div className="bg-card border border-border rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon name="Recycle" size={24} className="text-success" strokeWidth={2} />
                      </div>
                      <div className="font-headline text-lg text-foreground font-semibold mb-2">
                        Most Waste Reduced
                      </div>
                      <div className="font-body text-sm text-muted-foreground mb-3">
                        Emily Johnson - 892 lbs
                      </div>
                      <Button variant="outline" size="sm" fullWidth>
                        View Category
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-headline text-3xl md:text-4xl text-foreground font-bold mb-4">
                Ready to Increase Your Impact?
              </h2>
              <p className="font-body text-lg text-muted-foreground mb-8">
                Your generosity is making a real difference. Let's continue building a stronger, more connected community together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Heart"
                  iconPosition="left"
                  iconSize={20}
                  className="bg-primary hover:bg-primary/90 shadow-warm"
                >
                  Schedule Next Donation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Users"
                  iconPosition="left"
                  iconSize={20}
                  className="border-primary/20 text-primary hover:bg-primary/5"
                >
                  Invite Friends
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-mesh rounded-lg flex items-center justify-center">
                <Icon name="Wheat" size={18} color="white" strokeWidth={2.5} />
              </div>
              <span className="font-headline text-lg text-foreground font-bold">
                FoodBridge
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>© {new Date()?.getFullYear()} FoodBridge. All rights reserved.</span>
              <div className="flex items-center space-x-4">
                <button className="hover:text-primary transition-smooth">Privacy</button>
                <button className="hover:text-primary transition-smooth">Terms</button>
                <button className="hover:text-primary transition-smooth">Support</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ImpactDashboard;
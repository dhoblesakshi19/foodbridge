import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DonationPortalMultiStepFlow from './pages/donation-portal-multi-step-flow';
import ImpactDashboard from './pages/impact-dashboard-personal-community-analytics';
import NGODirectory from './pages/ngo-directory-verified-organizations';
import HomepageCommunityImpactHub from './pages/homepage-community-impact-hub';
import LocalHubPage from './pages/local-hub-pages-city-specific-impact';
import CommunityStoriesPage from './pages/community-stories-transformation-narratives';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CommunityStoriesPage />} />
        <Route path="/donation-portal-multi-step-flow" element={<DonationPortalMultiStepFlow />} />
        <Route path="/impact-dashboard-personal-community-analytics" element={<ImpactDashboard />} />
        <Route path="/ngo-directory-verified-organizations" element={<NGODirectory />} />
        <Route path="/homepage-community-impact-hub" element={<HomepageCommunityImpactHub />} />
        <Route path="/local-hub-pages-city-specific-impact" element={<LocalHubPage />} />
        <Route path="/community-stories-transformation-narratives" element={<CommunityStoriesPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

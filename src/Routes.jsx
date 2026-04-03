import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CommandCenterHomepage from './pages/command-center-homepage';
import CredentialsArchiveResume from './pages/credentials-archive-resume';
import SecureChannelContact from './pages/secure-channel-contact';
import OperatorProfileAbout from './pages/operator-profile-about';
import TechnicalArsenalSkills from './pages/technical-arsenal-skills';
import MissionReportsProjects from './pages/mission-reports-projects';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CommandCenterHomepage />} />
        <Route path="/command-center-homepage" element={<CommandCenterHomepage />} />
        {/* <Route path="/credentials-archive-resume" element={<CredentialsArchiveResume />} /> */}
        <Route path="/secure-channel-contact" element={<SecureChannelContact />} />
        <Route path="/operator-profile-about" element={<OperatorProfileAbout />} />
        <Route path="/technical-arsenal-skills" element={<TechnicalArsenalSkills />} />
        {/* <Route path="/mission-reports-projects" element={<MissionReportsProjects />} /> */}
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

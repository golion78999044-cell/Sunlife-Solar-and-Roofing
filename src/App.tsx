/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Layout, type PageRoute } from './components/Layout';
import { StaffLeadPortalModal } from './components/StaffLeadPortalModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { EstimatorPage } from './pages/EstimatorPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['/', '/services', '/estimator', '/projects', '/contact'];

function getInitialRoute(): PageRoute {
  const path = window.location.pathname as PageRoute;
  return VALID_ROUTES.includes(path) ? path : '/';
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Application error boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B1120] p-6 text-center text-white">
          <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            Please refresh the page, or call Sunlife Solar and Roofing directly at (949) 377-1451.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0F172A]"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getInitialRoute);
  const [estimatorZip, setEstimatorZip] = useState('92612');
  const [staffModalOpen, setStaffModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (route: PageRoute) => {
    if (route !== currentRoute) {
      window.history.pushState({}, '', route);
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
        <Layout
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onOpenStaffPortal={() => setStaffModalOpen(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentRoute === '/' && (
                <HomePage
                  estimatorZip={estimatorZip}
                  onUpdateZip={setEstimatorZip}
                  onNavigate={handleNavigate}
                />
              )}
              {currentRoute === '/services' && <ServicesPage onNavigate={handleNavigate} />}
              {currentRoute === '/estimator' && (
                <EstimatorPage estimatorZip={estimatorZip} onNavigate={handleNavigate} />
              )}
              {currentRoute === '/projects' && <ProjectsPage onNavigate={handleNavigate} />}
              {currentRoute === '/contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </Layout>

        <StaffLeadPortalModal
          open={staffModalOpen}
          onClose={() => setStaffModalOpen(false)}
        />
      </MotionConfig>
    </AppErrorBoundary>
  );
}

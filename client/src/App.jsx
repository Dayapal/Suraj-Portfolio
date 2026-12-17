import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { SettingsProvider } from './context/SettingsContext';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/admin/AdminLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ArtworkDetailPage = lazy(() => import('./pages/ArtworkDetailPage'));
const SculpturesPage = lazy(() => import('./pages/SculpturesPage'));
const PaintingsPage = lazy(() => import('./pages/PaintingsPage'));
const InteriorWallArtPage = lazy(() => import('./pages/InteriorWallArtPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminArtworksPage = lazy(() => import('./pages/admin/AdminArtworksPage'));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage'));
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage'));
const AdminInquiriesPage = lazy(() => import('./pages/admin/AdminInquiriesPage'));
const AdminTestimonialsPage = lazy(() =>
  import('./pages/admin/AdminTestimonialsPage')
);
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#171614] text-xs uppercase tracking-[0.25em] text-[#C6A77B]">
      Loading Gallery...
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <SettingsProvider>
          <AuthProvider>
            <BrowserRouter>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  {/* Public Gallery Routes */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/artwork/:slug" element={<ArtworkDetailPage />} />
                    <Route path="/sculptures" element={<SculpturesPage />} />
                    <Route path="/paintings" element={<PaintingsPage />} />
                    <Route
                      path="/interior-wall-art"
                      element={<InteriorWallArtPage />}
                    />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route
                      path="/projects/:slug"
                      element={<ProjectDetailPage />}
                    />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route
                      path="/privacy-policy"
                      element={<LegalPage mode="privacy" />}
                    />
                    <Route
                      path="/terms-and-conditions"
                      element={<LegalPage mode="terms" />}
                    />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>

                  {/* Admin CMS Routes */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="artworks" element={<AdminArtworksPage />} />
                    <Route path="projects" element={<AdminProjectsPage />} />
                    <Route path="services" element={<AdminServicesPage />} />
                    <Route path="inquiries" element={<AdminInquiriesPage />} />
                    <Route
                      path="testimonials"
                      element={<AdminTestimonialsPage />}
                    />
                    <Route path="settings" element={<AdminSettingsPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </AuthProvider>
        </SettingsProvider>
      </MotionConfig>
    </HelmetProvider>
  );
}

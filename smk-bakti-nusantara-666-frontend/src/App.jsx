import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisiMisi from './components/VisiMisi';
import ProgramKeahlian from './components/ProgramKeahlian';
import Galeri from './components/Galeri';
import BeritaAgenda from './components/BeritaAgenda';
import MitraIndustri from './components/MitraIndustri';
import Footer from './components/Footer';
import PPDBPage from './pages/PPDBPage';
import BKKPage from './pages/BKKPage';
import KurikulumPage from './pages/KurikulumPage';
import RPLPage from './pages/RPLPage';
import TKJPage from './pages/TKJPage';
import GaleriPage from './pages/GaleriPage';
import BeritaPage from './pages/BeritaPage';
import VisiMisiPage from './pages/VisiMisiPage';
import SejarahPage from './pages/SejarahPage';
import KontakPage from './pages/KontakPage';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBerita from './pages/admin/AdminBerita';
import AdminGaleri from './pages/admin/AdminGaleri';
import AdminBKK from './pages/admin/AdminBKK';
import AdminPPDB from './pages/admin/AdminPPDB';
import AdminPesan from './pages/admin/AdminPesan';

// Layout Wrapper for the Public Website
const PublicLayout = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

// Layout Wrapper for the Homepage
const Home = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    <Hero />
    <VisiMisi />
    <ProgramKeahlian />
    <Galeri />
    <BeritaAgenda />
    <MitraIndustri />
  </motion.div>
);

// Placeholder for other pages to avoid routing errors
const PagePlaceholder = ({ title }) => (
  <div className="section min-h-screen flex items-center justify-center text-center">
    <div>
      <h2 className="text-5xl font-bold mb-4">{title}</h2>
      <p className="text-text-dim mb-8">Halaman ini sedang dalam pengembangan.</p>
      <a href="/" className="btn btn-primary">Kembali ke Beranda</a>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />

            {/* Layanan */}
            <Route path="/layanan/ppdb" element={<PPDBPage />} />
            <Route path="/layanan/bkk-lowongan" element={<BKKPage />} />

            {/* Akademik */}
            <Route path="/akademik/kurikulum" element={<KurikulumPage />} />
            <Route path="/akademik/rpl" element={<RPLPage />} />
            <Route path="/akademik/tkj" element={<TKJPage />} />
            <Route path="/akademik/modul" element={<PagePlaceholder title="Modul Pembelajaran" />} />

            {/* Kesiswaan */}
            <Route path="/kesiswaan/galeri" element={<GaleriPage />} />
            <Route path="/kesiswaan/berita-agenda" element={<BeritaPage />} />

            {/* Profil */}
            <Route path="/profil/sejarah" element={<SejarahPage />} />
            <Route path="/profil/visi-misi" element={<VisiMisiPage />} />
            <Route path="/profil/fasilitas" element={<PagePlaceholder title="Fasilitas" />} />

            {/* Kontak */}
            <Route path="/kontak" element={<KontakPage />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin', 'guru_bkk', 'guru_ppdb', 'guru_humas']} />}>
            <Route element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="berita" element={<AdminBerita />} />
              <Route path="galeri" element={<AdminGaleri />} />
              <Route path="bkk" element={<AdminBKK />} />
              <Route path="ppdb" element={<AdminPPDB />} />
              <Route path="pesan" element={<AdminPesan />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

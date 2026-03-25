import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, LayoutTemplate } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
      setActiveDropdown(null);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navItems = [
    {
      name: 'Layanan',
      path: '/layanan',
      dropdown: [
        { name: 'PPDB', path: '/layanan/ppdb' },
        { name: 'BKK & Lowongan', path: '/layanan/bkk-lowongan' }
      ]
    },
    {
      name: 'Akademik',
      path: '/akademik',
      dropdown: [
        { name: 'Kurikulum', path: '/akademik/kurikulum' },
        { name: 'Rekayasa Perangkat Lunak', path: '/akademik/rpl' },
        { name: 'Teknik Komputer & Jaringan', path: '/akademik/tkj' }
      ]
    },
    {
      name: 'Kesiswaan',
      path: '/kesiswaan',
      dropdown: [
        { name: 'Galeri', path: '/kesiswaan/galeri' },
        { name: 'Berita & Agenda', path: '/kesiswaan/berita-agenda' }
      ]
    },
    {
      name: 'Profil',
      path: '/profil',
      dropdown: [
        { name: 'Sejarah', path: '/profil/sejarah' },
        { name: 'Visi & Misi', path: '/profil/visi-misi' }
      ]
    },
    { name: 'Kontak', path: '/kontak' }
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed w-full z-50 border-b"
      style={{ backgroundColor: '#f3f4f6' }}
    >
      <div className="container">
        <div className="flex justify-between items-center" style={{ height: '72px' }}>

          {/* Logo with structured text sizing */}
          <Link to="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-active rounded-md">
            <LayoutTemplate size={24} strokeWidth={1.5} className="text-primary" />
            <span className="font-semibold text-base tracking-tight text-primary">SMK Bakti Nusantara</span>
          </Link>

          {/* Desktop Menu - Proper text-sm spacing and interaction */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <button className="flex items-center gap-2 text-sm font-medium text-muted hover:text-primary transition-colors py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-active rounded-md">
                    {item.name}
                    <ChevronDown size={14} className="opacity-70 transition-transform duration-300" style={{ transform: activeDropdown === index ? 'rotate(180deg)' : 'none' }} />
                  </button>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block text-sm font-medium transition-colors py-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-active ${isActive ? 'text-primary' : 'text-muted hover:text-primary'}`
                    }
                  >
                    {item.name}
                  </NavLink>
                )}

                {/* Dropdown Menu - Standardized padding and sizing */}
                <AnimatePresence>
                  {item.dropdown && activeDropdown === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-max min-w-[240px] bg-white shadow-lg rounded-xl overflow-hidden"
                    >
                      <div className="py-2">
                        {item.dropdown.map((dropItem, dropIndex) => (
                          <NavLink
                            key={dropIndex}
                            to={dropItem.path}
                            className={({ isActive }) =>
                              `block px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${isActive ? 'bg-subtle text-active' : 'text-primary hover:bg-subtle hover:text-active'}`
                            }
                          >
                            {dropItem.name}
                          </NavLink>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* CTA Button using inline styles as reference image requires specific gray button */}
            <div className="ml-4">
              <button className="btn btn-nav-cta text-sm">
                Hubungi Kami
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle - Large tap target (44x44 min) */}
          <button
            className="lg:hidden p-3 -mr-3 text-primary hover:opacity-70 transition-opacity rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b overflow-hidden shadow-lg lg:hidden"
          >
            <div className="flex flex-col p-4 max-h-[80vh] overflow-y-auto no-scrollbar">
              {navItems.map((item, index) => (
                <div key={index} className="border-b last:border-0 border-gray-100">
                  {item.dropdown ? (
                    <>
                      <div className="px-4 py-4 font-medium text-primary text-sm bg-gray-50/50">
                        {item.name}
                      </div>
                      <div className="flex flex-col bg-subtle">
                        {item.dropdown.map((dropItem, dropIndex) => (
                          <NavLink
                            key={dropIndex}
                            to={dropItem.path}
                            className="px-8 py-3.5 text-sm font-medium text-muted hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary"
                          >
                            {dropItem.name}
                          </NavLink>
                        ))}
                      </div>
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      className="block px-4 py-4 font-medium text-primary text-sm hover:text-active transition-colors"
                    >
                      {item.name}
                    </NavLink>
                  )}
                </div>
              ))}

              <div className="mt-6 px-4 pb-6">
                <button className="btn w-full text-sm" style={{ backgroundColor: '#e5e7eb', border: '1px solid #d1d5db', color: '#374151', fontWeight: '500' }}>
                  Hubungi Kami
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

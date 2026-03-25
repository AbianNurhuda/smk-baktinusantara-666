import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    LayoutDashboard,
    FileText,
    Image as ImageIcon,
    Briefcase,
    Users,
    Mail,
    LogOut,
    Menu,
    X,
    ChevronRight,
} from 'lucide-react';

const AdminLayout = () => {
    const { user, role, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    const navItems = [
        { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'guru_bkk', 'guru_ppdb', 'guru_humas'], accent: '#38bdf8' },
        { path: '/admin/berita', icon: FileText, label: 'Berita & Agenda', roles: ['admin', 'guru_humas'], accent: '#a78bfa' },
        { path: '/admin/galeri', icon: ImageIcon, label: 'Galeri', roles: ['admin', 'guru_humas'], accent: '#34d399' },
        { path: '/admin/bkk', icon: Briefcase, label: 'Lowongan BKK', roles: ['admin', 'guru_bkk'], accent: '#fb923c' },
        { path: '/admin/ppdb', icon: Users, label: 'Data PPDB', roles: ['admin', 'guru_ppdb'], accent: '#f472b6' },
        { path: '/admin/pesan', icon: Mail, label: 'Pesan Kontak', roles: ['admin', 'guru_humas'], accent: '#4ade80' },
    ];

    const filteredNavItems = navItems.filter(item => item.roles.includes(role));

    const displayRole = {
        'admin': 'Administrator',
        'guru_bkk': 'Guru BKK',
        'guru_ppdb': 'Guru PPDB',
        'guru_humas': 'Guru Humas'
    }[role] || role;

    const currentPage = navItems.find(n => location.pathname.startsWith(n.path))?.label || 'Dashboard';
    const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U';

    return (
        <div style={{
            display: 'flex', height: '100vh',
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            background: '#0f172a',
            overflow: 'hidden',
        }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
                @keyframes slideIn { from{transform:translateX(-100%);} to{transform:translateX(0);} }
                @keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
                .admin-nav-link { transition: all 0.2s ease; }
                .admin-nav-link:hover { background: rgba(255,255,255,0.07) !important; }
                .admin-content-scroll { scrollbar-width: thin; scrollbar-color: #1e293b transparent; }
                .admin-content-scroll::-webkit-scrollbar { width: 4px; }
                .admin-content-scroll::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
                .logout-btn:hover { background: rgba(239,68,68,0.1) !important; color: #f87171 !important; }
            `}</style>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    style={{
                        position: 'fixed', inset: 0,
                        background: 'rgba(0,0,0,0.7)', zIndex: 20,
                        animation: 'fadeIn 0.2s ease',
                    }}
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* ── Sidebar ──────────────────────────────────── */}
            <aside style={{
                width: 260,
                background: 'linear-gradient(180deg, #0f172a 0%, #0f172a 100%)',
                borderRight: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', flexDirection: 'column',
                flexShrink: 0,
                position: 'fixed', inset: '0 auto 0 0',
                transform: isSidebarOpen ? 'translateX(0)' : undefined,
                zIndex: 30,
            }}
                className={`${!isSidebarOpen ? 'lg-sidebar' : ''}`}
            >
                {/* Logo */}
                <div style={{
                    padding: '28px 24px 20px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                    <div>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            background: 'rgba(56,189,248,0.1)',
                            border: '1px solid rgba(56,189,248,0.2)',
                            borderRadius: 10, padding: '5px 12px',
                            marginBottom: 8,
                        }}>
                            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#38bdf8' }} />
                            <span style={{ color: '#38bdf8', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                                Admin Portal
                            </span>
                        </div>
                        <div style={{ color: '#f1f5f9', fontWeight: 800, fontSize: 17, letterSpacing: '-0.02em' }}>
                            SMK Bakti<span style={{ color: '#38bdf8' }}> Nusantara</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', display: 'none' }}
                        id="close-sidebar-btn"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, overflowY: 'auto', padding: '16px 12px' }} className="admin-content-scroll">
                    <p style={{
                        color: 'rgba(100,116,139,0.6)', fontSize: 10, fontWeight: 700,
                        letterSpacing: '0.15em', textTransform: 'uppercase',
                        padding: '0 12px', marginBottom: 8,
                    }}>Navigasi</p>
                    {filteredNavItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsSidebarOpen(false)}
                            className="admin-nav-link"
                            style={({ isActive }) => ({
                                display: 'flex', alignItems: 'center', gap: 12,
                                padding: '11px 14px',
                                borderRadius: 12, marginBottom: 4,
                                textDecoration: 'none',
                                background: isActive
                                    ? `linear-gradient(90deg, ${item.accent}18 0%, transparent 100%)`
                                    : 'transparent',
                                border: isActive ? `1px solid ${item.accent}25` : '1px solid transparent',
                                color: isActive ? item.accent : 'rgba(148,163,184,0.8)',
                                fontWeight: isActive ? 600 : 400,
                                fontSize: 14,
                                position: 'relative',
                            })}
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <div style={{
                                            position: 'absolute', left: 0, top: '50%',
                                            transform: 'translateY(-50%)',
                                            width: 3, height: 20, borderRadius: '0 3px 3px 0',
                                            background: navItems.find(n => n.path === item.path)?.accent,
                                        }} />
                                    )}
                                    <item.icon size={17} style={{ flexShrink: 0 }} />
                                    <span style={{ flex: 1 }}>{item.label}</span>
                                    {isActive && <ChevronRight size={14} style={{ opacity: 0.5 }} />}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* User & Logout */}
                <div style={{
                    padding: '16px 12px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 14px',
                        borderRadius: 12,
                        background: 'rgba(255,255,255,0.04)',
                        marginBottom: 8,
                    }}>
                        <div style={{
                            width: 36, height: 36, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: 800, fontSize: 13, flexShrink: 0,
                            boxShadow: '0 4px 12px rgba(14,165,233,0.3)',
                        }}>
                            {initials}
                        </div>
                        <div style={{ overflow: 'hidden', flex: 1 }}>
                            <p style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 13, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {user?.name}
                            </p>
                            <p style={{ color: '#38bdf8', fontSize: 11, margin: 0, fontWeight: 500 }}>{displayRole}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="logout-btn"
                        style={{
                            display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                            padding: '10px 14px', borderRadius: 12,
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            color: 'rgba(148,163,184,0.6)', fontSize: 13, fontWeight: 500,
                            fontFamily: 'inherit', transition: 'all 0.2s',
                        }}
                    >
                        <LogOut size={16} />
                        Keluar
                    </button>
                </div>
            </aside>

            {/* ── Main Content ─────────────────────────────── */}
            <main style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                marginLeft: 260,
                background: '#0f172a',
                minWidth: 0,
            }}>
                {/* Top Header */}
                <header style={{
                    height: 64, flexShrink: 0,
                    background: 'rgba(15,23,42,0.95)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center',
                    padding: '0 28px',
                    gap: 16,
                    position: 'sticky', top: 0, zIndex: 10,
                }}>
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        style={{
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 8, padding: '6px', cursor: 'pointer', color: '#94a3b8',
                            display: 'flex', alignItems: 'center',
                        }}
                    >
                        <Menu size={18} />
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ color: 'rgba(100,116,139,0.6)', fontSize: 13 }}>Admin</span>
                        <ChevronRight size={13} style={{ color: 'rgba(100,116,139,0.4)' }} />
                        <span style={{ color: '#f1f5f9', fontSize: 13, fontWeight: 600 }}>{currentPage}</span>
                    </div>

                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            padding: '6px 12px',
                            background: 'rgba(56,189,248,0.08)',
                            border: '1px solid rgba(56,189,248,0.15)',
                            borderRadius: 100,
                        }}>
                            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80' }} />
                            <span style={{ color: '#94a3b8', fontSize: 12, fontWeight: 500 }}>
                                {user?.name} · {displayRole}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div style={{
                    flex: 1, overflowY: 'auto', padding: '28px',
                    background: '#0f172a',
                }} className="admin-content-scroll">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;

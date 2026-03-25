import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../utils/api';
import {
    ShieldCheck, FileText, Image as ImageIcon, Briefcase,
    Users, Mail, ArrowRight, TrendingUp, Activity,
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, accent, loading, delay = 0 }) => (
    <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: '24px',
        animation: `fadeUp 0.6s ease ${delay}s both`,
        transition: 'border-color 0.2s, transform 0.2s',
        cursor: 'default',
    }}
        onMouseEnter={e => {
            e.currentTarget.style.borderColor = `${accent}44`;
            e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
            e.currentTarget.style.transform = 'translateY(0)';
        }}
    >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `${accent}18`, border: `1px solid ${accent}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <Icon size={20} color={accent} />
            </div>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 4,
                color: '#4ade80', fontSize: 11, fontWeight: 600,
            }}>
                <TrendingUp size={11} /> Aktif
            </div>
        </div>
        <div style={{ color: 'rgba(148,163,184,0.7)', fontSize: 12, fontWeight: 500, marginBottom: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {label}
        </div>
        <div style={{ color: '#f1f5f9', fontSize: 34, fontWeight: 800, lineHeight: 1 }}>
            {loading ? (
                <div style={{ width: 60, height: 30, background: 'rgba(255,255,255,0.05)', borderRadius: 8, animation: 'pulse 1.5s ease infinite' }} />
            ) : value}
        </div>
    </div>
);

const QuickLinkCard = ({ icon: Icon, title, desc, to, accent, delay = 0 }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(to)}
            style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14, padding: '18px 20px',
                cursor: 'pointer', animation: `fadeUp 0.6s ease ${delay}s both`,
                transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 14,
            }}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${accent}44`;
                e.currentTarget.style.background = `${accent}08`;
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            }}
        >
            <div style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: `${accent}18`, border: `1px solid ${accent}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <Icon size={18} color={accent} />
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 14 }}>{title}</div>
                <div style={{ color: 'rgba(100,116,139,0.8)', fontSize: 12, marginTop: 2 }}>{desc}</div>
            </div>
            <ArrowRight size={15} style={{ color: 'rgba(100,116,139,0.5)' }} />
        </div>
    );
};

const AdminDashboard = () => {
    const { user, role } = useAuth();
    const [stats, setStats] = useState({ articles: 0, jobs: 0, ppdb: 0, messages: 0 });
    const [loading, setLoading] = useState(true);

    const displayRole = {
        'admin': 'Administrator',
        'guru_bkk': 'Guru BKK',
        'guru_ppdb': 'Guru PPDB',
        'guru_humas': 'Guru Humas'
    }[role] || role;

    const hour = new Date().getHours();
    const greeting = hour < 11 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const results = await Promise.allSettled([
                    apiFetch('/api/admin/articles').then(r => r.json()),
                    apiFetch('/api/admin/jobs').then(r => r.json()),
                    apiFetch('/api/admin/ppdb').then(r => r.json()),
                    apiFetch('/api/admin/messages').then(r => r.json()),
                ]);
                setStats({
                    articles: results[0].status === 'fulfilled' ? (results[0].value?.data?.length ?? results[0].value?.length ?? 0) : 0,
                    jobs: results[1].status === 'fulfilled' ? (results[1].value?.data?.length ?? results[1].value?.length ?? 0) : 0,
                    ppdb: results[2].status === 'fulfilled' ? (results[2].value?.data?.length ?? results[2].value?.length ?? 0) : 0,
                    messages: results[3].status === 'fulfilled' ? (results[3].value?.data?.length ?? results[3].value?.length ?? 0) : 0,
                });
            } catch (_) {}
            setLoading(false);
        };
        fetchStats();
    }, []);

    const allStatCards = [
        { icon: FileText, label: 'Artikel & Berita', value: stats.articles, accent: '#a78bfa', roles: ['admin', 'guru_humas'], to: '/admin/berita' },
        { icon: ImageIcon, label: 'Foto Galeri', value: stats.articles, accent: '#34d399', roles: ['admin', 'guru_humas'], to: '/admin/galeri' },
        { icon: Briefcase, label: 'Lowongan BKK', value: stats.jobs, accent: '#fb923c', roles: ['admin', 'guru_bkk'], to: '/admin/bkk' },
        { icon: Users, label: 'Pendaftar PPDB', value: stats.ppdb, accent: '#f472b6', roles: ['admin', 'guru_ppdb'], to: '/admin/ppdb' },
        { icon: Mail, label: 'Pesan Masuk', value: stats.messages, accent: '#4ade80', roles: ['admin', 'guru_humas'], to: '/admin/pesan' },
        { icon: ShieldCheck, label: 'RBAC Aktif', value: 'ON', accent: '#38bdf8', roles: ['admin', 'guru_bkk', 'guru_ppdb', 'guru_humas'], to: null },
    ];

    const visibleCards = allStatCards.filter(c => c.roles.includes(role));
    const quickLinks = visibleCards.filter(c => c.to);

    return (
        <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
            <style>{`
                @keyframes fadeUp { from{opacity:0;transform:translateY(16px);} to{opacity:1;transform:translateY(0);} }
                @keyframes pulse { 0%,100%{opacity:0.5;} 50%{opacity:1;} }
            `}</style>

            {/* Welcome Banner */}
            <div style={{
                background: 'linear-gradient(135deg, rgba(14,165,233,0.12) 0%, rgba(56,189,248,0.05) 50%, transparent 100%)',
                border: '1px solid rgba(56,189,248,0.15)',
                borderRadius: 20, padding: '28px 32px',
                marginBottom: 28,
                animation: 'fadeUp 0.5s ease',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* Decorative orb */}
                <div style={{
                    position: 'absolute', right: -60, top: -60,
                    width: 200, height: 200, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                        width: 52, height: 52, borderRadius: 16, flexShrink: 0,
                        background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 8px 24px rgba(14,165,233,0.35)',
                    }}>
                        <Activity size={24} color="#fff" />
                    </div>
                    <div>
                        <p style={{ color: 'rgba(100,116,139,0.8)', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
                            {greeting}, {displayRole}!
                        </p>
                        <h1 style={{ color: '#f1f5f9', fontSize: 22, fontWeight: 800, margin: '4px 0 0', letterSpacing: '-0.02em' }}>
                            Selamat Datang, <span style={{ color: '#38bdf8' }}>{user?.name}</span>
                        </h1>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: 16, marginBottom: 28,
            }}>
                {visibleCards.map((card, i) => (
                    <StatCard
                        key={card.label}
                        icon={card.icon}
                        label={card.label}
                        value={card.value}
                        accent={card.accent}
                        loading={loading && card.value !== 'ON'}
                        delay={i * 0.07}
                    />
                ))}
            </div>

            {/* Quick Access Links */}
            {quickLinks.length > 0 && (
                <div>
                    <h2 style={{ color: 'rgba(100,116,139,0.7)', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 12 }}>
                        Akses Cepat
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
                        {quickLinks.map((link, i) => (
                            <QuickLinkCard
                                key={link.label}
                                icon={link.icon}
                                title={link.label}
                                desc={`Kelola data ${link.label.toLowerCase()}`}
                                to={link.to}
                                accent={link.accent}
                                delay={0.2 + i * 0.07}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;

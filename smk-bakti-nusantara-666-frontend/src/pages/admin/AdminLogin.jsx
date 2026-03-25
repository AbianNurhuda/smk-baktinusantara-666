import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Loader2, Mail, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const AdminLogin = () => {
    const { login, isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    if (isLoading) {
        return (
            <div style={{
                display: 'flex', height: '100vh',
                alignItems: 'center', justifyContent: 'center',
                background: '#0f172a'
            }}>
                <Loader2 style={{ width: 36, height: 36, color: '#38bdf8', animation: 'spin 1s linear infinite' }} />
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);
        const result = await login(email, password);
        if (result.success) {
            navigate('/admin/dashboard', { replace: true });
        } else {
            setError(result.message);
            setIsSubmitting(false);
        }
    };

    const inputStyle = (icon = true) => ({
        width: '100%',
        padding: icon ? '13px 16px 13px 44px' : '13px 16px',
        borderRadius: '12px',
        border: '1.5px solid rgba(148,163,184,0.3)',
        background: 'rgba(255,255,255,0.05)',
        color: '#f1f5f9',
        fontSize: '15px',
        outline: 'none',
        fontFamily: 'inherit',
        transition: 'border-color 0.2s, background 0.2s',
        boxSizing: 'border-box',
    });

    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            background: '#0f172a',
        }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
                @keyframes float { 0%,100%{ transform:translateY(0);} 50%{ transform:translateY(-12px);} }
                @keyframes pulse-ring {
                    0% { transform: scale(0.8); opacity: 0; }
                    50% { opacity: 0.6; }
                    100% { transform: scale(1.6); opacity: 0; }
                }
                .login-input:focus {
                    border-color: #38bdf8 !important;
                    background: rgba(56,189,248,0.08) !important;
                }
                .login-input::placeholder { color: rgba(148,163,184,0.6); }
                .login-btn:hover:not(:disabled) { background: #0ea5e9 !important; transform: translateY(-1px); }
                .login-btn:active:not(:disabled) { transform: translateY(0); }
            `}</style>

            {/* ── Left Panel: Branding ─────────────────────────── */}
            <div style={{
                flex: '1 1 480px',
                background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 60%, #0c4a6e 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '48px',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Decorative orbs */}
                <div style={{
                    position: 'absolute', width: 400, height: 400,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)',
                    top: '-100px', right: '-80px',
                }} />
                <div style={{
                    position: 'absolute', width: 300, height: 300,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)',
                    bottom: '-60px', left: '-60px',
                }} />

                {/* Logo / Icon */}
                <div style={{ animation: 'float 5s ease-in-out infinite', marginBottom: '36px', position: 'relative' }}>
                    <div style={{
                        position: 'absolute', inset: -12,
                        borderRadius: '50%', border: '2px solid rgba(56,189,248,0.3)',
                        animation: 'pulse-ring 3s ease infinite',
                    }} />
                    <div style={{
                        width: 88, height: 88,
                        borderRadius: '28px',
                        background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 20px 60px rgba(14,165,233,0.4)',
                    }}>
                        <ShieldCheck size={42} color="#fff" strokeWidth={1.5} />
                    </div>
                </div>

                <div style={{ textAlign: 'center', animation: 'fadeUp 0.7s ease backwards', animationDelay: '0.2s' }}>
                    <h1 style={{
                        fontSize: '32px', fontWeight: 800,
                        color: '#f8fafc', letterSpacing: '-0.03em',
                        lineHeight: 1.2, marginBottom: '12px',
                    }}>
                        SMK Bakti<br />
                        <span style={{ color: '#38bdf8' }}>Nusantara</span>
                    </h1>
                    <p style={{
                        color: 'rgba(148,163,184,0.8)',
                        fontSize: '15px', fontWeight: 400, lineHeight: 1.6,
                        maxWidth: '280px', margin: '0 auto 40px',
                    }}>
                        Portal manajemen konten &amp; administrasi sekolah.
                    </p>

                    {/* Stats Row */}
                    {[
                        { label: 'Program Keahlian', value: '3+' },
                        { label: 'Ekskul Aktif', value: '12+' },
                        { label: 'Alumni Sukses', value: '500+' },
                    ].map(({ label, value }, i) => (
                        <div key={i} style={{
                            display: 'inline-block', margin: '0 12px 12px',
                            padding: '10px 20px',
                            borderRadius: '100px',
                            background: 'rgba(56,189,248,0.1)',
                            border: '1px solid rgba(56,189,248,0.2)',
                            animation: `fadeUp 0.7s ease backwards`,
                            animationDelay: `${0.3 + i * 0.1}s`,
                        }}>
                            <span style={{ color: '#38bdf8', fontWeight: 800, fontSize: '18px' }}>{value} </span>
                            <span style={{ color: 'rgba(148,163,184,0.7)', fontSize: '13px' }}>{label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Right Panel: Form ────────────────────────────── */}
            <div style={{
                flex: '0 0 460px',
                background: '#111827',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '56px 48px',
                animation: 'fadeUp 0.6s ease',
            }}>
                <div style={{ marginBottom: '40px' }}>
                    <span style={{
                        display: 'inline-block',
                        fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.2em', textTransform: 'uppercase',
                        color: '#38bdf8', marginBottom: '12px',
                    }}>Portal Admin</span>
                    <h2 style={{
                        fontSize: '30px', fontWeight: 800,
                        color: '#f1f5f9', letterSpacing: '-0.03em',
                        lineHeight: 1.2, margin: 0,
                    }}>
                        Selamat Datang<br />Kembali 👋
                    </h2>
                    <p style={{ color: 'rgba(148,163,184,0.7)', fontSize: '14px', marginTop: '8px' }}>
                        Masuk untuk mengakses dashboard sekolah.
                    </p>
                </div>

                {/* Error Banner */}
                {error && (
                    <div style={{
                        padding: '14px 16px',
                        borderRadius: '10px',
                        background: 'rgba(239,68,68,0.12)',
                        border: '1px solid rgba(239,68,68,0.3)',
                        color: '#fca5a5',
                        fontSize: '14px',
                        marginBottom: '20px',
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    {/* Email */}
                    <div>
                        <label style={{
                            display: 'block', fontSize: '12px', fontWeight: 600,
                            color: 'rgba(148,163,184,0.8)', letterSpacing: '0.1em',
                            textTransform: 'uppercase', marginBottom: '8px',
                        }}>Email</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={16} style={{
                                position: 'absolute', left: '14px', top: '50%',
                                transform: 'translateY(-50%)', color: 'rgba(148,163,184,0.5)',
                                pointerEvents: 'none',
                            }} />
                            <input
                                type="email"
                                required
                                placeholder="admin@smkbakti.sch.id"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                disabled={isSubmitting}
                                className="login-input"
                                style={inputStyle(true)}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label style={{
                            display: 'block', fontSize: '12px', fontWeight: 600,
                            color: 'rgba(148,163,184,0.8)', letterSpacing: '0.1em',
                            textTransform: 'uppercase', marginBottom: '8px',
                        }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={16} style={{
                                position: 'absolute', left: '14px', top: '50%',
                                transform: 'translateY(-50%)', color: 'rgba(148,163,184,0.5)',
                                pointerEvents: 'none',
                            }} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                disabled={isSubmitting}
                                className="login-input"
                                style={{ ...inputStyle(true), paddingRight: '44px' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(v => !v)}
                                style={{
                                    position: 'absolute', right: '14px', top: '50%',
                                    transform: 'translateY(-50%)', background: 'none',
                                    border: 'none', cursor: 'pointer', color: 'rgba(148,163,184,0.5)',
                                    display: 'flex', alignItems: 'center',
                                }}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="login-btn"
                        style={{
                            marginTop: '8px',
                            width: '100%', padding: '15px',
                            borderRadius: '12px',
                            background: isSubmitting
                                ? 'rgba(14,165,233,0.5)'
                                : 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                            color: '#fff',
                            fontSize: '14px', fontWeight: 700,
                            letterSpacing: '0.08em', textTransform: 'uppercase',
                            border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            fontFamily: 'inherit',
                            transition: 'background 0.2s, transform 0.15s',
                            boxShadow: '0 8px 30px rgba(14,165,233,0.35)',
                        }}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                                Memverifikasi...
                            </>
                        ) : (
                            'Masuk ke Dashboard'
                        )}
                    </button>
                </form>

                <p style={{
                    marginTop: '32px', textAlign: 'center',
                    fontSize: '12px', color: 'rgba(100,116,139,0.6)',
                }}>
                    © {new Date().getFullYear()} SMK Bakti Nusantara — Sistem terlindungi
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;

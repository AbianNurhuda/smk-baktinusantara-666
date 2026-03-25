import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

const KontakPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'Informasi PPDB',
        body: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: '', message: '' });

        try {
            // Mock successful response
            await new Promise(resolve => setTimeout(resolve, 800));

            setSubmitStatus({ 
                type: 'success', 
                message: 'Pesan Anda telah terkirim ke Admin kami (Mock Data). Terima kasih!'
            });
            setFormData({ name: '', email: '', subject: 'Informasi PPDB', body: '' });
        } catch (error) {
            setSubmitStatus({ 
                type: 'error', 
                message: 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.' 
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', paddingTop: '96px' }}>

            {/* ── Hero ─────────────────────────────────────────── */}
            <section style={{ backgroundColor: '#f9fafb', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
                <div className="container" style={{ maxWidth: '1200px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}
                    >
                        <span style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: 800,
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            color: '#111827',
                            marginBottom: '16px'
                        }}>
                            Kontak Kami
                        </span>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                            fontWeight: 800,
                            color: '#111827',
                            lineHeight: 1.1,
                            letterSpacing: '-0.03em',
                            marginBottom: '24px'
                        }}>
                            Mari Terhubung<br />
                            dengan{' '}
                            <span style={{ color: '#6b7280', fontStyle: 'italic', fontWeight: 400 }}>
                                Kami.
                            </span>
                        </h1>
                        <p style={{ fontSize: '18px', color: '#6b7280', lineHeight: 1.7 }}>
                            Punya pertanyaan seputar PPDB, program keahlian, atau kerjasama industri?
                            Tim kami siap membantu memberikan informasi yang Anda butuhkan.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── Contact Info + Form ──────────────────────────── */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '1200px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '64px',
                        alignItems: 'start'
                    }}>

                        {/* Left: Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
                        >
                            <div>
                                <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#111827', marginBottom: '12px' }}>
                                    Informasi Kontak
                                </h2>
                                <p style={{ color: '#6b7280', lineHeight: 1.7 }}>
                                    Jangan ragu untuk mengunjungi atau menghubungi kami melalui berbagai saluran berikut.
                                </p>
                            </div>

                            {[
                                {
                                    Icon: MapPin,
                                    label: 'Alamat Sekolah',
                                    lines: ['Jl. Raya Pendidikan No. 45,', 'Bandung, Jawa Barat 40123']
                                },
                                {
                                    Icon: Phone,
                                    label: 'Telepon & WhatsApp',
                                    lines: ['+62 22 1234 5678', '+62 812 3456 7890 (Admin)']
                                },
                                {
                                    Icon: Mail,
                                    label: 'Email Resmi',
                                    lines: ['info@smkbaktinusantara.sch.id', 'humas@smkbaktinusantara.sch.id']
                                },
                                {
                                    Icon: Clock,
                                    label: 'Jam Operasional',
                                    lines: ['Senin – Jumat: 07.00 – 15.30 WIB', 'Sabtu: 08.00 – 12.00 WIB']
                                }
                            ].map(({ Icon, label, lines }, i) => (
                                <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: '16px',
                                        backgroundColor: '#f3f4f6',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#111827',
                                        flexShrink: 0
                                    }}>
                                        <Icon size={22} />
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: 700, color: '#111827', marginBottom: '6px' }}>{label}</p>
                                        {lines.map((l, j) => (
                                            <p key={j} style={{ color: '#6b7280', fontSize: '15px', lineHeight: 1.6 }}>{l}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Right: Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            style={{
                                background: '#ffffff',
                                borderRadius: '32px',
                                padding: '48px',
                                boxShadow: '0 20px 60px -10px rgba(0,0,0,0.10)',
                                border: '1px solid #f3f4f6'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                                <div style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '14px',
                                    backgroundColor: '#111827',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <MessageCircle size={20} color="#fff" />
                                </div>
                                <div>
                                    <h3 style={{ fontWeight: 800, color: '#111827', fontSize: '20px' }}>Kirim Pesan</h3>
                                    <p style={{ color: '#6b7280', fontSize: '14px' }}>Kami akan membalas dalam 1x24 jam</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    {[
                                        { label: 'Nama Lengkap', name: 'name', type: 'text', placeholder: 'Budi Santoso' },
                                        { label: 'Alamat Email', name: 'email', type: 'email', placeholder: 'budi@email.com' }
                                    ].map(({ label, name, type, placeholder }, i) => (
                                        <div key={i}>
                                            <label style={{
                                                display: 'block',
                                                fontSize: '12px',
                                                fontWeight: 700,
                                                color: '#374151',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.08em',
                                                marginBottom: '8px'
                                            }}>{label}</label>
                                            <input
                                                type={type}
                                                name={name}
                                                value={formData[name]}
                                                onChange={handleChange}
                                                required={name === 'name'}
                                                placeholder={placeholder}
                                                style={{
                                                    width: '100%',
                                                    padding: '14px 18px',
                                                    borderRadius: '12px',
                                                    border: '1.5px solid #e5e7eb',
                                                    backgroundColor: '#f9fafb',
                                                    fontSize: '15px',
                                                    color: '#111827',
                                                    outline: 'none',
                                                    fontFamily: 'inherit',
                                                    transition: 'border-color 0.2s',
                                                    boxSizing: 'border-box'
                                                }}
                                                onFocus={e => e.target.style.borderColor = '#374151'}
                                                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <label style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        fontWeight: 700,
                                        color: '#374151',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                        marginBottom: '8px'
                                    }}>Subjek</label>
                                    <select 
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        style={{
                                        width: '100%',
                                        padding: '14px 18px',
                                        borderRadius: '12px',
                                        border: '1.5px solid #e5e7eb',
                                        backgroundColor: '#f9fafb',
                                        fontSize: '15px',
                                        color: '#374151',
                                        outline: 'none',
                                        fontFamily: 'inherit',
                                        cursor: 'pointer',
                                        boxSizing: 'border-box'
                                    }}>
                                        <option>Informasi PPDB</option>
                                        <option>Kerjasama Industri</option>
                                        <option>Lowongan Kerja (BKK)</option>
                                        <option>Lainnya</option>
                                    </select>
                                </div>

                                <div>
                                    <label style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        fontWeight: 700,
                                        color: '#374151',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                        marginBottom: '8px'
                                    }}>Pesan Anda</label>
                                    <textarea
                                        name="body"
                                        value={formData.body}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                                        style={{
                                            width: '100%',
                                            padding: '14px 18px',
                                            borderRadius: '12px',
                                            border: '1.5px solid #e5e7eb',
                                            backgroundColor: '#f9fafb',
                                            fontSize: '15px',
                                            color: '#111827',
                                            outline: 'none',
                                            fontFamily: 'inherit',
                                            resize: 'none',
                                            lineHeight: 1.6,
                                            boxSizing: 'border-box'
                                        }}
                                        onFocus={e => e.target.style.borderColor = '#374151'}
                                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                                    />
                                </div>

                                {submitStatus.message && (
                                    <div style={{
                                        padding: '14px',
                                        borderRadius: '12px',
                                        backgroundColor: submitStatus.type === 'success' ? '#def7ec' : '#fde8e8',
                                        color: submitStatus.type === 'success' ? '#03543f' : '#9b1c1c',
                                        fontSize: '14px',
                                        fontWeight: 500
                                    }}>
                                        {submitStatus.message}
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '10px',
                                        width: '100%',
                                        padding: '16px',
                                        borderRadius: '12px',
                                        backgroundColor: '#111827',
                                        color: '#ffffff',
                                        fontSize: '14px',
                                        fontWeight: 700,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                        opacity: isSubmitting ? 0.7 : 1,
                                        border: 'none',
                                        fontFamily: 'inherit',
                                        transition: 'background-color 0.2s, transform 0.15s'
                                    }}
                                    onMouseEnter={e => { if(!isSubmitting) e.currentTarget.style.backgroundColor = '#1f2937' }}
                                    onMouseLeave={e => { if(!isSubmitting) e.currentTarget.style.backgroundColor = '#111827' }}
                                >
                                    <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
                                    {!isSubmitting && <Send size={16} />}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Map ──────────────────────────────────────────── */}
            <section style={{ height: '480px', position: 'relative', overflow: 'hidden' }}>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347863125!2d107.573116!3d-6.9034443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398254877d%3A0x10d60f974f358a14!2sBandung%2C%20West%20Java%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(1) contrast(1.1) opacity(0.85)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
                {/* Pin Badge */}
                <div style={{
                    position: 'absolute',
                    bottom: '32px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '100px',
                    padding: '12px 28px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    pointerEvents: 'none'
                }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444', animation: 'pulse 2s infinite' }} />
                    <span style={{
                        fontSize: '12px',
                        fontWeight: 800,
                        color: '#111827',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap'
                    }}>
                        Lokasi SMK Bakti Nusantara
                    </span>
                </div>
            </section>

        </div>
    );
};

export default KontakPage;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, GraduationCap, MapPin, Search, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { apiFetch } from '../utils/api';

const BKKPage = () => {
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await apiFetch('/api/jobs');
                if (response.ok) {
                    const data = await response.json();
                    setJobs(data);
                }
            } catch (error) {
                console.error('Failed to fetch jobs:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const stats = [
        { label: "Partner Industri", value: "50+", icon: <Building2 size={24} /> },
        { label: "Lulusan Terserap", value: "85%", icon: <GraduationCap size={24} /> },
        { label: "Lowongan Aktif", value: "12", icon: <Briefcase size={24} /> }
    ];

    const filteredJobs = jobs.filter(job => 
        job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="bg-white min-h-screen pt-24">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-12 md:py-24">
                <div className="container max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-subtle border border-border-light mb-8">
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Karir & Masa Depan</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Akselerasi <br />
                            Karir <span className="text-muted italic font-normal">Lulusan.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Bursa Kerja Khusus (BKK) SMK Bakti Nusantara menghubungkan bakat terbaik siswa dengan peluang nyata di industri teknologi.
                        </p>

                        <div className="flex bg-subtle p-2 rounded-2xl border border-border-light max-w-md">
                            <div className="flex-1 flex items-center px-4 gap-3">
                                <Search size={20} className="text-muted" />
                                <input
                                    type="text"
                                    placeholder="Cari lowongan kerja..."
                                    className="bg-transparent border-none outline-none text-sm w-full py-2"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <button className="bg-active text-white px-6 py-2 rounded-xl text-sm font-bold">Cari</button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl aspect-square max-w-md ml-auto">
                            <img
                                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                alt="Career guidance"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="p-8 bg-subtle rounded-3xl border border-border-light flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-active shadow-sm shrink-0">
                                    {stat.icon}
                                </div>
                                <div>
                                    <div className="text-3xl font-black text-active">{stat.value}</div>
                                    <div className="text-sm font-medium text-muted uppercase tracking-wider">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vacancy Section */}
            <section className="section bg-subtle">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div>
                            <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-6">Lowongan Terbaru</h2>
                            <p className="text-muted text-lg max-w-xl">Peluang eksklusif untuk alumni dan siswa tingkat akhir SMK Bakti Nusantara.</p>
                        </div>
                        <button className="text-active font-bold flex items-center gap-2 hover:gap-3 transition-all">
                            Lihat Semua Loker <ArrowRight size={20} />
                        </button>
                    </div>

                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-12 h-12 text-active animate-spin" />
                            <p className="text-muted font-medium">Memuat lowongan kerja...</p>
                        </div>
                    ) : filteredJobs.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredJobs.map((job, idx) => (
                                <motion.div
                                    key={job.id || idx}
                                    whileHover={{ y: -8 }}
                                    className="bg-white p-8 rounded-4xl shadow-sm border border-border-light hover:shadow-xl transition-all"
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-border-light bg-subtle flex items-center justify-center">
                                            {job.logo_url ? (
                                                <img src={job.logo_url} alt={job.company} className="w-full h-full object-cover" />
                                            ) : (
                                                <Building2 className="text-muted opacity-40" size={32} />
                                            )}
                                        </div>
                                        <span className="px-4 py-1.5 rounded-full bg-subtle text-[10px] font-black uppercase tracking-widest text-muted">
                                            {job.type}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-active mb-2">{job.title}</h3>
                                    <div className="text-sm font-semibold text-primary mb-6">{job.company}</div>

                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-center gap-2 text-sm text-muted">
                                            <MapPin size={16} /> {job.location}
                                        </div>
                                        {job.salary_range && (
                                            <div className="text-sm font-bold text-active">{job.salary_range}</div>
                                        )}
                                    </div>

                                    <button className="w-full bg-subtle text-active font-bold py-3 rounded-xl hover:bg-active hover:text-white transition-all text-sm">
                                        Lamar Sekarang
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-4xl border border-dashed border-border-medium">
                            <Briefcase className="w-16 h-16 text-muted mx-auto mb-6 opacity-20" />
                            <h3 className="text-2xl font-bold text-active mb-2">Belum Ada Lowongan</h3>
                            <p className="text-muted">Saat ini belum ada lowongan kerja yang tersedia. Silakan cek kembali nanti.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Partner Industries */}
            <section className="section bg-white">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-active mb-4">Partner Industri Utama</h2>
                        <p className="text-muted">Berkolaborasi dengan pemimpin industri untuk kurikulum yang relevan.</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                        {/* Using text placeholders as realistic logos since search_web might be overkill for just logos */}
                        <div className="text-2xl font-black tracking-tighter italic">GOOGLE CLOUD</div>
                        <div className="text-2xl font-black tracking-tighter italic">MICROSOFT</div>
                        <div className="text-2xl font-black tracking-tighter italic">CISCO ACADEMY</div>
                        <div className="text-2xl font-black tracking-tighter italic">TELKOM INDONESIA</div>
                        <div className="text-2xl font-black tracking-tighter italic">GOJEK TECH</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BKKPage;

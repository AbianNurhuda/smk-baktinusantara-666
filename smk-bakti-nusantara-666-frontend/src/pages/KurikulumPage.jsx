import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Database, Globe, Layers, Layout, Server, Terminal, ArrowRight, CheckCircle2 } from 'lucide-react';

const KurikulumPage = () => {
    const semesters = [
        {
            label: "Semester 1-2",
            title: "Foundations",
            desc: "Pengenalan logika pemrograman, struktur data dasar, dan pengantar sistem komputer.",
            modules: ["Logika & Algoritma", "Sistem Operasi", "Jaringan Dasar", "DPIK"]
        },
        {
            label: "Semester 3-4",
            title: "Core Competence",
            desc: "Implementasi teknologi spesifik sesuai program keahlian dan pengembangan proyek mandiri.",
            modules: ["Web Development", "Database System", "Mobile Apps", "Object Oriented"]
        },
        {
            label: "Semester 5-6",
            title: "Industry Ready",
            desc: "Fokus pada persiapan kerja, sertifikasi internasional, dan Praktik Kerja Lapangan (PKL).",
            modules: ["Cloud Computing", "UI/UX Design", "Soft Skills", "Portfolio Project"]
        }
    ];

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
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Standar Internasional</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Kurikulum <br />
                            Berbasis <span className="text-muted italic font-normal">Industri.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Disusun secara kolaboratif dengan mitra industri untuk memastikan relevansi setiap materi pelajaran dengan kebutuhan pasar kerja global.
                        </p>
                        <div className="flex gap-4">
                            <button className="btn btn-primary px-8 py-4 gap-3">
                                Unduh Kurikulum <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video">
                            <img
                                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                alt="Curriculum planning"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section className="section bg-subtle">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-6">Struktur Pembelajaran</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">Kami membagi masa studi menjadi tiga fase utama untuk perkembangan kompetensi yang terukur.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {semesters.map((sem, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="bg-white p-10 rounded-4xl shadow-sm border border-border-light hover:shadow-xl transition-all"
                            >
                                <div className="text-sm font-black uppercase tracking-widest text-muted mb-4 opacity-50">{sem.label}</div>
                                <h3 className="text-2xl font-extrabold text-active mb-4">{sem.title}</h3>
                                <p className="text-muted text-sm leading-relaxed mb-8">{sem.desc}</p>
                                <div className="space-y-3">
                                    {sem.modules.map((mod, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm font-bold text-primary">
                                            <div className="w-6 h-6 rounded-full bg-subtle flex items-center justify-center text-active">
                                                <CheckCircle2 size={14} />
                                            </div>
                                            {mod}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technology Stack */}
            <section className="section bg-white">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-8">Modern Tech Stack</h2>
                            <p className="text-muted text-lg mb-10 leading-relaxed">Siswa dibekali dengan penguasaan alat dan teknologi terkini yang digunakan oleh perusahaan teknologi terkemuka.</p>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { icon: <Terminal size={20} />, text: "Modern JS/Python" },
                                    { icon: <Code size={20} />, text: "React/Next.js" },
                                    { icon: <Server size={20} />, text: "Cloud Infrastructure" },
                                    { icon: <Database size={20} />, text: "SQL & NoSQL" },
                                    { icon: <Layout size={20} />, text: "UI/UX Architecture" },
                                    { icon: <Globe size={20} />, text: "Network Security" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-subtle">
                                        <div className="text-active">{item.icon}</div>
                                        <span className="font-bold text-sm text-primary">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-active rounded-[3rem] p-12 text-white relative overflow-hidden h-[500px] flex items-center">
                            <div className="relative z-10">
                                <h3 className="text-3xl font-black mb-6">Sertifikasi Internasional</h3>
                                <p className="text-white/70 leading-relaxed mb-8">Setiap siswa berkesempatan mendapatkan sertifikasi resmi yang diakui secara global selama masa studi.</p>
                                <div className="space-y-4">
                                    {["CompTIA Security+", "Microsoft Certified", "Cisco Certified Network Associate"].map((cert, i) => (
                                        <div key={i} className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/20">
                                            <Layers size={20} />
                                            <span className="font-bold">{cert}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KurikulumPage;

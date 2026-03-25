import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Monitor, Globe, Database, Smartphone, Layout, ArrowRight, Laptop, Server, Terminal } from 'lucide-react';
import heroImage from '../assets/rpl-hero.png';

const RPLPage = () => {
    const facilities = [
        { title: "Innovation Lab", desc: "Laboratorium dengan workstation high-end untuk pengembangan perangkat lunak.", icon: <Monitor size={24} /> },
        { title: "Cloud Server", desc: "Private cloud server untuk hosting aplikasi dan basis data karya siswa.", icon: <Server size={24} /> },
        { title: "Creative Space", desc: "Area kolaborasi modern untuk brainstorming dan perancangan UI/UX.", icon: <Layout size={24} /> }
    ];

    const competencies = [
        {
            title: "Web Development",
            description: "Penguasaan ekosistem pengembangan web modern dari sisi user interface hingga arsitektur server-side.",
            items: ["HTML/CSS/JS", "React & Next.js", "Node.js & PHP"],
            icon: <Globe size={32} strokeWidth={1.5} />
        },
        {
            title: "Mobile Dev",
            description: "Implementasi aplikasi mobile lintas platform dengan performa native dan user experience yang intuitif.",
            items: ["React Native", "Flutter", "Android Studio"],
            icon: <Smartphone size={32} strokeWidth={1.5} />
        },
        {
            title: "Database Mgmt",
            description: "Perancangan dan pengelolaan struktur data yang efisien serta scalable untuk berbagai kebutuhan aplikasi.",
            items: ["MySQL", "PostgreSQL", "MongoDB"],
            icon: <Database size={32} strokeWidth={1.5} />
        },
        {
            title: "Software Eng.",
            description: "Penerapan metodologi pengembangan perangkat lunak yang sistematis, kolaboratif, dan berstandar industri.",
            items: ["SDLC", "Git / GitHub", "UI/UX Design"],
            icon: <Code2 size={32} strokeWidth={1.5} />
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
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Rekayasa Perangkat Lunak</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Menciptakan <br />
                            Masa Depan <span className="text-muted italic font-normal">Digital.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Mendidik para calon arsitek perangkat lunak masa depan dengan penguasaan teknologi pengembangan aplikasi web, mobile, hingga sistem basis data.
                        </p>
                        <button className="btn btn-primary px-8 py-4 gap-3">
                            Konsultasi Jurusan <ArrowRight size={18} />
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl aspect-square max-w-md ml-auto">
                            <img
                                src={heroImage}
                                alt="Programming session"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Facilities Section */}
            <section className="py-16 md:py-24 bg-subtle">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-active mb-4">Fasilitas Unggulan</h2>
                        <p className="text-muted text-lg">Mendukung kreativitas tanpa batas dengan infrastruktur terbaru.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {facilities.map((fac, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-3xl border border-border-light shadow-sm">
                                <div className="w-14 h-14 rounded-2xl bg-subtle flex items-center justify-center text-active mb-8">
                                    {fac.icon}
                                </div>
                                <h3 className="text-xl font-bold text-active mb-4">{fac.title}</h3>
                                <p className="text-sm text-muted leading-relaxed">{fac.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Competency Grid */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="mb-20">
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-6">Kompetensi Lulusan</h2>
                        <p className="text-muted text-lg max-w-2xl">Kurikulum kami memastikan siswa menguasai spektrum penuh pengembangan perangkat lunak modern.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
                        {competencies.map((comp, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="flex gap-8 group"
                            >
                                <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all duration-500 shadow-sm">
                                    {comp.icon}
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-bold text-slate-800 group-hover:text-black transition-colors">{comp.title}</h3>
                                    <p className="text-slate-500 leading-relaxed max-w-sm">
                                        {comp.description}
                                    </p>
                                    <div className="flex flex-wrap gap-3 pt-2">
                                        {comp.items.map((item, i) => (
                                            <span key={i} className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                                                {item}{i !== comp.items.length - 1 && " •"}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RPLPage;

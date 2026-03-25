import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Server, Shield, Wifi, Cpu, Settings, ArrowRight, Network, Zap } from 'lucide-react';
import heroImage from '../assets/tkj-hero.png';

const TKJPage = () => {
    const facilities = [
        { title: "Networking Lab", desc: "Dilengkapi dengan Router & Switch Cisco serta perangkat Mikrotik standar industri.", icon: <Network size={24} /> },
        { title: "Server Room", desc: "Pusat pengelolaan infrastruktur jaringan dan layanan cloud sekolah.", icon: <Server size={24} /> },
        { title: "Fiber Optic Kit", desc: "Peralatan penyambungan dan pengetesan kabel serat optik termutakhir.", icon: <Zap size={24} /> }
    ];

    const competencies = [
        {
            title: "Network Infra",
            description: "Perancangan dan implementasi arsitektur jaringan skala menengah hingga luas yang reliabel dan efisien.",
            items: ["Routing & Switching", "VLAN Configuration", "Linux Server"],
            icon: <Wifi size={32} strokeWidth={1.5} />
        },
        {
            title: "Cyber Security",
            description: "Perlindungan aset informasi digital melalui mekanisme pertahanan jaringan dan enkripsi data standar global.",
            items: ["Firewall Setup", "Penetration Testing", "Cryptography"],
            icon: <Shield size={32} strokeWidth={1.5} />
        },
        {
            title: "Hardware Eng.",
            description: "Pemeliharaan dan optimasi perangkat keras komputer serta pemecahan masalah sistem tingkat lanjut.",
            items: ["PC Assembly", "Troubleshooting", "BIOS Configuration"],
            icon: <Cpu size={32} strokeWidth={1.5} />
        },
        {
            title: "Network Admin",
            description: "Pengelolaan layanan jaringan terpusat dan pemantauan infrastruktur secara otomatis demi stabilitas sistem.",
            items: ["DHCP & DNS", "Monitoring Tools", "Automation"],
            icon: <Settings size={32} strokeWidth={1.5} />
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
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Teknik Komputer & Jaringan</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Menghubungkan <br />
                            Dunia <span className="text-muted italic font-normal">Digital.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Mempersiapkan tenaga ahli infrastruktur jaringan, keamanan siber, dan pengelolaan server yang handal di era industri 4.0.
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
                                alt="Networking hardware"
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
                        <h2 className="text-4xl font-extrabold text-active mb-4">Infrastruktur Lab</h2>
                        <p className="text-muted text-lg">Belajar langsung dengan perangkat keras performa tinggi.</p>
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
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-6">Keahlian Menyeluruh</h2>
                        <p className="text-muted text-lg max-w-2xl">Siswa TKJ dibekali dengan pemahaman mendalam tentang ekosistem jaringan modern.</p>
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

export default TKJPage;

import React from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle2,
    ClipboardList,
    UserCheck,
    GraduationCap,
    MessageCircle,
    ArrowRight,
    ShieldCheck,
    FileText,
    Camera,
    Stethoscope,
    BookOpen
} from 'lucide-react';

const PPDBPage = () => {
    const steps = [
        {
            id: "01",
            title: 'Pendaftaran Online',
            desc: 'Isi formulir pendaftaran melalui portal resmi PPDB kami dengan data yang valid.',
            icon: <ClipboardList className="text-active" size={28} />
        },
        {
            id: "02",
            title: 'Verifikasi Dokumen',
            desc: 'Unggah atau serahkan berkas administrasi asli untuk divalidasi oleh panitia.',
            icon: <ShieldCheck className="text-active" size={28} />
        },
        {
            id: "03",
            title: 'Seleksi & Wawancara',
            desc: 'Tahapan uji kompetensi dasar dan minat bakat sesuai program keahlian pilihan.',
            icon: <UserCheck className="text-active" size={28} />
        }
    ];

    const requirementCategories = [
        {
            title: 'Administrasi Utama',
            items: [
                { text: 'Ijazah / SKL Terlegalisir', icon: <GraduationCap size={18} /> },
                { text: 'Akta Kelahiran Asli', icon: <FileText size={18} /> },
                { text: 'Kartu Keluarga (KK)', icon: <FileText size={18} /> }
            ]
        },
        {
            title: 'Penunjang & Kesehatan',
            items: [
                { text: 'Pas Foto 3x4 (4 Lembar)', icon: <Camera size={18} /> },
                { text: 'Surat Keterangan Sehat', icon: <Stethoscope size={18} /> },
                { text: 'Rapor Semester 1-5', icon: <BookOpen size={18} /> }
            ]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <div className="bg-white min-h-screen pt-24">
            {/* Hero Section - Premium Split Layout */}
            <section className="relative overflow-hidden py-12 md:py-24">
                <div className="container max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-subtle border border-border-light mb-8">
                            <span className="w-2 h-2 rounded-full bg-active animate-pulse"></span>
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">PPDB 2026/2027 Terbuka</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Mulai Masa <br />
                            Depanmu <span className="text-muted italic font-normal">Disini.</span>
                        </h1>

                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Bergabunglah dengan komunitas pembelajar inovatif di SMK Bakti Nusantara.
                            Kami menyediakan lingkungan terbaik untuk mengasah keahlian digital masa kini.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <button className="btn btn-primary px-8 py-4 gap-3">
                                Daftar Sekarang <ArrowRight size={18} />
                            </button>
                            <button className="btn btn-secondary px-8 py-4">
                                Unduh Brosur
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Visual - Modern Card/Image Stack */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
                                alt="Students collaborating"
                                className="w-full h-full object-cover"
                            />
                            {/* Glassmorphism Badge */}
                            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white">
                                <div className="flex gap-4 items-center">
                                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium opacity-80 uppercase tracking-widest">Akreditasi</div>
                                        <div className="text-xl font-bold">Grade A (Unggul)</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Background Decorative Element */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-subtle rounded-full -z-10 blur-3xl opacity-60"></div>
                    </motion.div>
                </div>
            </section>

            {/* Alur Pendaftaran Section - Minimalist Flow */}
            <section className="section bg-subtle">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-6">Alur Pendaftaran</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">
                            Proses pendaftaran yang transparan dan mudah dipahami untuk calon siswa baru.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {steps.map((step, idx) => (
                            <motion.div
                                key={step.id}
                                variants={itemVariants}
                                className="group p-10 bg-white rounded-[2rem] border border-transparent hover:border-border-light transition-all duration-500 hover:shadow-xl relative"
                            >
                                <div className="text-5xl font-black text-subtle absolute top-6 right-10 group-hover:text-border-light transition-colors">
                                    {step.id}
                                </div>
                                <div className="w-16 h-16 rounded-2xl bg-subtle flex items-center justify-center mb-8 group-hover:bg-active group-hover:text-white transition-all duration-500">
                                    {React.cloneElement(step.icon, { className: "group-hover:text-white transition-colors" })}
                                </div>
                                <h3 className="text-2xl font-bold text-active mb-4">{step.title}</h3>
                                <p className="text-muted leading-relaxed">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Requirements Section - Refined Grid Layout */}
            <section className="section bg-white">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="mb-16">
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-6 leading-tight">
                            Persyaratan <br />
                            Pendaftaran
                        </h2>
                        <p className="text-muted text-lg leading-relaxed max-w-2xl">
                            Pastikan seluruh berkas telah siap sebelum melakukan proses verifikasi di sekolah.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-12 items-start">

                        {/* Top: Help Card */}
                        <div className="lg:col-span-12 mb-8">
                            <div className="p-10 bg-subtle rounded-[2rem] border border-border-light flex flex-col md:flex-row md:items-center justify-between gap-8 h-full">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-active shadow-sm border border-border-light shrink-0">
                                        <MessageCircle size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-active mb-2">Bantuan Panitia</h4>
                                        <p className="text-muted leading-relaxed">Butuh informasi lebih detail terkait proses pendaftaran?</p>
                                    </div>
                                </div>
                                <button className="bg-active text-white px-8 py-4 rounded-xl font-bold text-sm hover:scale-105 transition-transform flex items-center gap-3 w-fit">
                                    Hubungi WhatsApp Admin <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Bottom: Requirements Categories */}
                        <div className="lg:col-span-12 grid md:grid-cols-2 gap-8">
                            {requirementCategories.map((cat, idx) => (
                                <div key={idx} className="space-y-6">
                                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-muted/60 mb-2">
                                        {cat.title}
                                    </h3>
                                    <div className="grid gap-4">
                                        {cat.items.map((item, i) => (
                                            <motion.div
                                                key={i}
                                                whileHover={{ x: 4 }}
                                                className="flex items-center gap-5 p-6 bg-white border border-border-light rounded-2xl shadow-sm hover:shadow-md transition-all"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-subtle flex items-center justify-center text-active shrink-0">
                                                    {React.cloneElement(item.icon, { size: 20 })}
                                                </div>
                                                <span className="text-base font-semibold text-primary">{item.text}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-white">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="bg-active rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
                        {/* Background elements for CTA */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/4 translate-y-1/4"></div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative z-10"
                        >
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight">Siap Bergabung Bersama Kami?</h2>
                            <p className="text-lg opacity-80 max-w-xl mx-auto mb-12">
                                Jangan lewatkan kesempatan untuk berkembang di bidang teknologi bersama SMK Bakti Nusantara.
                            </p>
                            <button className="bg-white text-active px-12 py-5 rounded-2xl font-black text-base hover:scale-105 transition-transform active:scale-95 shadow-xl">
                                MULAI PENDAFTARAN SEKARANG
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PPDBPage;

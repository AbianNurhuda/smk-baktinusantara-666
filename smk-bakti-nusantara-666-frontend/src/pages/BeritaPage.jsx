import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Bookmark, Search, Newspaper, Zap } from 'lucide-react';

const BeritaPage = () => {
    const articles = [
        {
            date: "12 Mar 2026",
            author: "Admin SMK",
            title: "SMK Bakti Nusantara Resmi Menjadi SMK Pusat Keunggulan",
            desc: "Langkah besar dalam sejarah sekolah, kami terpilih menjadi salah satu dari 100 SMK terbaik di Indonesia tahun ini.",
            cat: "Berita",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        },
        {
            date: "08 Mar 2026",
            author: "Humas",
            title: "Workshop Nasional: Masa Depan Web Modern bersama Google Developers",
            desc: "Menghadirkan pembicara ahli dari Google untuk membekali siswa dengan teknologi React dan Cloud Computing.",
            cat: "Agenda",
            image: "/assets/gallery/gallery-akademik-2.png"
        },
        {
            date: "05 Mar 2026",
            author: "Kesiswaan",
            title: "Prestasi Membanggakan: Juara 1 Lomba LKS Bidang IT Networking",
            desc: "Selamat kepada tim TKJ yang berhasil meraih medali emas di tingkat Provinsi Jawa Barat.",
            cat: "Prestasi",
            image: "/assets/gallery/gallery-event-2.jpg"
        }
    ];

    return (
        <div className="bg-white min-h-screen pt-24">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-12 md:py-24">
                <div className="container max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:gap-16 gap-8 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="order-2 md:order-1"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-subtle border border-border-light mb-8 mt-6 md:mt-0">
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Informasi Terkini</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Berita <br />
                            & <span className="text-muted italic font-normal">Agenda Kita.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Tetap terhubung dengan perkembangan terbaru, prestasi membanggakan, dan jadwal kegiatan penting di lingkungan SMK Bakti Nusantara.
                        </p>

                        <div className="flex bg-subtle p-2 rounded-2xl border border-border-light max-w-md">
                            <div className="flex-1 flex items-center px-4 gap-3">
                                <Search size={20} className="text-muted" />
                                <input
                                    type="text"
                                    placeholder="Cari artikel berita..."
                                    className="bg-transparent border-none outline-none text-sm w-full py-2"
                                />
                            </div>
                            <button className="bg-active text-white px-6 py-2 rounded-xl text-sm font-bold">Cari</button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative order-1 md:order-2"
                    >
                        <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-video bg-active group cursor-pointer w-full">
                            <img
                                src={articles[0].image}
                                alt="Highlight news"
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6 md:p-10">
                                <span className="bg-white text-active px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] w-fit mb-4">Highlight</span>
                                <h2 className="text-white text-xl md:text-2xl font-black mb-4 group-hover:text-blue-200 transition-colors line-clamp-2">{articles[0].title}</h2>
                                <div className="flex items-center gap-4 text-white/60 text-xs md:text-sm">
                                    <span className="flex items-center gap-2"><Calendar size={14} /> {articles[0].date}</span>
                                    <span className="flex items-center gap-2 hidden lg:flex"><User size={14} /> {articles[0].author}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Articles Grid */}
            <section className="section bg-subtle">
                <div className="container max-w-6xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-16">
                        <h2 className="text-3xl font-black text-active">Artikel Terbaru</h2>
                        <div className="flex gap-4">
                            {['Semua', 'Berita', 'Agenda', 'Prestasi'].map(cat => (
                                <button key={cat} className="text-sm font-bold text-muted hover:text-active px-2">{cat}</button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((art, idx) => (
                            <motion.article
                                key={idx}
                                whileHover={{ y: -10 }}
                                className="bg-white rounded-4xl overflow-hidden shadow-sm border border-border-light hover:shadow-2xl transition-all h-full flex flex-col"
                            >
                                <div className="h-48 relative">
                                    <img src={art.image} className="w-full h-full object-cover" />
                                    <div className="absolute top-6 left-6 px-4 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-active">
                                        {art.cat}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-muted text-xs mb-4">
                                        <span className="flex items-center gap-1.5"><Calendar size={12} /> {art.date}</span>
                                        <span className="flex items-center gap-1.5"><User size={12} /> {art.author}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-active mb-4 line-clamp-2 hover:text-active/80 cursor-pointer">{art.title}</h3>
                                    <p className="text-sm text-muted leading-relaxed mb-8 line-clamp-3">{art.desc}</p>
                                    <div className="mt-auto pt-4 border-t border-border-light flex justify-between items-center group cursor-pointer">
                                        <span className="text-sm font-bold text-active uppercase tracking-widest">Baca Selengkapnya</span>
                                        <div className="w-8 h-8 rounded-full bg-subtle flex items-center justify-center text-active group-hover:bg-active group-hover:text-white transition-all">
                                            <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <button className="btn btn-secondary px-12 py-4">MUAT LEBIH BANYAK</button>
                    </div>
                </div>
            </section>

            {/* Newsletter / CTA */}
            <section className="section bg-white">
                <div className="container max-w-4xl mx-auto px-6">
                    <div className="bg-active p-12 md:p-16 rounded-[3rem] text-center text-white relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-8 border border-white/20">
                                <Newspaper size={32} />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black mb-6">Berlangganan Newsletter</h2>
                            <p className="text-white/70 mb-10 max-w-md mx-auto">Dapatkan rangkuman informasi penting langsung ke email Anda setiap minggu.</p>
                            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                                <input type="email" placeholder="Alamat email Anda" className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 outline-none focus:bg-white/20" />
                                <button className="bg-white text-active px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform">Ikuti</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BeritaPage;

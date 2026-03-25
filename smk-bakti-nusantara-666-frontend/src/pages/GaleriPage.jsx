import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Image as ImageIcon, Video, Filter, X, Maximize2 } from 'lucide-react';

const GaleriPage = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [filter, setFilter] = useState('Semua');

    useEffect(() => {
        if (selectedImage) {
            document.body.classList.add('lightbox-open');
        } else {
            document.body.classList.remove('lightbox-open');
        }
        return () => document.body.classList.remove('lightbox-open');
    }, [selectedImage]);

    const categories = ['Semua', 'Akademik', 'Kesiswaan', 'Fasilitas', 'Event'];

    const images = [
        { id: 1, cat: 'Akademik', url: '/assets/gallery/gallery-akademik-1.png', title: 'Lab RPL Modern' },
        { id: 2, cat: 'Akademik', url: '/assets/gallery/gallery-akademik-2.png', title: 'Workshop Robotik' },
        { id: 3, cat: 'Akademik', url: '/assets/gallery/gallery-akademik-3.png', title: 'Sesi Coding Intensif' },
        { id: 4, cat: 'Kesiswaan', url: '/assets/gallery/gallery-kesiswaan-1.png', title: 'Diskusi Kelompok Siswa' },
        { id: 5, cat: 'Kesiswaan', url: '/assets/gallery/gallery-kesiswaan-2.jpg', title: 'Kerjasama Tim' },
        { id: 6, cat: 'Kesiswaan', url: '/assets/gallery/gallery-kesiswaan-3.jpg', title: 'Kegiatan Pramuka' },
        { id: 7, cat: 'Fasilitas', url: '/assets/gallery/gallery-fasilitas-1.jpg', title: 'Server & Jaringan' },
        { id: 8, cat: 'Fasilitas', url: '/assets/gallery/gallery-fasilitas-2.jpg', title: 'Perpustakaan Digital' },
        { id: 9, cat: 'Fasilitas', url: '/assets/gallery/gallery-fasilitas-3.jpg', title: 'Workspace Kreatif' },
        { id: 10, cat: 'Event', url: '/assets/gallery/gallery-event-1.jpg', title: 'Tournament E-Sport' },
        { id: 11, cat: 'Event', url: '/assets/gallery/gallery-event-2.jpg', title: 'Wisuda Angkatan X' },
        { id: 12, cat: 'Event', url: '/assets/gallery/gallery-event-3.jpg', title: 'Seminar Teknologi' },
    ];

    const filteredImages = filter === 'Semua' ? images : images.filter(img => img.cat === filter);

    return (
        <div className="relative min-h-screen overflow-x-hidden">
            {/* Main Content Wrapper (Blurred when Lightbox is open) */}
            <div className={`transition-all duration-500 ${selectedImage ? 'blur-content' : ''}`}>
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
                                    <span className="text-xs font-bold uppercase tracking-widest text-primary">Dokumentasi Visual</span>
                                </div>
                                <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                                    Galeri <br />
                                    Aktivitas <span className="text-muted italic font-normal">Siswa.</span>
                                </h1>
                                <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                                    Abadikan setiap momen berharga dalam perjalanan pendidikan di SMK Bakti Nusantara melalui lensa inspiratif.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative hidden md:block"
                            >
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-4">
                                        <div className="rounded-3xl overflow-hidden h-48 shadow-lg">
                                            <img src={images[0].url} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="rounded-3xl overflow-hidden h-64 shadow-lg">
                                            <img src={images[1].url} className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                    <div className="space-y-4 pt-8">
                                        <div className="rounded-3xl overflow-hidden h-64 shadow-lg">
                                            <img src={images[2].url} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="rounded-3xl overflow-hidden h-48 shadow-lg">
                                            <img src={images[3].url} className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Filter Bar */}
                    <section className="py-8 sticky top-[72px] bg-white/80 backdrop-blur-md z-30 border-b border-border-light">
                        <div className="container max-w-6xl mx-auto px-6 overflow-x-auto no-scrollbar">
                            <div className="flex gap-4 min-w-max pb-2">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setFilter(cat)}
                                        className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${filter === cat ? 'bg-active text-white' : 'bg-subtle text-muted hover:text-active'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Gallery Grid */}
                    <section className="section bg-white min-h-[600px]">
                        <div className="container max-w-6xl mx-auto px-6">
                            <motion.div
                                layout
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                <AnimatePresence>
                                    {filteredImages.map((img) => (
                                        <motion.div
                                            layout
                                            key={img.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            whileHover={{ y: -5 }}
                                            className="group relative rounded-4xl overflow-hidden bg-subtle cursor-pointer aspect-4/3"
                                            onClick={() => setSelectedImage(img)}
                                        >
                                            <img
                                                src={`${img.url}?t=${new Date().getTime()}`}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 bg-slate-100"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                                                <span className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">{img.cat}</span>
                                                <h4 className="text-white font-bold text-lg">{img.title}</h4>
                                            </div>
                                            <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                                <Maximize2 size={18} />
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    </section>

                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-intense flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all group"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                        </button>

                        {/* Navigation Buttons */}
                        <div className="absolute inset-x-4 md:inset-x-8 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-[105]">
                            <button
                                className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all pointer-events-auto disabled:opacity-30"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
                                    const prevIndex = (currentIndex - 1 + images.length) % images.length;
                                    setSelectedImage(images[prevIndex]);
                                }}
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                            </button>
                            <button
                                className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all pointer-events-auto"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
                                    const nextIndex = (currentIndex + 1) % images.length;
                                    setSelectedImage(images[nextIndex]);
                                }}
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-9-6" /></svg>
                            </button>
                        </div>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-sm md:max-w-md lg:max-w-lg aspect-[3/4] bg-[#222] rounded-[1.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col"
                            onClick={e => e.stopPropagation()}
                        >
                            {/* Card Image Area */}
                            <div className="flex-1 relative overflow-hidden p-2">
                                <motion.img
                                    key={selectedImage.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    src={selectedImage.url}
                                    className="w-full h-full object-cover rounded-[1rem]"
                                />

                                {/* Subtle Navigation Overlays */}
                                <div className="absolute inset-y-0 left-0 w-1/4 group/nav cursor-pointer flex items-center justify-start pl-4"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const currentIndex = images.findIndex(img => img.id === selectedImage.id);
                                        const prevIndex = (currentIndex - 1 + images.length) % images.length;
                                        setSelectedImage(images[prevIndex]);
                                    }}>
                                    <div className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover/nav:opacity-100 transition-opacity">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                                    </div>
                                </div>
                                <div className="absolute inset-y-0 right-0 w-1/4 group/nav cursor-pointer flex items-center justify-end pr-4"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const currentIndex = images.findIndex(img => img.id === selectedImage.id);
                                        const nextIndex = (currentIndex + 1) % images.length;
                                        setSelectedImage(images[nextIndex]);
                                    }}>
                                    <div className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover/nav:opacity-100 transition-opacity">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6 6-6" style={{ transform: 'rotate(180deg)', transformOrigin: 'center' }} /></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Centered Bottom Info Bar (Reference Style) */}
                            <div className="h-32 bg-gradient-to-b from-neutral-500/50 to-neutral-700/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 border-t border-white/5">
                                <motion.h3
                                    key={`title-${selectedImage.id}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-2xl font-bold text-white mb-1"
                                >
                                    {selectedImage.title}
                                </motion.h3>
                                <motion.span
                                    key={`cat-${selectedImage.id}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-[11px] font-black tracking-[0.3em] text-white/50 uppercase"
                                >
                                    {selectedImage.cat}
                                </motion.span>
                            </div>

                            {/* Minimal Close Indicator */}
                            <button
                                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white transition-colors"
                                onClick={() => setSelectedImage(null)}
                            >
                                <X size={16} />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GaleriPage;

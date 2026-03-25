import React from 'react';
import { Link } from 'react-router-dom';

const Galeri = () => {
    const images = [
        {
            title: 'Lab RPL Modern',
            src: '/assets/gallery/gallery-akademik-1.png'
        },
        {
            title: 'Workshop Robotik',
            src: '/assets/gallery/gallery-akademik-2.png'
        },
        {
            title: 'Kegiatan Pramuka',
            src: '/assets/gallery/gallery-kesiswaan-3.jpg'
        },
        {
            title: 'Sesi Coding Intensif',
            src: '/assets/gallery/gallery-akademik-3.png'
        },
        {
            title: 'Diskusi Kelompok',
            src: '/assets/gallery/gallery-kesiswaan-1.png'
        },
        {
            title: 'Wisuda Angkatan X',
            src: '/assets/gallery/gallery-event-2.jpg'
        }
    ];

    return (
        <section className="section bg-white border-t border-gray-100">
            <div className="container max-w-7xl mx-auto px-6 pt-4 pb-12 md:pt-6 md:pb-16">

                {/* Header - Enforcing standardized typography classes and 8pt rhythm */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-4 tracking-tight">
                        Galeri Sekolah
                    </h2>
                    <p className="text-lg text-muted max-w-2xl mx-auto">
                        Dokumentasi kegiatan dan momen berharga di SMK Bakti Nusantara.
                    </p>
                </div>

                {/* CSS Grid - Exact reference proportions with proper gaps */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {images.map((img, idx) => (
                        <Link
                            to="/kesiswaan/galeri"
                            key={idx}
                            className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer text-left focus:outline-none focus:ring-4 focus:ring-gray-200 block"
                            aria-label={`Lihat gambar ${img.title}`}
                        >
                            {/* Image Placeholder - Standardized internal aspect ratio container */}
                            <div className="relative w-full aspect-video overflow-hidden bg-slate-100">
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    loading="lazy"
                                />
                            </div>
                            {/* Title Box */}
                            <div className="p-5 text-center sm:text-left bg-white relative z-10 font-medium">
                                <h4 className="text-base font-bold text-active">
                                    {img.title}
                                </h4>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Centered Outline Button */}
                <div className="flex justify-center">
                    <Link to="/kesiswaan/galeri" className="btn btn-secondary px-8 font-semibold">
                        Lihat Semua Galeri
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default Galeri;

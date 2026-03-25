import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <header className="relative w-full flex items-center justify-center overflow-hidden" style={{ minHeight: '640px', paddingTop: '72px' }}>

            {/* Background Image with Dark Overlay and Fallback Color */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundColor: '#111827',
                    backgroundImage: 'url("/assets/gallery/gallery-akademik-1.png")'
                }}
            >
                <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
            </div>

            {/* Content */}
            <div className="container relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-4xl mx-auto flex flex-col items-center"
                >
                    {/* Main Headline - Standardized using text-5xl to text-6xl */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight drop-shadow-md">
                        Wujudkan Masa Depan <br className="hidden md:block" />
                        Cemerlang Bersama Kami
                    </h1>

                    {/* Subtext - Standardized line heights and readability constraints (max-w-2xl) */}
                    <p className="text-white opacity-90 text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-medium drop-shadow-sm">
                        Mendidik generasi unggul yang siap kerja, mandiri, dan <br className="hidden md:block" />
                        berkarakter melalui program keahlian berbasis industri.
                    </p>

                    {/* CTA Button - Improved touch target and hover state interaction */}
                    <button className="btn btn-hero">
                        Daftar Sekarang
                    </button>
                </motion.div>
            </div>

        </header>
    );
};

export default Hero;

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SejarahPage = () => {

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
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Jejak Langkah Kami</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Membangun <br />
                            Sejarah <span className="text-muted italic font-normal">Pendidikan.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            SMK Bakti Nusantara lahir dari cita-cita luhur untuk mencetak generasi hebat yang siap menghadapi tantangan zaman melalui penguasaan teknologi.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl aspect-video">
                            <img
                                src="/assets/sejarah-hero.png"
                                alt="School history"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-subtle rounded-full -z-10 blur-3xl opacity-60"></div>
                    </motion.div>
                </div>
            </section>


        </div>
    );
};

export default SejarahPage;

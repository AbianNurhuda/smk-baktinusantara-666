import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Heart, Zap, Globe } from 'lucide-react';

const VisiMisiPage = () => {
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
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Nilai & Tujuan</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-active mb-8 leading-[1.1] tracking-tight">
                            Sekilas Profil <br />
                            <span className="text-muted italic font-normal">SMK Bakti Nusantara.</span>
                        </h1>
                        <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
                            Membangun generasi yang siap menghadapi tantangan global melalui pendidikan kejuruan berkualitas.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl aspect-square max-w-md ml-auto">
                            <img
                                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                alt="School values"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>


            {/* Visi & Misi Section (Synchronized) */}
            <section className="section bg-white">
                <div className="container max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">
                        {/* Visi - Immersive Heading */}
                        <div>
                            <div className="inline-block px-4 py-2 bg-subtle rounded-xl border border-border-light mb-6">
                                <span className="text-xs font-black text-active uppercase tracking-widest">Detail Filosofi</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black text-active mb-8 tracking-tighter uppercase leading-tight">Membangun Karakter <br /> & Masa Depan.</h2>
                            <p className="text-lg text-muted leading-relaxed">
                                Kami percaya bahwa pendidikan terbaik adalah yang menyeimbangkan antara kompetensi teknis (hardskill) dengan integritas moral dan etos kerja yang kuat.
                            </p>
                        </div>

                        {/* Misi & Nilai - List Items */}
                        <div className="space-y-8">
                            {/* Visi */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="group p-8 bg-subtle rounded-4xl border border-transparent hover:border-border-medium hover:bg-white hover:shadow-xl transition-all"
                            >
                                <div className="flex gap-6">
                                    <div className="text-5xl font-black text-active opacity-5 group-hover:opacity-10 transition-opacity leading-none pt-2">01</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-active mb-3 uppercase tracking-tight">VISI</h3>
                                        <p className="text-primary leading-relaxed">
                                            Menjadi lembaga pendidikan kejuruan yang unggul dalam menghasilkan lulusan yang bertaqwa, profesional, kompetitif, dan memiliki jiwa kewirausahaan yang tinggi.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Misi */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="group p-8 bg-subtle rounded-4xl border border-transparent hover:border-border-medium hover:bg-white hover:shadow-xl transition-all"
                            >
                                <div className="flex gap-6">
                                    <div className="text-5xl font-black text-active opacity-5 group-hover:opacity-10 transition-opacity leading-none pt-2">02</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-active mb-3 uppercase tracking-tight">MISI</h3>
                                        <p className="text-primary leading-relaxed">
                                            Menyelenggarakan pembelajaran berbasis industri (Teaching Factory), menanamkan karakter luhur, serta menjalin kemitraan strategis dengan Dunia Usaha dan Dunia Industri (DUDI).
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Nilai Kami */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="group p-8 bg-subtle rounded-4xl border border-transparent hover:border-border-medium hover:bg-white hover:shadow-xl transition-all"
                            >
                                <div className="flex gap-6">
                                    <div className="text-5xl font-black text-active opacity-5 group-hover:opacity-10 transition-opacity leading-none pt-2">03</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-active mb-3 uppercase tracking-tight">NILAI KAMI</h3>
                                        <p className="text-primary leading-relaxed">
                                            Integritas, profesionalisme, inovasi, dan semangat gotong royong dalam setiap aspek pendidikan dan pengembangan siswa.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default VisiMisiPage;

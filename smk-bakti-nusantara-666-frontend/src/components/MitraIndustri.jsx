import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Handshake, Globe2, Cpu, Database, Cloud } from 'lucide-react';

const MitraIndustri = () => {
    const partners = [
        { name: 'PT. Telkom Indonesia', type: 'Technology', icon: <Globe2 size={24} /> },
        { name: 'PT. Lintasarta', type: 'Infrastructure', icon: <Cpu size={24} /> },
        { name: 'Gojek Tokopedia', type: 'Digital Ecosystem', icon: <Handshake size={24} /> },
        { name: 'Cisco Networking', type: 'Academy', icon: <Database size={24} /> },
        { name: 'Oracle University', type: 'Certification', icon: <Cloud size={24} /> },
        { name: 'AWS Academy', type: 'Cloud Service', icon: <Cpu size={24} /> },
    ];

    return (
        <section className="section bg-bg-card overflow-hidden relative border-b border-slate-200">
            <div className="container">
                <div className="flex flex-col items-center text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-black border border-slate-200 shadow-sm mb-8"
                    >
                        <Briefcase size={32} />
                    </motion.div>
                    <h2 className="text-4xl lg:text-5xl font-black mb-6 text-black">Mitra Industri <span className="text-slate-400">Strategis</span></h2>
                    <p className="text-slate-600 max-w-2xl px-4 text-lg font-medium">
                        Kolaborasi bersama pemimpin teknologi global untuk memastikan kurikulum tetap relevan dan standar industri tetap terjaga.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {partners.map((partner, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass bg-white p-8 rounded-3xl flex items-center justify-center text-center group hover:-translate-y-2 transition-all duration-300 border border-slate-200 hover:shadow-lg"
                        >
                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 text-slate-400 group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-500">
                                    {partner.icon}
                                </div>
                                <span className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 group-hover:text-black transition-colors whitespace-nowrap">{partner.name}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-24 p-12 lg:p-16 rounded-[2.5rem] bg-black text-white flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden group shadow-2xl"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800 rounded-bl-full blur-3xl -z-10 transition-transform duration-700 group-hover:scale-150"></div>
                    <div className="relative z-10 max-w-lg text-center md:text-left">
                        <h3 className="text-3xl lg:text-4xl font-black mb-4">Ingin Berkolaborasi?</h3>
                        <p className="text-slate-400 text-lg leading-relaxed font-medium">Jalin kemitraan strategis dengan SMK BN 666 untuk mencetak talenta unggulan di bidang Teknologi Informasi.</p>
                    </div>
                    <button className="btn bg-white text-black hover:bg-slate-200 px-10 py-4 relative z-10 group/btn border border-white">
                        Hubungi BKK Kami <Handshake size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default MitraIndustri;

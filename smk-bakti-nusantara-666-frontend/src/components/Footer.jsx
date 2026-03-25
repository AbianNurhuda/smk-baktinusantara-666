import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="pt-24 pb-8 bg-[#F8F9FA] border-t border-slate-200">
            <div className="container max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 mb-20">
                    {/* Brand Section */}
                    <div className="space-y-8">
                        <NavLink to="/" className="flex items-center gap-3 group">
                            <span className="text-xl font-bold text-slate-700 group-hover:text-black transition-colors">BN</span>
                            <span className="text-xl font-bold text-slate-700 group-hover:text-black transition-colors">SMK Bakti Nusantara</span>
                        </NavLink>
                        <p className="text-slate-600 text-base leading-relaxed max-w-sm">
                            Mencetak generasi cerdas, inovatif, dan berakhlak mulia (Unggul & Berkarakter) untuk Indonesia yang lebih maju.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { Icon: Facebook, label: "FB" },
                                { Icon: Instagram, label: "IG" },
                                { Icon: Youtube, label: "YT" }
                            ].map((social, idx) => (
                                <button key={idx} className="w-12 h-12 rounded-full bg-slate-200/50 flex items-center justify-center text-slate-700 hover:bg-slate-900 hover:text-white hover:scale-110 active:scale-95 transition-all text-xs font-bold shadow-sm">
                                    {social.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h3 className="text-lg font-bold text-slate-800">Hubungi Kami</h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4 items-start text-slate-600 group">
                                <MapPin size={20} className="shrink-0 mt-1 text-slate-400 group-hover:text-black transition-colors" />
                                <span className="text-base leading-relaxed group-hover:text-slate-900 transition-colors">
                                    Jl. Raya Pendidikan No. 45,<br />
                                    Bandung, Jawa Barat
                                </span>
                            </li>
                            <li className="flex gap-4 items-center text-slate-600 group">
                                <Phone size={20} className="shrink-0 text-slate-400 group-hover:text-black transition-colors" />
                                <span className="text-base font-medium group-hover:text-slate-900 transition-colors">+62 22 1234 5678</span>
                            </li>
                            <li className="flex gap-4 items-center text-slate-600 group">
                                <Mail size={20} className="shrink-0 text-slate-400 group-hover:text-black transition-colors" />
                                <span className="text-base font-medium group-hover:text-slate-900 transition-colors">info@smkbaktinusantara.sch.id</span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-8">
                        <h3 className="text-lg font-bold text-slate-800">Tautan Cepat</h3>
                        <ul className="space-y-4">
                            {[
                                "PPDB Online 2026",
                                "Bursa Kerja Khusus",
                                "Galeri Kegiatan",
                                "Peta Lokasi & Kontak"
                            ].map((item) => (
                                <li key={item}>
                                    <button className="text-slate-600 hover:text-slate-900 hover:translate-x-1 transition-all text-base font-medium">
                                        {item}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Divider Line */}
                <div className="pt-10 border-t border-slate-200 flex justify-center">
                    <p className="text-sm text-slate-500 font-medium">
                        &copy; {currentYear} SMK Bakti Nusantara. Developed with Pride.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

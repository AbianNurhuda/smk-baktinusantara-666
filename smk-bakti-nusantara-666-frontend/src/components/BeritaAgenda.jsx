import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Loader2 } from 'lucide-react';
import { apiFetch } from '../utils/api';

const BeritaAgenda = () => {
    const [articles, setArticles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Use static dummy data directly if API is unavailable or empty
        const dummyArticles = [
            {
                id: 1,
                title: 'SMK Bakti Nusantara Resmi Menjadi SMK Pusat Keunggulan',
                excerpt: 'Langkah besar dalam sejarah sekolah, kami terpilih menjadi salah satu dari 100 SMK terbaik di Indonesia tahun ini.',
                category: 'Berita',
                author: 'Admin SMK',
                image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                published_at: '2026-03-12T00:00:00.000000Z',
                is_published: true,
            },
            {
                id: 2,
                title: 'Workshop Nasional: Masa Depan Web Modern bersama Google Developers',
                excerpt: 'Menghadirkan pembicara ahli dari Google untuk membekali siswa dengan teknologi React dan Cloud Computing.',
                category: 'Agenda',
                author: 'Humas',
                image_url: 'https://images.unsplash.com/photo-1540575861501-7ad05823875a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                published_at: '2026-03-08T00:00:00.000000Z',
                is_published: true,
            },
            {
                id: 3,
                title: 'Prestasi Membanggakan: Juara 1 Lomba LKS Bidang IT Networking',
                excerpt: 'Selamat kepada tim TKJ yang berhasil meraih medali emas di tingkat Provinsi Jawa Barat.',
                category: 'Prestasi',
                author: 'Kesiswaan',
                image_url: 'https://images.unsplash.com/photo-1523240715639-6f060d29668a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                published_at: '2026-03-05T00:00:00.000000Z',
                is_published: true,
            }
        ];

        setArticles(dummyArticles);
        setIsLoading(false);
    }, []);

    const stripHtml = (html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return doc.body.textContent || "";
    };

    return (
        <section className="section bg-white border-t border-gray-100 flex flex-col justify-center">
            <div className="container max-w-7xl mx-auto px-6 pt-12 pb-16">
                
                {/* Header Layout */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div className="max-w-xl">
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-4 tracking-tight">
                            Berita & Agenda
                        </h2>
                        <p className="text-lg text-muted">
                            Ikuti informasi terkini seputar kegiatan di SMK Bakti Nusantara.
                        </p>
                    </div>

                    <Link to="/kesiswaan/berita-agenda" className="btn btn-secondary font-semibold shrink-0" aria-label="Lihat semua berita">
                        Lihat Semua
                    </Link>
                </div>

                {/* Content */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-12 h-12 text-active animate-spin" />
                        <p className="text-muted font-medium">Memuat berita...</p>
                    </div>
                ) : articles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article) => (
                            <Link 
                                to={`/kesiswaan/berita-agenda?id=${article.id}`} 
                                key={article.id}
                                className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className="bg-white/90 backdrop-blur-sm text-active text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                                            {article.category}
                                        </span>
                                    </div>
                                    <img 
                                        src={article.image_url || 'https://images.unsplash.com/photo-1546410531-ff4cb37b4e28?auto=format&fit=crop&q=80'} 
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546410531-ff4cb37b4e28?auto=format&fit=crop&q=80' }}
                                    />
                                </div>
                                
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-xs font-medium text-muted mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {new Date(article.published_at || article.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric', month: 'long', year: 'numeric'
                                            })}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <User size={14} />
                                            {article.author}
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-xl font-bold text-active mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                        {article.title}
                                    </h3>
                                    
                                    <p className="text-sm text-muted line-clamp-3 mb-6 flex-grow">
                                        {article.excerpt || stripHtml(article.content)}
                                    </p>
                                    
                                    <div className="flex items-center text-primary font-bold text-sm mt-auto group-hover:gap-2 transition-all">
                                        Baca Selengkapnya <ArrowRight size={16} className="ml-1" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-24 bg-subtle/50 rounded-3xl border border-dashed border-gray-200">
                        <p className="text-base font-medium text-muted">
                            Belum ada berita terbaru.
                        </p>
                    </div>
                )}

            </div>
        </section>
    );
};

export default BeritaAgenda;

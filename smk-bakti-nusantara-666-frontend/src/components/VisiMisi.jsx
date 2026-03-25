import React from 'react';

const VisiMisi = () => {
    const contentList = [
        {
            id: '01',
            title: 'Visi',
            desc: 'Menjadi lembaga pendidikan kejuruan yang unggul dalam menghasilkan lulusan yang bertaqwa, profesional, kompetitif, dan memiliki jiwa kewirausahaan yang tinggi.'
        },
        {
            id: '02',
            title: 'Misi',
            desc: 'Menyelenggarakan pembelajaran berbasis industri (Teaching Factory), menanamkan karakter luhur, serta menjalin kemitraan strategis dengan Dunia Usaha dan Dunia Industri (DUDI).'
        },
        {
            id: '03',
            title: 'Nilai Kami',
            desc: 'Integritas, profesionalisme, inovasi, dan semangat gotong royong dalam setiap aspek pendidikan dan pengembangan siswa.'
        }
    ];

    return (
        <section className="section bg-white text-primary pb-35">
            <div className="container max-w-6xl mx-auto px-6 pt-2 pb-0 md:pt-4">
                <div className="grid md:grid-cols-2 gap-16 md:gap-24">

                    {/* Left Column - Heading Context */}
                    <div className="flex flex-col">
                        <h4 className="text-sm font-bold text-active uppercase tracking-widest mb-6">
                            Tentang Kami
                        </h4>
                        {/* Standardized typography (text-5xl lg:text-6xl) and tighter leading */}
                        <h2 className="text-5xl lg:text-6xl font-extrabold text-active leading-tight mb-6 tracking-tight">
                            Sekilas Profil <br />
                            SMK Bakti Nusantara
                        </h2>
                        <p className="text-lg text-muted leading-relaxed max-w-md">
                            Membangun generasi yang siap menghadapi tantangan
                            global melalui pendidikan kejuruan berkualitas.
                        </p>
                    </div>

                    {/* Right Column - Lists */}
                    <div className="flex flex-col">
                        {contentList.map((item, index) => (
                            <div
                                key={item.id}
                                className={`flex flex-col ${index !== 0 ? 'border-t py-6' : 'pb-6'}`}
                            >
                                <div className="flex items-baseline gap-4 mb-3">
                                    <span className="text-base font-bold text-muted w-6">{item.id}</span>
                                    <h3 className="text-2xl font-bold text-active">{item.title}</h3>
                                </div>
                                {/* Standardized alignment with the heading text, bypassing the number width */}
                                <p className="text-base text-muted leading-relaxed pl-10 md:pr-8">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default VisiMisi;

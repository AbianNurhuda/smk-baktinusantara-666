import React, { useState } from 'react';

const ProgramKeahlian = () => {
    const [activeTab, setActiveTab] = useState(0);

    const programs = [
        {
            id: '01',
            title: 'Rekayasa Perangkat Lunak',
            desc: 'Deep-dive into software development, architecture, and modern web/app engineering.',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
        },
        {
            id: '02',
            title: 'Teknik Komputer & Jaringan',
            desc: 'Mastering network infrastructure, cloud systems, and cyber security protocols.',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1634&q=80'
        },
        {
            id: '03',
            title: 'Manajemen Perkantoran',
            desc: 'Modern office administration, digital archiving, and professional communication.',
            image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
        }
    ];

    return (
        <section className="section bg-white pt-0">
            <div className="container max-w-6xl mx-auto px-6 pt-0 pb-12 md:pb-16">

                {/* Header - Standardized typography classes */}
                <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-active mb-4 tracking-tight">
                        Program Keahlian
                    </h2>
                    <p className="text-lg text-muted">
                        Membangun keahlian spesifik dengan standar industri global.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

                    {/* Left Column - Selectable List (accessible interactions) */}
                    <div className="flex flex-col border-b md:border-b-0 space-y-0" role="tablist">
                        {programs.map((prog, idx) => {
                            const isActive = activeTab === idx;
                            return (
                                <button
                                    key={prog.id}
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveTab(idx)}
                                    className={`py-6 flex flex-col cursor-pointer transition-all duration-300 border-t outline-none rounded-lg px-4
                                ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'}
                            `}
                                >
                                    <div className="flex items-baseline gap-4 mb-3 w-full">
                                        <span className={`text-sm font-bold w-6 text-left ${isActive ? 'text-active' : 'text-muted'}`}>
                                            {prog.id}
                                        </span>
                                        <h3 className={`text-2xl md:text-3xl font-bold leading-none text-left flex-grow ${isActive ? 'text-active' : 'text-muted'}`}>
                                            {prog.title}
                                        </h3>
                                    </div>

                                    {/* Smooth accordion effect with grid approach for perfect transition */}
                                    <div
                                        className="grid transition-all duration-300 ease-in-out w-full"
                                        style={{ gridTemplateRows: isActive ? '1fr' : '0fr' }}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="text-sm text-muted leading-relaxed pl-10 max-w-sm text-left pt-2 pb-1">
                                                {prog.desc}
                                            </p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Column - Image display container */}
                    <div className="relative w-full h-400 md:h-520 rounded-3xl overflow-hidden shadow-lg bg-gray-100 group">
                        {/* Fallback pattern during load or crossfade */}
                        <div className="absolute inset-0 bg-subtle"></div>

                        {programs.map((prog, idx) => (
                            <img
                                key={prog.id}
                                src={prog.image}
                                alt={prog.title}
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:group-hover\:scale-105 ${activeTab === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                                loading={idx === 0 ? "eager" : "lazy"}
                            />
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default ProgramKeahlian;

import { useState } from "react";
import { listTools } from "../data";
import BangkitLogo from "/assets/bangkit-logo.png";
import UNSLogo from "/assets/logo-uns.webp";
import AfiLogo from "/assets/afi-logo-ijo.webp";
import DataImage from "../data";

const AboutSlider = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    const slides = [
        {
            title: "Summary",
            icon: "ri-user-smile-line",
            content: (
                <div className="flex flex-col gap-6 animate-fade-in">
                    <p className="text-lg leading-relaxed text-zinc-800">
                        Hi, I'm <span className="text-primary font-bold">Aura Yasmin Ariyanto</span>, but you can call me "Aura". 
                        I thrive where <span className="font-semibold underline decoration-primary/30 underline-offset-4">programming</span> and <span className="font-semibold underline decoration-primary/30 underline-offset-4">data analysis</span> meet. 
                        I'm dedicated to capturing, cleaning, and leveraging information to drive impactful decisions.
                    </p>
                    <p className="text-lg leading-relaxed text-zinc-800">
                        I characterize myself as a <span className="italic">hard-working, adaptive, and growth-oriented</span> individual, always eager to tackle new challenges in the tech landscape.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                        <div className="flex items-center gap-4 p-3 bg-white/40 rounded-xl border border-zinc-900/10">
                            <i className="ri-map-pin-fill text-primary text-xl"></i>
                            <span className="font-medium">Surakarta, Indonesia</span>
                        </div>
                        <div className="flex items-center gap-4 p-3 bg-white/40 rounded-xl border border-zinc-900/10">
                            <i className="ri-mail-line text-primary text-xl"></i>
                            <span className="font-medium truncate text-sm">auraaa.yasminn@gmail.com</span>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: "Education",
            icon: "ri-book-read-line",
            content: (
                <div className="flex flex-col gap-6 animate-fade-in">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-4 p-5 bg-white/50 rounded-2xl border border-zinc-900/10 hover:border-primary/30 transition-all group">
                            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm group-hover:scale-105 transition-transform">
                                <img src={UNSLogo} alt="UNS" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg leading-tight">Universitas Sebelas Maret</h4>
                                <p className="text-primary font-semibold text-xs mb-1 uppercase tracking-wider">Bachelor of Mathematics</p>
                                <p className="text-sm text-zinc-600">Aug 2021 - Jun 2025</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-5 bg-white/50 rounded-2xl border border-zinc-900/10 hover:border-primary/30 transition-all group">
                            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm group-hover:scale-105 transition-transform">
                                <img src={BangkitLogo} alt="Bangkit" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg leading-tight">Bangkit Academy</h4>
                                <p className="text-primary font-semibold text-xs mb-1 uppercase tracking-wider">Machine Learning Path</p>
                                <p className="text-sm text-zinc-600">Aug 2023 - Jan 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: "Experience",
            icon: "ri-briefcase-4-line",
            content: (
                <div className="flex flex-col gap-6 animate-fade-in">
                    <div className="flex items-center gap-4 p-5 bg-white/50 rounded-2xl border border-zinc-900/10 hover:border-primary/30 transition-all group">
                        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm group-hover:scale-105 transition-transform">
                            <img src={AfiLogo} alt="AFI" className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg leading-tight">CV. Agro Farmery Indonesia</h4>
                            <p className="text-primary font-semibold text-xs mb-1 uppercase tracking-wider">IT & App Developer Intern</p>
                            <p className="text-sm text-zinc-600">Nov 2025 - Present</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 bg-primary/5 rounded-2xl border border-primary/20 hover:bg-primary/10 transition-colors text-center">
                            <h1 className="text-4xl font-black text-primary mb-1">45 +</h1>
                            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-primary/70">Projects</p>
                        </div>
                        <div className="p-5 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 text-center">
                            <h1 className="text-4xl font-black mb-1">1 +</h1>
                            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest opacity-80">Years EXP</p>
                        </div>
                    </div>
                    
                    <div className="p-4 bg-white/40 rounded-xl border border-zinc-900/10 italic text-sm text-center text-zinc-700">
                        "Focusing on data-driven solutions and web technologies."
                    </div>
                </div>
            )
        },
        {
            title: "Certification",
            icon: "ri-medal-2-line",
            content: (
                <div className="flex flex-col gap-6 animate-fade-in">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-5 bg-white/50 rounded-2xl border border-zinc-900/10 group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                    <i className="ri-google-fill text-2xl"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg leading-tight bg-zinc-900 ring-2 ring-zinc-900 text-white rounded px-2 mb-1 group-hover:bg-primary group-hover:ring-primary transition-colors">IT Automation with Python</h4>
                                    <p className="text-sm font-medium text-zinc-600">Issued by Google • 2023</p>
                                </div>
                            </div>
                            <i className="ri-external-link-line opacity-0 group-hover:opacity-100 transition-opacity"></i>
                        </div>
                        <div className="flex items-center justify-between p-5 bg-white/50 rounded-2xl border border-zinc-900/10 group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-zinc-900/10 rounded-xl flex items-center justify-center text-zinc-900">
                                    <i className="ri-database-2-line text-2xl"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg leading-tight bg-zinc-900 ring-2 ring-zinc-900 text-white rounded px-2 mb-1 group-hover:bg-primary group-hover:ring-primary transition-colors">Data Analytics Professional</h4>
                                    <p className="text-sm font-medium text-zinc-600">Issued by Google • 2023</p>
                                </div>
                            </div>
                            <i className="ri-external-link-line opacity-0 group-hover:opacity-100 transition-opacity"></i>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: "Core Stacks",
            icon: "ri-cpu-line",
            content: (
                <div className="flex flex-col gap-6 animate-fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4 border-b border-primary/20 pb-2">
                                <i className="ri-database-line text-primary"></i>
                                <h4 className="text-primary font-bold uppercase text-xs tracking-tighter">Data Science Tools</h4>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                                {listTools.slice(8, 11).map((item) => (
                                    <div key={item.id} className="w-12 h-12 bg-white border border-zinc-900/10 rounded-xl p-2 hover:scale-110 transition-transform shadow-sm" title={item.nama}>
                                        <img src={item.gambar} alt={item.nama} className="w-full h-full object-contain" />
                                    </div>
                                ))}
                                <div className="w-12 h-12 bg-zinc-900 text-white rounded-xl p-2 flex items-center justify-center font-bold text-[10px]">
                                    +5
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-4 border-b border-primary/20 pb-2">
                                <i className="ri-code-s-slash-line text-primary"></i>
                                <h4 className="text-primary font-bold uppercase text-xs tracking-tighter">Web Dev & Tech</h4>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                                {listTools.slice(0, 4).map((item) => (
                                    <div key={item.id} className="w-12 h-12 bg-white border border-zinc-900/10 rounded-xl p-2 hover:scale-110 transition-transform shadow-sm" title={item.nama}>
                                        <img src={item.gambar} alt={item.nama} className="w-full h-full object-contain" />
                                    </div>
                                ))}
                                <div className="w-12 h-12 bg-zinc-900 text-white rounded-xl p-2 flex items-center justify-center font-bold text-[10px]">
                                    +8
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="w-full xl:w-5/6 lg:w-4/5 mx-auto px-4">
            
            {/* Horizontal Navigation Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-8 no-scrollbar overflow-x-auto pb-4 sm:pb-0">
                {slides.map((slide, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveSlide(index)}
                        className={`flex items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-300 border ${
                            activeSlide === index 
                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30 translate-y-[-2px]' 
                            : 'bg-secondary/50 text-zinc-700 border-zinc-600 hover:bg-secondary hover:border-zinc-900'
                        }`}
                    >
                        <i className={`${slide.icon} ${activeSlide === index ? 'text-white' : 'text-primary'} text-lg`}></i>
                        <span className="font-bold text-sm tracking-tight whitespace-nowrap">{slide.title}</span>
                    </button>
                ))}
            </div>

            {/* Main Content Card */}
            <div className="relative glass-card p-1">
                <div className="bg-secondary rounded-[10px] p-8 md:p-12 relative overflow-hidden">
                    
                    {/* Floating Background Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                    {/* Content Header */}
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-900/5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center animate-bounce-subtle">
                                <i className={`${slides[activeSlide].icon} text-lg`}></i>
                            </div>
                            <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900">
                                {slides[activeSlide].title}
                            </h3>
                        </div>
                        <div className="hidden sm:flex gap-1">
                            {slides.map((_, i) => (
                                <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === i ? 'w-8 bg-primary' : 'w-1.5 bg-zinc-300'}`}></div>
                            ))}
                        </div>
                    </div>

                    {/* Slide Content Area */}
                    <div className="min-h-[300px] flex flex-col justify-center">
                        <div key={activeSlide} className="animate-fade-in slide-in-from-bottom-2 duration-500">
                            {slides[activeSlide].content}
                        </div>
                    </div>

                    {/* Quick Navigation Controls (Next/Prev) */}
                    <div className="mt-10 pt-6 border-t border-zinc-900/5 flex items-center justify-between">
                        <button
                            onClick={() => setActiveSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))}
                            className="group flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-bold uppercase text-xs tracking-widest"
                        >
                            <i className="ri-arrow-left-s-line text-xl group-hover:translate-x-[-4px] transition-transform"></i>
                            <span>Prev</span>
                        </button>

                        <div className="text-zinc-400 font-black text-sm select-none opacity-50">
                            0{activeSlide + 1} / 0{slides.length}
                        </div>

                        <button
                            onClick={() => setActiveSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0))}
                            className="group flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-bold uppercase text-xs tracking-widest"
                        >
                            <span>Next</span>
                            <i className="ri-arrow-right-s-line text-xl group-hover:translate-x-[4px] transition-transform"></i>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AboutSlider;

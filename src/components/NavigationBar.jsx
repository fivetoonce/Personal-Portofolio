import { useState, useEffect } from "react";

const NavigationBar = () => {
    const [active, setActive] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 150) {
                setActive(true);
            } else {
                setActive(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="navbar py-7 flex justify-between items-center">
            <div className="logo">
                <h1 className="text-3xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white">aurayaarie</h1>
            </div>
            <ul className={`menu flex items-center gap-4 sm:gap-10 md:static fixed left-1/2 -translate-x-1/2 md:-translate-x-0 md:opacity-100 bg-zinc-900/50 backdrop-blur-md p-4 rounded-3xl md:bg-transparent transition-all md:transition-none ${active ? "top-4 opacity-100" : "-top-20 opacity-0"}`}>
                <li><a href="#hero" className="sm:text-lg text-base font-medium hover:text-primary transition-colors">Home</a></li>
                <li><a href="#about" className="sm:text-lg text-base font-medium hover:text-primary transition-colors">About</a></li>
                <li><a href="#projects" className="sm:text-lg text-base font-medium hover:text-primary transition-colors">Projects</a></li>
                <li><a href="#contact" className="sm:text-lg text-base font-medium hover:text-primary transition-colors">Contact</a></li>
            </ul>
        </div>
    )
}

export default NavigationBar
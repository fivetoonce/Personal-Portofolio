import DataImage from "./data";
import { listTools, listProyek } from "./data";
import { Routes, Route } from "react-router-dom";
import AboutSlider from "./components/AboutSlider";
import TypedRoles from "./components/TypedRoles";

function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden px-6 lg:px-24">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute top-[20%] -left-[100px] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 right-[10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] -z-10"></div>

      {/*Hero Section*/}
      <div className="hero flex flex-col-reverse md:flex-row items-center justify-between pt-16 md:pt-32 gap-12" id="hero">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 mb-8 bg-zinc-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-zinc-700/50 hover:border-primary/50 transition-colors group">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <p className="text-sm font-medium text-zinc-300">Available for new opportunities</p>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Hello There, <br />
            I'm <span className="text-primary italic">Aura</span> ;)
          </h1>

          <TypedRoles />

          <p className="text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
            My passion for <span className="font-semibold">data analysis</span> laid the foundation for my journey into <span className="font-semibold">software development</span>.
            Check out my work below.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a href="#" className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:opacity-90 hover:scale-105 transition-all shadow-lg shadow-primary/20 active:scale-95">
              Get Resume <i className="ri-download-cloud-fill ml-2"></i>
            </a>
            <a href="#projects" className="w-full sm:w-auto bg-zinc-800/80 backdrop-blur-md border border-zinc-700 px-8 py-4 rounded-2xl font-bold text-white hover:bg-zinc-700 transition-all active:scale-95">
              View Projects
            </a>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-secondary/30 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative animate-float">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-[300px] md:w-[450px] xl:w-[500px] drop-shadow-2xl" />
          </div>
        </div>
      </div>

      {/*About Section*/}
      <div className="about mt-48 py-20" id="about">
        <div className="flex flex-col items-center mb-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full"></div>
        </div>
        <AboutSlider />
      </div>

      {/*Projects Section*/}
      <div className="projects mt-48 py-20" id="projects">
        <div className="flex flex-col items-center mb-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Projects</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full mb-6"></div>
          <p className="text-zinc-700 max-w-lg">Feel free to check out my latest projects.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listProyek.map((item) => (
            <div key={item.id} className="group relative glass-card p-4 hover:translate-y-[-8px] transition-all duration-500">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                <img src={item.gambar} alt={item.nama} className="w-full h-full object-cover group-hover:scale-110 transition-duration-700" />
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors uppercase tracking-tight">{item.nama}</h3>
              <p className="text-zinc-900 text-sm mb-6 line-clamp-3 leading-relaxed">{item.desk}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {item.tools.map((tool, index) => (
                  <span className="text-[10px] uppercase tracking-widest font-bold py-1 px-3 bg-zinc-800/80 rounded-full border border-zinc-700 text-zinc-300" key={index}>
                    {tool}
                  </span>
                ))}
              </div>

              <a href="#" className="inline-flex items- center justify-center w-full bg-zinc-900 hover:bg-primary text-white py-3 rounded-xl border border-primary/20 transition-all font-bold">
                Check Project
              </a>
            </div>
          ))}
        </div>
      </div>

      {/*Contact Section*/}
      <div className="contact mt-48 mb-32" id="contact">
        <div className="flex flex-col items-center mb-10 text-center">
          <h2 className="text-4xl md:text-5xl text-center font-bold mb-4">Contact</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full mb-6"></div>
        </div>
        <div className="glass-card p-8 md:p-16 max-w-4xl mx-auto overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold mb-4">Let's <span className="text-gradient">Connect.</span></h2>
              <p className="mb-8 max-w-sm">Siap untuk berkolaborasi atau sekadar menyapa? Langsung saja hubungi saya melalui form ini.</p>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-800/30 border border-zinc-700/50">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <i className="ri-mail-line"></i>
                  </div>
                  <span className="text-sm font-medium">auraaa.yasminn@gmail.com</span>
                </div>
              </div>
            </div>

            <form action="https://formsubmit.co/auraaa.yasminn@gmail.com" method="POST" className="md:w-1/2 flex flex-col gap-4" autoComplete="off">
              <input type="text" name="name" placeholder="Name" className="bg-zinc-950/50 border border-zinc-800 p-4 rounded-xl focus:outline-none focus:border-primary transition-colors" required />
              <input type="email" name="email" placeholder="Email" className="bg-zinc-950/50 border border-zinc-800 p-4 rounded-xl focus:outline-none focus:border-primary transition-colors" required />
              <textarea name="message" rows={4} placeholder="Your Message" className="bg-zinc-950/50 border border-zinc-800 p-4 rounded-xl focus:outline-none focus:border-primary resize-none transition-colors" required ></textarea>
              <button type="submit" className="bg-zinc-900 text-white p-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20 active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

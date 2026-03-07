import DataImage from "./data";
import { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      {/*Hero Section*/}
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div>
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" />
            <p>
              <i className="ri-double-quotes-l"></i>
              The beginning of one thing can be the rest of everything.
              <i className="ri-double-quotes-r"></i>
            </p>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">Hello, I am Aura Yasmin Ariyanto</h1>
          <p className="text-base/loose mb-6 opacity-70">Saya memiliki ketertarikan dalam bidang Data dan Pemrograman. Saat ini saya sedang belajar membuat website portofolio menggunakan ReactJS dan TailwindCSS.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="bg-violet-500 p-4 rounded-2xl hover:bg-violet-400">Resume <i className="ri-download-cloud-fill"></i></a>
            <a href="#" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-400">Latest Projects</a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] md:ml-auto" />
      </div>

      {/*About Section*/}
      <div className="about mt-32 py-10">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg">
          <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md mb-10 sm:hidden" />
          <p className="text-base/loose mb-10">
            Hi, perkenalkan saya Aura
          </p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden" />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">3</h1>
                <p>Education</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">45 <span className="text-violet-500">+</span></h1>
                <p>Project Completed</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">1 <span className="text-violet-500">+</span></h1>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
        <div className="tools mt-32 ">
          <h1 className="text-4xl/snug font-bold mb-4">Tools</h1>
          <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose mb-6 opacity-50">Berikut ini adalah beberapa tools yang biasa saya pakai untuk mengolah data dan membuat website.</p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((item) => (
              <div className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" key={item.id}>
                <img src={item.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group:hover:bg-zinc-900" />
                <div>
                  <h4 className="font-bold">{item.nama}</h4>
                  <p className="opacity-50">{item.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/*Projects Section*/}
      <div className="projects mt-32 py-10">
        <h1 className="text-center text-4xl font-bold mb-2">Projects</h1>
        <p className="text-base/loose text-center mb-6 opacity-50">Berikut ini adalah beberapa project yang saya buat.</p>
        <div className="projects-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listProyek.map((item) => (
            <div key={item.id} className="p-4 bg-zinc-800 rounded-md">
              <img src={item.gambar} alt="Project Image" />
              <div>
                <h1 className="text-2xl font-bold my-4">{item.nama}</h1>
                <p className="text-base/loose mb-4">{item.desk}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool, index) => (
                    <p className="py-1 px-3 border border-zinc-500 rounded-md font-semibold" key={index}>{tool}</p>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a href="#" className="bg-violet-500 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-400">View Project</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*Contact Section*/}
      <div className="contact mt-32 sm:p-10 p-0">
        <h1 className="text-4xl font-bold mb-2 text-center">Contact</h1>
        <p className="text-base/loose mb-10 opacity-50 text-center">Let's connect with me.</p>
        <form action="https://formsubmit.co/auraaa.yasminn@gmail.com" method="POST" className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md" autoComplete="off">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Name</label>
              <input type="text" name="name" placeholder="Input your name" className="border-zinc-200 p-2 rounded-md" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input type="email" name="email" placeholder="Input your email" className="border-zinc-200 p-2 rounded-md" required />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-semibold">Message</label>
              <textarea name="message" id="message" cols={50} rows={7} placeholder="Input your message" className="border-zinc-200 p-2 rounded-md" required ></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="bg-violet-500 p-3 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-violet-400">Send Message</button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default App;

import DataImage from "./data";

function App() {
  return (
    <>
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div>
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            {/*<img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" />*/}
            <p>
              <i className="ri-double-quotes-l"></i>
              The beginning of one thing can be the rest of everything.
              <i className="ri-double-quotes-r"></i>
            </p>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">Hi, Saya Awra</h1>
          <p className="text-base/loose mb-6 opacity-70">Saya memiliki ketertarikan dalam bidang Data dan Pemrograman. Saat ini saya sedang belajar membuat website portofolio menggunakan ReactJS dan TailwindCSS.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="bg-violet-500 p-4 rounded-2xl hover:bg-violet-400">Resume <i className="ri-download-cloud-fill"></i></a>
            <a href="#" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-400">Recent Projects</a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] md:ml-auto" />
      </div>
    </>
  )
}

export default App;

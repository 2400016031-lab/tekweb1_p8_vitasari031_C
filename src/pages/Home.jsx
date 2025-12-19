import FotoProfile from "../assets/my.jpg";

export default function Home() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-100 text-amber-900 flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Foto Profil */}
        <div className="flex justify-center order-2 md:order-1">
          <div className="relative">
            <div className="w-80 h-80 rounded-full overflow-hidden border-8 border-amber-300 shadow-2xl">
              <img 
                src={FotoProfile} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Dekorasi bulat */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-200 rounded-full"></div>
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-stone-200 rounded-full"></div>
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left order-1 md:order-2">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, Saya <span className="text-amber-700">Vitasari</span>
          </h1>
          <p className="text-xl md:text-2xl text-amber-800 mb-4 font-semibold">
            Mahasiswa Sistem Informasi | Semester 3
          </p>
          <p className="text-lg text-amber-700 mb-8 leading-relaxed">
            Passionate dalam mengembangkan aplikasi web dan mobile yang memberikan solusi 
            untuk kemudahan masyarakat. Saya fokus pada pengembangan sistem informasi yang 
            user-friendly dan inovatif.
          </p>
          
          {/* Quick Info */}
          <div className="bg-amber-100 p-6 rounded-lg mb-8 border-2 border-amber-200">
            <h3 className="font-bold text-lg mb-3 text-amber-900">Keahlian Saya:</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-amber-200 px-4 py-2 rounded-full text-sm font-semibold">Web Development</span>
              <span className="bg-amber-200 px-4 py-2 rounded-full text-sm font-semibold">UI/UX Design</span>
              <span className="bg-amber-200 px-4 py-2 rounded-full text-sm font-semibold">System Analysis</span>
              <span className="bg-amber-200 px-4 py-2 rounded-full text-sm font-semibold">Project Management</span>
            </div>
          </div>

          <div className="flex gap-4 justify-center md:justify-start">
            <a 
              href="/projects" 
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
            >
              Lihat Project Saya
            </a>
            <a 
              href="/contact"
              className="inline-block border-2 border-amber-600 text-amber-900 hover:bg-amber-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
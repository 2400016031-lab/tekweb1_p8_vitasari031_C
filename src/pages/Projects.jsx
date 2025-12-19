import ProjectCard from "../Components/ProjectCard";

import Foto1 from "../assets/1.jpg";
import Foto2 from "../assets/2.jpg";
import Foto3 from "../assets/3.jpg";

const projects = [
  {
    id: 1,
    title: "Go-Tourist",
    subtitle: "Aplikasi Transportasi Online Terintegrasi",
    desc: "Aplikasi mobile berbasis web yang menyediakan layanan transportasi online yang transparan dan terpercaya. Dilengkapi dengan fitur real-time tracking, sistem pembayaran digital, dan rating driver untuk meningkatkan kepercayaan pengguna.",
    tech: ["React", "Node.js", "Google Maps API", "Firebase"],
    image: Foto1,
  },
  {
    id: 2,
    title: "Aplikasi Sehat",
    subtitle: "Platform Kesehatan Digital",
    desc: "Aplikasi kesehatan yang membantu pengguna untuk memantau kondisi kesehatan, melakukan konsultasi online dengan dokter, dan mengatur jadwal check-up. Fitur unggulan termasuk tracking nutrisi, reminder minum obat, dan riwayat kesehatan digital.",
    tech: ["React Native", "MongoDB", "Express.js", "Health API"],
    image: Foto2,
  },
  {
    id: 3,
    title: "Portal Kewirausahaan",
    subtitle: "Platform Pembelajaran Wirausaha",
    desc: "Website edukasi kewirausahaan yang menyediakan panduan lengkap cara membuat karya dan produk kreatif. Dilengkapi dengan tutorial step-by-step, tips marketing, dan marketplace untuk menjual produk karya mahasiswa.",
    tech: ["React", "Tailwind CSS", "Laravel", "MySQL"],
    image: Foto3,
  },
];

export default function Projects() {
  return (
    <section className="py-16 bg-gradient-to-br from-amber-50 to-stone-100 text-amber-900 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-12 px-6">
        <h2 className="text-5xl font-bold mb-4 text-amber-900">My Projects</h2>
        <p className="text-xl text-amber-800 max-w-2xl mx-auto">
          Berikut adalah beberapa project yang telah saya kerjakan selama perkuliahan. 
          Setiap project dirancang untuk memberikan solusi nyata dalam kehidupan sehari-hari.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((item) => (
            <ProjectCard
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              desc={item.desc}
              tech={item.tech}
              image={item.image}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16 px-6">
        <div className="bg-amber-100 border-2 border-amber-300 rounded-lg p-8 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-amber-900">Tertarik Berkolaborasi?</h3>
          <p className="text-amber-800 mb-6">
            Saya terbuka untuk kolaborasi project atau diskusi tentang pengembangan aplikasi!
          </p>
          <a 
            href="/contact"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Hubungi Saya
          </a>
        </div>
      </div>
    </section>
  );
}
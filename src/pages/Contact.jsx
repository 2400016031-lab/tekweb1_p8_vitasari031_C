export default function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-100 text-amber-900 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-amber-900">Hubungi Saya</h1>
          <p className="text-xl text-amber-800">Mari berdiskusi tentang project atau kolaborasi!</p>
        </div>

        {/* Contact Info & Form */}
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6 text-amber-900">Info Kontak</h2>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-300 rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
                📧
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Email</h3>
                <p className="text-amber-700">vitavtsr03@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-300 rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
                📱
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">WhatsApp</h3>
                <p className="text-amber-700">+62 851-9941-631</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-300 rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
                📍
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Lokasi</h3>
                <p className="text-amber-700">Yogyakarta, Indonesia</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-300 rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
                🎓
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Pendidikan</h3>
                <p className="text-amber-700">Sistem Informasi - Semester 3</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-4">
              <h3 className="font-semibold text-lg mb-4">Social Media</h3>
              <div className="flex gap-4">
                <a href="https://wa.me/6285199941631" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-stone-200 hover:bg-amber-400 rounded-lg flex items-center justify-center transition-colors text-xl">
                  💬
                </a>
                <a href="mailto:vitavtsr03@gmail.com" className="w-12 h-12 bg-stone-200 hover:bg-amber-400 rounded-lg flex items-center justify-center transition-colors text-xl">
                  ✉️
                </a>
                <a href="#" className="w-12 h-12 bg-stone-200 hover:bg-amber-400 rounded-lg flex items-center justify-center transition-colors text-xl">
                  📷
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-amber-200">
            <h2 className="text-2xl font-bold mb-6 text-amber-900">Kirim Pesan</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-900">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-900">Email</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  className="w-full px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-900">Subjek</label>
                <input 
                  type="text" 
                  placeholder="Topik pesan"
                  className="w-full px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-900">Pesan</label>
                <textarea 
                  rows="5"
                  placeholder="Tulis pesan Anda di sini..."
                  className="w-full px-4 py-3 bg-amber-50 border-2 border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-900"
                ></textarea>
              </div>

              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition-colors shadow-lg">
                Kirim Pesan
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
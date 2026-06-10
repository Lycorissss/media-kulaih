import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary to-orange-600">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Hubungi Kami Sekarang
            </h2>
            <p className="text-lg text-white text-opacity-90 mb-8 leading-relaxed">
              Tim Media Kuliah siap membantu Anda dalam setiap langkah perjalanan akademik. Jangan ragu untuk menghubungi kami untuk konsultasi awal yang gratis!
            </p>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md flex-shrink-0 mt-1">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Telepon</p>
                  <p className="text-white text-opacity-90">+62 (21) 1234-5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md flex-shrink-0 mt-1">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Email</p>
                  <p className="text-white text-opacity-90">info@mediakuliah.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md flex-shrink-0 mt-1">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Lokasi</p>
                  <p className="text-white text-opacity-90">
                    Jl. Menteng Raya No. 29<br />
                    Jakarta Pusat, 12160
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-white rounded-xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Kirim Pesan
            </h3>

            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Masukkan email Anda"
                  className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Pilih topik konsultasi"
                  className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Pesan
                </label>
                <textarea
                  id="message"
                  placeholder="Ceritakan kebutuhan Anda..."
                  rows={4}
                  className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 text-base"
              >
                Kirim Pesan
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

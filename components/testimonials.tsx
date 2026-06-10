import { Star } from 'lucide-react'

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Dr. Siti Nurhaliza',
      role: 'Dosen Universitas Negeri Jakarta',
      text: 'Media Kuliah benar-benar membantu saya mencapai target publikasi untuk kenaikan jabatan. Tim yang profesional dan responsif!',
      rating: 5
    },
    {
      name: 'Prof. Bambang Sutrisno',
      role: 'Peneliti Senior LIPI',
      text: 'Dengan bimbingan Media Kuliah, artikel saya berhasil diterima di jurnal internasional tier-1. Pengalaman yang luar biasa!',
      rating: 5
    },
    {
      name: 'Dr. Eka Prasetya',
      role: 'Dosen Universitas Gadjah Mada',
      text: 'Pendampingan yang detail dan sistematis. Sangat membantu dalam menavigasi proses review dan revisi reviewer.',
      rating: 5
    },
    {
      name: 'Ir. Muhammad Fajar',
      role: 'Peneliti Doktoral',
      text: 'Konsultasi awal gratis mereka sangat bermanfaat. Saya bisa melihat potensi penelitian saya dari perspektif berbeda.',
      rating: 5
    }
  ]

  return (
    <section className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Apa Kata Klien Kami
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-secondary border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground text-lg mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

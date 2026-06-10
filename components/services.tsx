import { CheckCircle, Lightbulb, PenTool, BookMarked, BarChart3, FileText } from 'lucide-react'

export default function ServicesSection() {
  const services = [
    {
      icon: Lightbulb,
      title: 'Riset dan Konsultasi Topik',
      description: 'Kami membantu menentukan topik penelitian yang relevan dan original dengan potensi publikasi tinggi.',
      highlight: false
    },
    {
      icon: PenTool,
      title: 'Penulisan Artikel Ilmiah',
      description: 'Pendampingan menulis artikel ilmiah dari struktur, konten, hingga format sesuai standar jurnal.',
      highlight: true
    },
    {
      icon: FileText,
      title: 'Editing dan Revisi Akademik',
      description: 'Penyuntingan profesional mencakup konten, gaya bahasa akademik, dan format sesuai target jurnal.',
      highlight: false
    },
    {
      icon: BarChart3,
      title: 'Analisis Data dan Statistik',
      description: 'Bantuan dalam menganalisis data penelitian dengan metode statistik yang tepat dan presentasi visual.',
      highlight: false
    },
    {
      icon: BookMarked,
      title: 'Penerbitan dan Publikasi',
      description: 'Pendampingan penuh dari persiapan manuscript hingga publikasi di jurnal nasional dan internasional.',
      highlight: false
    },
    {
      icon: CheckCircle,
      title: 'Pelatihan Akademik',
      description: 'Workshop dan pelatihan untuk meningkatkan kemampuan penelitian dan penulisan akademik Anda.',
      highlight: false
    }
  ]

  return (
    <section id="services" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Layanan Unggulan Kami
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Solusi lengkap untuk setiap tahapan perjalanan akademik Anda, dari perencanaan hingga publikasi.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className={`p-8 rounded-xl border transition-all ${
                  service.highlight
                    ? 'bg-gradient-to-br from-primary to-orange-600 border-primary text-white shadow-xl scale-105'
                    : 'bg-white border-border hover:shadow-lg hover:border-primary'
                }`}
              >
                <div className={`p-4 rounded-lg w-fit mb-4 ${
                  service.highlight
                    ? 'bg-white shadow-md'
                    : 'bg-orange-100'
                }`}>
                  <IconComponent 
                    size={24} 
                    className={service.highlight ? 'text-primary' : 'text-primary'}
                  />
                </div>
                
                <h3 className={`text-xl font-bold mb-3 ${
                  service.highlight ? 'text-white' : 'text-foreground'
                }`}>
                  {service.title}
                </h3>
                
                <p className={`leading-relaxed ${
                  service.highlight ? 'text-white text-opacity-90' : 'text-muted-foreground'
                }`}>
                  {service.description}
                </p>

                <button className={`mt-6 font-semibold text-sm flex items-center gap-2 transition-colors ${
                  service.highlight
                    ? 'text-white hover:text-gray-100'
                    : 'text-primary hover:text-orange-700'
                }`}>
                  Pelajari Lebih Lanjut →
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

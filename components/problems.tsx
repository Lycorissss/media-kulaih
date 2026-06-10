import { AlertCircle, BookOpen, MessageSquare, Globe, TrendingUp } from 'lucide-react'

export default function ProblemsSection() {
  const challenges = [
    {
      icon: AlertCircle,
      title: 'Kesulitan Menentukan Topik Penelitian',
      description: 'Memilih topik yang relevan dan belum banyak diteliti adalah tantangan utama.'
    },
    {
      icon: BookOpen,
      title: 'Artikel Ditolak Jurnal',
      description: 'Banyak artikel yang ditolak karena tidak memenuhi standar jurnal internasional.'
    },
    {
      icon: MessageSquare,
      title: 'Revisi Reviewer yang Kompleks',
      description: 'Proses revisi reviewer seringkali membutuhkan bantuan profesional untuk diselesaikan.'
    },
    {
      icon: Globe,
      title: 'Kendala Bahasa Inggris Akademik',
      description: 'Penguasaan bahasa Inggris akademik yang baik sangat dibutuhkan untuk publikasi.'
    },
    {
      icon: TrendingUp,
      title: 'Target Publikasi untuk Kenaikan Jabatan',
      description: 'Persyaratan publikasi untuk promosi akademik memerlukan strategi matang.'
    }
  ]

  return (
    <section id="about" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tantangan yang Sering Dihadapi Akademisi
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Challenge Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {challenges.map((challenge, index) => {
            const IconComponent = challenge.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg flex-shrink-0">
                    <IconComponent size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {challenge.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Closing Statement */}
        <div className="bg-gradient-to-r from-orange-50 to-cyan-50 border border-primary border-opacity-20 rounded-xl p-8 text-center">
          <p className="text-lg text-foreground font-medium">
            <span className="text-primary font-bold">Media Kuliah</span> hadir untuk membantu mengatasi tantangan tersebut melalui pendampingan yang profesional dan terarah.
          </p>
        </div>
      </div>
    </section>
  )
}

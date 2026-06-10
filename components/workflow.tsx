import { ArrowRight } from 'lucide-react'

export default function WorkflowSection() {
  const steps = [
    {
      number: '01',
      title: 'Konsultasi Awal',
      description: 'Anda berbagi visi, tujuan, dan kebutuhan akademik. Kami mendengarkan dan memahami topik penelitian Anda.'
    },
    {
      number: '02',
      title: 'Analisis dan Perencanaan',
      description: 'Tim ahli kami menganalisis situasi dan membuat rencana strategi yang tepat untuk mencapai target Anda.'
    },
    {
      number: '03',
      title: 'Pelaksanaan Pendampingan',
      description: 'Proses pendampingan intensif dengan mentor berpengalaman untuk mengembangkan research dan penulisan Anda.'
    },
    {
      number: '04',
      title: 'Review dan Perbaikan',
      description: 'Kami melakukan review menyeluruh dan memberikan feedback untuk penyempurnaan konten dan kualitas.'
    },
    {
      number: '05',
      title: 'Persiapan Publikasi',
      description: 'Persiapan final manuscript, pemilihan jurnal yang tepat, dan strategi submission yang efektif.'
    },
    {
      number: '06',
      title: 'Publikasi Sukses',
      description: 'Artikel Anda dipublikasikan! Kami tetap mendukung dalam proses post-publication dan follow-up.'
    }
  ]

  return (
    <section id="workflow" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Alur Kerja Kami
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proses sistematis yang telah terbukti menghasilkan publikasi berkualitas dan klien yang puas.
          </p>
        </div>

        {/* Workflow Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Card */}
              <div className="bg-white rounded-xl p-8 border border-border h-full hover:shadow-lg transition-shadow">
                {/* Step Number */}
                <div className="text-5xl font-bold text-primary opacity-20 mb-4">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow Between Cards (Desktop Only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-4 top-1/2 transform -translate-y-1/2">
                  {index % 3 !== 2 && (
                    <ArrowRight size={24} className="text-primary" />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Siap untuk memulai perjalanan publikasi Anda bersama Media Kuliah?
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:bg-orange-700 transition-colors inline-flex items-center gap-2 text-base">
            Mulai Sekarang
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

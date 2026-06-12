'use client'

import { useState, useEffect } from 'react'
import { Send, X, MessageCircle } from 'lucide-react'

const TOPICS = [
  { id: 'penawaran', label: '💰 Penawaran Harga', template: 'Halo min, saya ingin mengetahui penawaran harga layanan Media Kuliah. Bisa tolong dijelaskan?' },
  { id: 'jurnal', label: '📄 Tanya Seputar Jurnal', template: 'Halo min, saya ingin bertanya seputar layanan publikasi jurnal. Bisa dibantu?' },
  { id: 'konsultasi', label: '🎓 Konsultasi Akademik', template: 'Halo min, saya ingin konsultasi mengenai kebutuhan akademik saya. Apakah bisa dibantu?' },
  { id: 'tanya', label: '💬 Tanya-tanya Dulu', template: 'Halo min, saya ingin tanya-tanya dulu mengenai layanan Media Kuliah.' },
]

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0])
  const [name, setName] = useState('')
  const [message, setMessage] = useState(TOPICS[0].template)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500)
    
    // Listen for custom event to open popup from other components
    const handleOpenWA = () => setOpen(true)
    window.addEventListener('open-wa-popup', handleOpenWA)
    
    return () => {
      clearTimeout(timer)
      window.removeEventListener('open-wa-popup', handleOpenWA)
    }
  }, [])

  const handleTopicChange = (topic: typeof TOPICS[0]) => {
    setSelectedTopic(topic)
    setMessage(topic.template)
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    const waNumber = '628585932629'
    const fullMessage = `Nama: ${name}\n\nTopik: ${selectedTopic.label}\n\n${message}`
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(fullMessage)}`, '_blank')
    setOpen(false)
    setName('')
    setMessage(selectedTopic.template)
  }

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Dialog */}
      <div
        className={`fixed bottom-28 right-6 z-50 w-[340px] sm:w-[400px] bg-[#1a1a1a] rounded-2xl shadow-2xl border border-white/10 transition-all duration-300 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-[#25D366] p-2 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Kirim Pesan Cepat</h3>
              <p className="text-gray-400 text-xs">Kami biasanya membalas dalam hitungan menit</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSend} className="p-5 space-y-4">
          {/* Topic Selector */}
          <div>
            <p className="text-gray-400 text-xs mb-3 font-medium uppercase tracking-wider">Saya ingin diskusi tentang:</p>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicChange(topic)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                    selectedTopic.id === topic.id
                      ? 'bg-white text-[#1a1a1a] border-white scale-105'
                      : 'bg-transparent text-gray-300 border-gray-600 hover:border-gray-400'
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10" />

          {/* Name */}
          <div>
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider block mb-1.5">Nama Anda</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama Anda"
              required
              className="w-full bg-transparent border-b border-gray-700 focus:border-primary outline-none text-white text-sm py-1.5 transition-colors placeholder:text-gray-600"
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider block mb-1.5">Pesan / Detail</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              required
              className="w-full bg-transparent border-b border-gray-700 focus:border-primary outline-none text-white text-sm py-1.5 transition-colors resize-none leading-relaxed placeholder:text-gray-600"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#25D366] hover:bg-[#1db954] text-white py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 uppercase tracking-wider shadow-lg shadow-[#25D366]/20 hover:scale-[1.02] active:scale-[0.98]"
          >
            KIRIM KE WHATSAPP
            <Send size={16} />
          </button>
        </form>
      </div>

      {/* Sticky Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#1db954] text-white px-5 py-3.5 rounded-full shadow-xl shadow-[#25D366]/30 font-semibold transition-all duration-500 hover:scale-105 active:scale-95 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        } ${open ? 'rotate-0' : ''}`}
      >
        {open ? (
          <X size={22} />
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        )}
        <span>{open ? 'Tutup' : 'Hubungi Kami'}</span>
      </button>
    </>
  )
}

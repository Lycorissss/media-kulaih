import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    // Pastikan mengganti dengan domain asli Anda ketika sudah live
    sitemap: 'https://mediakuliah.com/sitemap.xml',
  }
}

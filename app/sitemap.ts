import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://shreepad-avhad.vercel.app/',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}

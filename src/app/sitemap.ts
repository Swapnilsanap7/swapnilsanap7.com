import { MetadataRoute } from 'next'
import { PROJECTS_DATA } from '../lib/constants'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://swapnilsanap7.com'
  
  const lastModified = new Date()

  const staticPages = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]
  
  const projectPages = Object.keys(PROJECTS_DATA).map(slug => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  
  return [...staticPages, ...projectPages]
}

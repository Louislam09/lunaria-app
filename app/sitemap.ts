import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://lunaria-app.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          es: 'https://lunaria-app.vercel.app',
          en: 'https://lunaria-app.vercel.app',
        },
      },
    },
  ];
}

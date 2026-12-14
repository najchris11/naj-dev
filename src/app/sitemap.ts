import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.naj-dev.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/projects', '/resume', '/contact'].map((path) => ({
    url: `${BASE_URL}${path}`,
  }));
}

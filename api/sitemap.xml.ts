/**
 * Sitemap.xml API Endpoint
 * 
 * Returns a valid XML sitemap for search engine indexing
 * Content-Type: application/xml
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * Gets the base URL from the request
 */
function getBaseUrl(req: VercelRequest): string {
  const protocol = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'nobleservicesinc.com';
  return `${protocol}://${host}`;
}

/**
 * Formats date as YYYY-MM-DD
 */
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Generates XML sitemap
 */
function generateSitemap(baseUrl: string): string {
  const today = formatDate(new Date());
  
  const urls = [
    {
      loc: `${baseUrl}/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '1.0'
    },
    {
      loc: `${baseUrl}/about`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8'
    },
    {
      loc: `${baseUrl}/services`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9'
    },
    {
      loc: `${baseUrl}/contact`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.7'
    }
  ];

  const urlEntries = urls.map(url => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/**
 * Escapes XML special characters
 */
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set proper Content-Type header
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).send('Method not allowed');
  }

  try {
    const baseUrl = getBaseUrl(req);
    const sitemap = generateSitemap(baseUrl);
    
    return res.status(200).send(sitemap);
  } catch (error: any) {
    console.error('Sitemap generation error:', error);
    return res.status(500).send('Error generating sitemap');
  }
}


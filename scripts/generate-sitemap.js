import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function generateSitemap() {
  try {
    // Fetch all packages, destinations, and blogs
    const [packagesRes, destinationsRes, blogsRes] = await Promise.all([
      axios.get('https://openbacken-production.up.railway.app/api/packages'),
      axios.get('https://openbacken-production.up.railway.app/api/destinations'),
      axios.get('https://openbacken-production.up.railway.app/api/blogs')
    ]);

    const packages = packagesRes.data.data || [];
    const destinations = destinationsRes.data.data || [];
    const blogs = blogsRes.data.data || [];

    // Start XML content
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Static Routes Configuration
    const staticRoutes = [
      { url: '', priority: '1.0', changefreq: 'daily' },
      { url: 'about', priority: '0.8', changefreq: 'monthly' },
      { url: 'contact', priority: '0.8', changefreq: 'monthly' },
      { url: 'packages', priority: '0.9', changefreq: 'daily' },
      { url: 'destination', priority: '0.9', changefreq: 'weekly' },
      { url: 'treks', priority: '0.9', changefreq: 'weekly' },
      { url: 'char-dham', priority: '0.9', changefreq: 'weekly' },
      { url: 'spiritual-trips', priority: '0.8', changefreq: 'weekly' },
      { url: 'backpacking-trips', priority: '0.8', changefreq: 'weekly' },
      { url: 'blogs', priority: '0.7', changefreq: 'daily' },
      { url: 'trippy-girls-only-trips', priority: '0.8', changefreq: 'weekly' },
      { url: 'corporate-trippy-space', priority: '0.7', changefreq: 'monthly' },
      { url: 'travel-coupon', priority: '0.6', changefreq: 'weekly' },
      { url: 'work-with-us', priority: '0.6', changefreq: 'monthly' },
      { url: 'adventure', priority: '0.9', changefreq: 'weekly' },
      { url: 'adventure/activities', priority: '0.8', changefreq: 'weekly' },
      { url: 'weekend-trips', priority: '0.8', changefreq: 'weekly' },
      { url: 'family-holidays', priority: '0.8', changefreq: 'weekly' },
      { url: 'privacy-policy', priority: '0.3', changefreq: 'yearly' },
      { url: 'terms-and-conditions', priority: '0.3', changefreq: 'yearly' }
    ];

    // Add static routes
    staticRoutes.forEach(route => {
      xml += `
  <url>
    <loc>https://trippyindia.com/${route.url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
    });

    // Add dynamic package routes
    packages.forEach(pkg => {
      xml += `
  <url>
    <loc>https://trippyindia.com/packages/${pkg.slug}</loc>
    <lastmod>${new Date(pkg.updatedAt).toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`;
    });

    // Add dynamic destination routes
    destinations.forEach(dest => {
      xml += `
  <url>
    <loc>https://trippyindia.com/destination/${dest.slug}</loc>
    <lastmod>${new Date(dest.updatedAt).toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    // Add dynamic blog routes
    blogs.forEach(blog => {
      xml += `
  <url>
    <loc>https://trippyindia.com/blogs/${blog._id}</loc>
    <lastmod>${new Date(blog.updatedAt).toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });

    // Close XML
    xml += '\n</urlset>';

    // Write to file
    const filepath = path.join(__dirname, '../public/sitemap.xml');
    fs.writeFileSync(filepath, xml);
    console.log('Sitemap generated successfully!');

  } catch (error) {
    console.error('Error generating sitemap:', error);
  }
}

generateSitemap();
import axios from 'axios';

export const generatePackageUrls = async () => {
  try {
    const response = await axios.get('https://openbacken-production.up.railway.app/api/packages');
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      return response.data.data.map(pkg => ({
        loc: `https://trippyindia.com/packages/${pkg.slug}`,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: 0.8
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching packages for sitemap:', error);
    return [];
  }
};

export const generateBlogUrls = async () => {
  try {
    const response = await axios.get('https://openbacken-production.up.railway.app/api/blog');
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      return response.data.data.map(post => ({
        loc: `https://trippyindia.com/blog/${post.slug}`,
        lastmod: new Date(post.updatedAt || post.createdAt).toISOString().split('T')[0],
        changefreq: 'monthly',
        priority: 0.7
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching blog posts for sitemap:', error);
    return [];
  }
};

export const generateDestinationUrls = async () => {
  try {
    const response = await axios.get('https://openbacken-production.up.railway.app/api/destinations');
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      return response.data.data.map(dest => ({
        loc: `https://trippyindia.com/destinations/${dest.slug}`,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: 0.8
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching destinations for sitemap:', error);
    return [];
  }
}; 
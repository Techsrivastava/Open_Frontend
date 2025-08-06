"use client"
import { useState, useEffect } from "react"
import { Helmet } from "react-helmet-async"
import { Link } from "react-router-dom"
import { 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  ArrowRight, 
  Search,
  Filter,
  BookOpen,
  TrendingUp,
  Star
} from "lucide-react"

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("latest")

  // Mock blog data
  const blogPosts = [
    {
      id: 1,
      title: "Complete Guide to Valley of Flowers Trek",
      excerpt: "Everything you need to know about planning and completing the magical Valley of Flowers trek in Uttarakhand.",
      content: "The Valley of Flowers trek is one of the most beautiful and accessible treks in the Indian Himalayas...",
      author: "Rahul Sharma",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      publishDate: "2024-01-15",
      readTime: "8 min read",
      category: "Trekking",
      tags: ["Valley of Flowers", "Uttarakhand", "Beginner Trek"],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      featured: true,
      views: 15420,
      likes: 342
    },
    {
      id: 2,
      title: "Char Dham Yatra: A Spiritual Journey Through the Himalayas",
      excerpt: "Embark on the sacred Char Dham pilgrimage and discover the spiritual significance of these four holy shrines.",
      content: "The Char Dham Yatra is one of the most sacred pilgrimages in Hinduism, encompassing four holy shrines...",
      author: "Priya Patel",
      authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      publishDate: "2024-01-12",
      readTime: "12 min read",
      category: "Spiritual",
      tags: ["Char Dham", "Pilgrimage", "Spiritual"],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      featured: true,
      views: 12850,
      likes: 289
    },
    {
      id: 3,
      title: "Essential Packing List for Himalayan Treks",
      excerpt: "A comprehensive guide to packing the right gear and essentials for your Himalayan adventure.",
      content: "Packing for a Himalayan trek requires careful planning and the right gear...",
      author: "Amit Kumar",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      publishDate: "2024-01-10",
      readTime: "6 min read",
      category: "Tips",
      tags: ["Packing", "Gear", "Himalayas"],
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop",
      featured: false,
      views: 9870,
      likes: 156
    },
    {
      id: 4,
      title: "Best Time to Visit Kedarnath Temple",
      excerpt: "Plan your visit to Kedarnath Temple with our comprehensive guide on the best time to visit.",
      content: "Kedarnath Temple, one of the holiest shrines in Hinduism, is located at an altitude of 3,583 meters...",
      author: "Deepak Singh",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      publishDate: "2024-01-08",
      readTime: "5 min read",
      category: "Spiritual",
      tags: ["Kedarnath", "Temple", "Best Time"],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      featured: false,
      views: 7560,
      likes: 98
    },
    {
      id: 5,
      title: "Adventure Photography Tips for Trekkers",
      excerpt: "Capture stunning moments during your treks with these essential photography tips and techniques.",
      content: "Photography during treks requires a different approach than regular photography...",
      author: "Sneha Verma",
      authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      publishDate: "2024-01-05",
      readTime: "10 min read",
      category: "Photography",
      tags: ["Photography", "Adventure", "Tips"],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      featured: false,
      views: 6540,
      likes: 134
    },
    {
      id: 6,
      title: "Sustainable Tourism in the Himalayas",
      excerpt: "Learn about responsible travel practices and how to minimize your environmental impact while exploring the mountains.",
      content: "The Himalayas are one of the most fragile ecosystems in the world...",
      author: "Rahul Sharma",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      publishDate: "2024-01-03",
      readTime: "7 min read",
      category: "Sustainability",
      tags: ["Sustainability", "Eco-tourism", "Himalayas"],
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop",
      featured: false,
      views: 5430,
      likes: 87
    }
  ]

  const categories = [
    { id: "all", name: "All Posts", count: blogPosts.length },
    { id: "trekking", name: "Trekking", count: blogPosts.filter(post => post.category.toLowerCase() === "trekking").length },
    { id: "spiritual", name: "Spiritual", count: blogPosts.filter(post => post.category.toLowerCase() === "spiritual").length },
    { id: "tips", name: "Tips", count: blogPosts.filter(post => post.category.toLowerCase() === "tips").length },
    { id: "photography", name: "Photography", count: blogPosts.filter(post => post.category.toLowerCase() === "photography").length },
    { id: "sustainability", name: "Sustainability", count: blogPosts.filter(post => post.category.toLowerCase() === "sustainability").length }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === "all" || 
                           post.category.toLowerCase() === selectedCategory.toLowerCase()
    
    return matchesSearch && matchesCategory
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === "latest") {
      return new Date(b.publishDate) - new Date(a.publishDate)
    } else if (sortBy === "popular") {
      return b.views - a.views
    } else if (sortBy === "trending") {
      return b.likes - a.likes
    }
    return 0
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Helmet>
        <title>Blog - Open Door Expeditions | Travel Stories & Tips</title>
        <meta name="description" content="Discover amazing travel stories, trekking tips, and adventure guides from the Himalayas. Read about spiritual journeys, photography tips, and sustainable tourism." />
      </Helmet>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-6">
              <BookOpen className="w-5 h-5 text-white mr-2" />
              <span className="text-white font-medium">Travel Blog</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Adventure Stories & Tips
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Discover incredible travel stories, trekking guides, and expert tips from our adventures in the Himalayas
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles, tips, destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FF8744] focus:border-transparent text-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-[#0E2D33] text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E2D33] text-sm"
            >
              <option value="latest">Latest</option>
              <option value="popular">Most Popular</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Featured Posts */}
      {sortedPosts.filter(post => post.featured).length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Star className="w-6 h-6 text-[#FF8744]" />
            Featured Stories
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {sortedPosts.filter(post => post.featured).map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#FF8744] text-white text-xs font-bold rounded-full">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="bg-[#0E2D33]/10 text-[#0E2D33] px-2 py-1 rounded-full font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(post.publishDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.authorAvatar}
                        alt={post.author}
                        className="w-8 h-8 rounded-full"
                      />
                      <span className="text-sm font-medium text-gray-700">{post.author}</span>
                    </div>
                    <Link
                      to={`/blog/${post.id}`}
                      className="flex items-center gap-2 text-[#0E2D33] font-medium hover:text-[#FF8744] transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* All Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-[#0E2D33]" />
          Latest Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-[#0E2D33]/90 text-white text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(post.publishDate)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.authorAvatar}
                      alt={post.author}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-xs font-medium text-gray-700">{post.author}</span>
                  </div>
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-[#0E2D33] text-sm font-medium hover:text-[#FF8744] transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {sortedPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-[#0E2D33] to-[#0E2D33]/90 py-16 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Adventure Stories
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Get the latest trekking tips, travel stories, and adventure guides delivered to your inbox
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8744] text-gray-900"
              />
              <button className="px-6 py-3 bg-[#FF8744] text-white font-medium rounded-lg hover:bg-[#FF8744]/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog 
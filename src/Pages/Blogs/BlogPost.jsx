"use client"

import { useState, useEffect } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { Copy, Facebook, Twitter, Linkedin, Calendar, User, Tag, ArrowLeft, Heart, Bookmark } from "lucide-react"

const BlogPost = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [likeCount, setLikeCount] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [similarBlogs, setSimilarBlogs] = useState([])

  useEffect(() => {
    fetchBlogPost()
  }, [id])

  const fetchBlogPost = async () => {
    try {
      setLoading(true)
      const response = await fetch(`https://openbacken-production.up.railway.app/api/v1/blogs/${id}`)
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch blog post')
      }

      setBlog(data.data)
      setLikeCount(data.data.likes || 0)
      // Fetch similar blogs after getting the main blog
      fetchSimilarBlogs(data.data.tags)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchSimilarBlogs = async (tags) => {
    try {
      const response = await fetch('https://openbacken-production.up.railway.app/api/v1/blogs')
      const data = await response.json()
      
      if (response.ok && data.data) {
        // Filter blogs with similar tags, excluding current blog
        const similar = data.data
          .filter(b => b._id !== id && b.tags?.some(tag => tags?.includes(tag)))
          .slice(0, 3)
        setSimilarBlogs(similar)
      }
    } catch (err) {
      console.error('Error fetching similar blogs:', err)
    }
  }

  const handleShare = (platform) => {
    if (!blog) return

    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(blog.title)

    let shareUrl = ""
    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`
        break
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`
        break
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        break
      default:
        return
    }

    window.open(shareUrl, "_blank", "noopener,noreferrer")
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    } catch (err) {
      alert("Failed to copy link")
    }
  }

  const handleLike = async () => {
    try {
      const response = await fetch(`https://openbacken-production.up.railway.app/api/v1/blogs/${id}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        setIsLiked(!isLiked)
        setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
      }
    } catch (err) {
      console.error('Error liking blog:', err)
    }
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    // Here you can add API call to save bookmark
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Error Loading Blog Post</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchBlogPost}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Blog Post Not Found</h2>
          <Link
            to="/blogs"
            className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#181C2A] min-h-screen flex flex-col">
    

      <main className="container mx-auto flex flex-col md:flex-row gap-8 py-8 flex-1">
        {/* Main Blog Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl shadow-lg p-0 md:p-8 overflow-hidden">
            {/* Hero Section */}
            <div className="relative h-64 md:h-96 w-full mb-8">
              <img
                src={blog.coverImage || "/placeholder.svg?height=400&width=800&text=Blog+Image"}
                alt={blog.title}
                className="absolute inset-0 w-full h-full object-cover object-center rounded-t-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2D33]/80 via-transparent to-transparent rounded-t-2xl" />
              <div className="absolute left-0 bottom-0 p-6">
                <Link to="/blogs" className="inline-flex items-center text-white/80 hover:text-white mb-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blogs
                </Link>
                <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow mb-4">
                  {blog.title}
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    <span>{blog.author || 'Anonymous'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex items-center gap-2">
                      <Tag className="w-5 h-5" />
                      <span>{blog.tags.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Social Share Bar */}
            <div className="flex items-center justify-between mb-8 px-4 md:px-0">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors font-semibold ${
                    isLiked ? "bg-[#0E2D33]/10 text-[#0E2D33]" : "bg-gray-50 text-gray-600 hover:bg-[#0E2D33]/10 hover:text-[#0E2D33]"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                  <span>{likeCount}</span>
                </button>
                <button
                  onClick={handleBookmark}
                  className={`p-2 rounded-full transition-colors ${
                    isBookmarked ? "bg-[#0E2D33]/10 text-[#0E2D33]" : "bg-gray-50 text-gray-600 hover:bg-[#0E2D33]/10 hover:text-[#0E2D33]"
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyLink}
                  className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-[#0E2D33] hover:text-white transition-colors"
                >
                  <Copy className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare("twitter")}
                  className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-[#0E2D33] hover:text-white transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare("facebook")}
                  className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-[#0E2D33] hover:text-white transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare("linkedin")}
                  className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-[#0E2D33] hover:text-white transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Blog Content */}
            <article className="prose prose-lg max-w-none bg-white p-0 md:p-8 rounded-b-2xl">
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </article>
          </div>

          {/* Similar Blogs */}
          {similarBlogs.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-[#0E2D33] mb-8">You Might Also Like</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {similarBlogs.map((similarBlog) => (
                  <div
                    key={similarBlog._id}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-[#0E2D33]"
                    onClick={() => navigate(`/blogs/${similarBlog._id}`)}
                  >
                    <img
                      src={similarBlog.coverImage || "/placeholder.svg?height=200&width=300&text=Blog+Image"}
                      alt={similarBlog.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-[#0E2D33]">
                        {similarBlog.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3">
                        {similarBlog.excerpt || similarBlog.content?.substring(0, 150)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="w-full md:w-80 flex-shrink-0 mt-12 md:mt-0">
          <div className="bg-[#181C2A] rounded-2xl p-6 text-white mb-8 border-l-4 border-[#0E2D33]">
            <h3 className="text-lg font-bold mb-4 border-b border-[#0E2D33] pb-2">Related Posts</h3>
            {similarBlogs.length === 0 && <div className="text-gray-300">No related posts found.</div>}
            <ul className="space-y-4">
              {similarBlogs.map((b) => (
                <li key={b._id} className="flex gap-3 cursor-pointer group" onClick={() => navigate(`/blogs/${b._id}`)}>
                  <img src={b.coverImage || "/placeholder.svg?height=60&width=80&text=Blog"} alt={b.title} className="w-16 h-12 object-cover rounded-lg border-2 border-[#0E2D33]" />
                  <div>
                    <div className="font-semibold group-hover:text-[#0E2D33] text-sm line-clamp-2">{b.title}</div>
                    <div className="text-xs text-gray-300 mt-1">{b.author || 'Anonymous'}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div> 
          {/* Add more widgets here if needed */}
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-[#0E2D33] text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm">
          &copy; {new Date().getFullYear()} Open Door Expeditions. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default BlogPost

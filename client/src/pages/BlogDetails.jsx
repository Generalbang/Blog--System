import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";
import Button from "../components/ui/Button";
import { CommentForm, CommentDisplay } from "../components/ui/Comment";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import BackButton from "../components/ui/BackButton";

function BlogDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [authorID, setAuthorID] = useState(null);

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setArticle({
          id: id,
          title: "The Future of Web Development: Trends to Watch in 2024",
          content: `
            <h2>Introduction</h2>
            <p>The web development landscape is constantly evolving, with new technologies, frameworks, and best practices emerging at a rapid pace. As we move through 2024, several key trends are shaping the future of how we build and interact with web applications.</p>

            <h2>1. The Rise of AI-Powered Development</h2>
            <p>Artificial Intelligence is no longer just a buzzword in web development. Tools like GitHub Copilot and ChatGPT are revolutionizing how developers write code, debug applications, and even design user interfaces. This trend is expected to accelerate, with AI becoming an integral part of the development workflow.</p>

            <h2>2. Web3 and Blockchain Integration</h2>
            <p>While cryptocurrency markets have been volatile, the underlying blockchain technology continues to find applications in web development. We're seeing increased adoption of decentralized applications (dApps), smart contracts, and blockchain-based authentication systems.</p>

            <h2>3. Enhanced Performance Optimization</h2>
            <p>With Core Web Vitals becoming a ranking factor for Google, performance optimization has never been more critical. Developers are focusing on:</p>
            <ul>
              <li>Image optimization and lazy loading</li>
              <li>Code splitting and bundle optimization</li>
              <li>Server-side rendering and static site generation</li>
              <li>Edge computing and CDN optimization</li>
            </ul>

            <h2>4. Progressive Web Apps (PWAs) Evolution</h2>
            <p>Progressive Web Apps continue to blur the line between web and native applications. With improved offline capabilities, push notifications, and app-like experiences, PWAs are becoming the preferred choice for many businesses looking to reach users across all platforms.</p>

            <h2>5. The Jamstack Revolution</h2>
            <p>Jamstack (JavaScript, APIs, and Markup) architecture is gaining significant traction. This approach offers better performance, security, and developer experience by decoupling the frontend from the backend and leveraging static site generation.</p>

            <h2>Conclusion</h2>
            <p>As we navigate through 2024, staying updated with these trends will be crucial for developers and businesses alike. The key to success lies in continuous learning and adaptation to these emerging technologies and methodologies.</p>
          `,
          author: {
            name: "Sarah Johnson",
            avatar: "/api/placeholder/64/64",
            bio: "Senior Full-Stack Developer with 8+ years of experience in modern web technologies.",
          },
          publishedAt: "2024-01-15T10:30:00Z",
          readTime: "8 min read",
          category: "Technology",
          tags: [
            "Web Development",
            "AI",
            "JavaScript",
            "React",
            "Future Trends",
          ],
          featuredImage: "/api/placeholder/800/400",
          likes: 127,
          views: 2543,
        });

        setComments([
          {
            id: 1,
            author: "Mike Chen",
            avatar: "/api/placeholder/32/32",
            content:
              "Great insights! I'm particularly excited about the AI-powered development tools. They've already improved my productivity significantly.",
            timestamp: "2024-01-16T14:22:00Z",
            likes: 12,
          },
          {
            id: 2,
            author: "Emma Rodriguez",
            avatar: "/api/placeholder/32/32",
            content:
              "The Jamstack section really resonates with me. We've migrated several projects to this architecture and the performance improvements are remarkable.",
            timestamp: "2024-01-16T16:45:00Z",
            likes: 8,
          },
          {
            id: 3,
            author: "David Kim",
            avatar: "/api/placeholder/32/32",
            content:
              "Do you think Web3 will have a significant impact on traditional web development practices, or will it remain niche?",
            timestamp: "2024-01-17T09:15:00Z",
            likes: 5,
          },
        ]);

        setLoading(false);
      }, 1000);
    };

    fetchArticle();
  }, [id]);

  const handleCommentAdded = (newComment) => {
    setComments([...comments, newComment]);
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50'>
        <Navbar />
        <div className='pt-24 pb-16'>
          <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex justify-center items-center min-h-[400px]'>
              <LoadingSpinner />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50'>
        <Navbar />
        <div className='pt-24 pb-16'>
          <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='text-center'>
              <h1 className='text-4xl font-bold text-gray-900 mb-4'>
                Article Not Found
              </h1>
              <p className='text-gray-600 mb-8'>
                The article you&apos;re looking for doesn&apos;t exist.
              </p>
              <Link
                to='/'
                className='px-6 py-3 bg-gradient-to-r from-slate-600 to-blue-700 text-white rounded-xl hover:from-slate-700 hover:to-blue-800 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5'
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50'>
      <Navbar />

      {/* Back Button */}
      <div className='pt-24 pb-8'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <BackButton />
        </div>
      </div>

      {/* Article Header */}
      <article className='pb-16'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='max-w-4xl mx-auto'>
            {/* Category Badge */}
            <div className='mb-6'>
              <span className='inline-block px-4 py-2 bg-gradient-to-r from-slate-500 to-blue-600 text-white text-sm font-semibold rounded-full shadow-medium'>
                {article.category}
              </span>
            </div>

            {/* Title */}
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight'>
              {article.title}
            </h1>

            {/* Article Meta */}
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 pb-8 border-b border-gray-200'>
              <div className='flex items-center space-x-4 mb-4 sm:mb-0'>
                <div className='w-12 h-12 bg-gradient-to-r from-slate-500 to-blue-600 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-6 h-6 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                    />
                  </svg>
                </div>
                <div>
                  <h3 className='font-semibold text-gray-900'>
                    {article.author.name}
                  </h3>
                  <p className='text-sm text-gray-600'>{article.author.bio}</p>
                </div>
              </div>

              <div className='flex items-center space-x-6 text-sm text-gray-600'>
                <div className='flex items-center space-x-1'>
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                  <span>{article.readTime}</span>
                </div>
                <div className='flex items-center space-x-1'>
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                    />
                  </svg>
                  <span>{article.views.toLocaleString()} views</span>
                </div>
                <div className='flex items-center space-x-1'>
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                    />
                  </svg>
                  <span>{article.likes}</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className='mb-8 rounded-3xl overflow-hidden shadow-large'>
              <img
                src={article.featuredImage}
                alt={article.title}
                className='w-full h-64 md:h-96 object-cover'
              />
            </div>

            {/* Article Content */}
            <div className='prose prose-lg max-w-none mb-12'>
              <div
                className='text-gray-700 leading-relaxed'
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>

            {/* Tags */}
            <div className='mb-8'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>Tags</h3>
              <div className='flex flex-wrap gap-2'>
                {article.tags.map((tag, index) => (
                  <span
                    key={index}
                    className='px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full hover:bg-slate-200 transition-colors duration-200 cursor-pointer'
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 mb-12'>
              <Button
                variant='primary'
                size='lg'
                className='flex items-center space-x-2'
              >
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                  />
                </svg>
                <span>Like Article</span>
              </Button>

              <Button
                variant='outline'
                size='lg'
                className='flex items-center space-x-2'
              >
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z'
                  />
                </svg>
                <span>Share Article</span>
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <section className='py-16'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='max-w-4xl mx-auto'>
            <div className='flex items-center gap-3 mb-8'>
              <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center'>
                <svg
                  className='w-6 h-6 text-white'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
                  />
                </svg>
              </div>
              <div>
                <h2 className='text-3xl font-bold gradient-text'>
                  Comments ({comments.length})
                </h2>
                <p className='text-gray-600 dark:text-gray-400'>
                  Join the conversation
                </p>
              </div>
            </div>

            {/* Add Comment Form */}
            <div className='mb-12'>
              <CommentForm articleID={id} onCommentAdded={handleCommentAdded} />
            </div>

            {/* Comments List */}
            <div className='space-y-6'>
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <CommentDisplay
                    key={comment.id || comment._id}
                    comment={comment}
                  />
                ))
              ) : (
                <div className='glass rounded-2xl p-8 text-center animate-fade-in-up'>
                  <div className='w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full mx-auto mb-4 flex items-center justify-center'>
                    <svg
                      className='w-8 h-8 text-white'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
                      />
                    </svg>
                  </div>
                  <h3 className='text-xl font-semibold text-gray-800 dark:text-white mb-2'>
                    No Comments Yet
                  </h3>
                  <p className='text-gray-600 dark:text-gray-400'>
                    Be the first to share your thoughts on this article!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className='py-16'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='max-w-4xl mx-auto'>
            <h2 className='text-3xl font-bold text-gray-900 mb-8'>
              Related Articles
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
              {/* Mock related articles */}
              <div className='bg-white rounded-3xl p-6 shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
                <div className='w-full h-48 bg-gradient-to-r from-slate-400 to-blue-500 rounded-2xl mb-4'></div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Understanding Modern CSS Grid Layout
                </h3>
                <p className='text-gray-600 mb-4'>
                  A comprehensive guide to mastering CSS Grid and creating
                  responsive layouts...
                </p>
                <Link
                  to='/blog/2'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </Link>
              </div>

              <div className='bg-white rounded-3xl p-6 shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
                <div className='w-full h-48 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-2xl mb-4'></div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  React Hooks: Best Practices and Patterns
                </h3>
                <p className='text-gray-600 mb-4'>
                  Learn how to use React Hooks effectively and avoid common
                  pitfalls...
                </p>
                <Link
                  to='/blog/3'
                  className='text-blue-600 hover:text-blue-800 font-semibold'
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogDetails;

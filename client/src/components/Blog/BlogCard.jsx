/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { FiCalendar, FiClock, FiUser } from "react-icons/fi";

function BlogCard({ blog }) {
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Calculate reading time (rough estimate)
  const calculateReadingTime = (content) => {
    if (!content) return 2;
    const wordsPerMinute = 200;
    const wordCount = content.split(" ").length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  return (
    <div className='group relative w-full max-w-sm animate-fade-in-up'>
      <Link to={`/article/${blog?._id}`} className='block'>
        <article className='bg-white rounded-2xl overflow-hidden shadow-medium hover:shadow-large transition-all duration-300 transform hover:-translate-y-1 border border-gray-100'>
          {/* Image Container */}
          <div className='relative overflow-hidden'>
            {blog?.thumbnail ? (
              <img
                src={`http://localhost:8000/image/article/${blog?.thumbnail}`}
                alt={blog?.title}
                className='w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105'
                loading='lazy'
              />
            ) : (
              <div className='w-full h-48 bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-105'>
                <div className='text-center'>
                  <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center'>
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
                        d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                      />
                    </svg>
                  </div>
                  <p className='text-gray-600 text-sm font-medium'>
                    Article Image
                  </p>
                </div>
              </div>
            )}

            {/* Gradient Overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

            {/* Category Badge */}
            {blog?.category && (
              <div className='absolute top-4 left-4'>
                <span className='px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-semibold rounded-full border border-primary-200'>
                  {blog.category}
                </span>
              </div>
            )}

            {/* Reading Time Badge */}
            <div className='absolute top-4 right-4'>
              <div className='flex items-center gap-1 px-2 py-1 bg-black/70 backdrop-blur-sm text-white text-xs rounded-full'>
                <FiClock size={12} />
                <span>
                  {calculateReadingTime(blog?.description || blog?.content)} min
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className='p-6'>
            {/* Meta Information */}
            <div className='flex items-center gap-4 text-sm text-gray-500 mb-3'>
              <div className='flex items-center gap-1'>
                <FiCalendar size={14} />
                <span>{formatDate(blog?.createdAt)}</span>
              </div>
              {blog?.author?.name && (
                <div className='flex items-center gap-1'>
                  <FiUser size={14} />
                  <span>{blog.author.name}</span>
                </div>
              )}
            </div>

            {/* Title */}
            <h3 className='text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200'>
              {blog?.title}
            </h3>

            {/* Excerpt */}
            {blog?.content && (
              <p className='text-gray-600 text-sm line-clamp-3 leading-relaxed'>
                {blog.content.substring(0, 120)}...
              </p>
            )}

            {/* Read More Link */}
            <div className='mt-4 flex items-center text-primary-600 font-medium text-sm group-hover:text-primary-700 transition-colors duration-200'>
              <span>Read more</span>
              <svg
                className='ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 5l7 7-7 7'
                />
              </svg>
            </div>
          </div>

          {/* Hover Effect Border */}
          <div className='absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300 pointer-events-none' />
        </article>
      </Link>
    </div>
  );
}

export default BlogCard;

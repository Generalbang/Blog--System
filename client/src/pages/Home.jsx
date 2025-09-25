import axios from "axios";
import { GlobalState } from "../context/Context";
import BlogCard from "../components/Blog/BlogCard";
import AddArticleButton from "../components/ui/AddArticleButton";
// import InfiniteScroll from "../components/ui/InfiniteScroll";

function Home() {
  const { blogs } = GlobalState();

  console.log(blogs);
  const fetchBlog = async () => {
    const response = await axios.get("http://127.0.0.1:8000/api/v1/blog");
    const data = response.data.data.docs;
    console.log(data);
  };
  fetchBlog();
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-white'>
      {/* Hero Section */}
      <section className='pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 relative overflow-hidden'>
        {/* Background Elements */}
        <div className='absolute inset-0 opacity-20'>
          <div className='absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-slate-400 to-blue-500 rounded-full blur-2xl animate-float'></div>
          <div
            className='absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full blur-xl animate-float'
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-indigo-500 to-slate-600 rounded-full blur-lg animate-float'
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className='container mx-auto text-center relative z-10'>
          <div className='max-w-5xl mx-auto animate-fade-in-up'>
            <div className='inline-block p-4 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl mb-8 shadow-large animate-bounce-in'>
              <svg
                className='w-16 h-16 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                />
              </svg>
            </div>

            <h1 className='text-6xl md:text-7xl font-bold mb-8 leading-tight'>
              <span className='bg-gradient-to-r from-slate-700 via-blue-800 to-cyan-700 bg-clip-text text-transparent'>
                Welcome to
              </span>
              <br />
              <span className='bg-gradient-to-r from-indigo-700 via-slate-800 to-blue-900 bg-clip-text text-transparent'>
                Your Blog
              </span>
            </h1>

            <p className='text-2xl text-gray-700 mb-12 leading-relaxed max-w-4xl mx-auto'>
              Discover amazing stories, insights, and ideas from our vibrant
              community of writers and creators. Join the conversation today!
            </p>

            <div className='flex flex-col sm:flex-row gap-6 justify-center items-center mb-12'>
              <button className='group px-10 py-5 bg-gradient-to-r from-slate-700 via-blue-800 to-cyan-700 text-white rounded-2xl hover:from-slate-800 hover:via-blue-900 hover:to-cyan-800 transition-all duration-300 font-bold text-lg shadow-large hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105'>
                <span className='flex items-center gap-3'>
                  Start Reading
                  <svg
                    className='w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 8l4 4m0 0l-4 4m4-4H3'
                    />
                  </svg>
                </span>
              </button>

              <button className='px-10 py-5 border-3 border-slate-300 text-slate-700 bg-white/80 backdrop-blur-sm rounded-2xl hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 font-bold text-lg shadow-medium hover:shadow-large transform hover:-translate-y-1'>
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className='flex flex-col sm:flex-row gap-8 justify-center items-center text-center'>
              <div className='flex items-center space-x-3'>
                <div className='w-12 h-12 bg-gradient-to-r from-slate-600 to-blue-700 rounded-xl flex items-center justify-center shadow-medium'>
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
                  <div className='text-2xl font-bold text-gray-900'>10K+</div>
                  <div className='text-sm text-gray-600'>Active Readers</div>
                </div>
              </div>

              <div className='flex items-center space-x-3'>
                <div className='w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-600 rounded-xl flex items-center justify-center shadow-medium'>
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
                      d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                    />
                  </svg>
                </div>
                <div>
                  <div className='text-2xl font-bold text-gray-900'>5K+</div>
                  <div className='text-sm text-gray-600'>
                    Articles Published
                  </div>
                </div>
              </div>

              <div className='flex items-center space-x-3'>
                <div className='w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-medium'>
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
                      d='M13 10V3L4 14h7v7l9-11h-7z'
                    />
                  </svg>
                </div>
                <div>
                  <div className='text-2xl font-bold text-gray-900'>99.9%</div>
                  <div className='text-sm text-gray-600'>Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className='pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-gray-100'>
        <div className='container mx-auto'>
          <div className='text-center mb-16 animate-fade-in-up'>
            <div className='inline-block p-3 bg-gradient-to-r from-slate-600 to-gray-700 rounded-2xl mb-6 shadow-large'>
              <svg
                className='w-10 h-10 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z'
                />
              </svg>
            </div>
            <h2 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-700 to-gray-800 bg-clip-text text-transparent mb-6'>
              Latest Articles
            </h2>
            <p className='text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed'>
              Stay updated with the most recent posts from our talented writers
              and discover fresh perspectives
            </p>
          </div>

          {/* Blog Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>
            {blogs?.map((post, index) => (
              <div
                key={post._id}
                className='animate-fade-in-up'
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <BlogCard blog={post} />
              </div>
            ))}
          </div>

          {/* Add Article Button */}
          <div className='text-center animate-fade-in-up'>
            <AddArticleButton />
          </div>

          {/* Load More Section */}
          {blogs && blogs.length > 0 && (
            <div className='text-center mt-16 animate-fade-in-up'>
              <button
                onClick={fetchBlog}
                className='group px-10 py-4 bg-gradient-to-r from-slate-600 to-blue-700 text-white rounded-2xl hover:from-slate-700 hover:to-blue-800 transition-all duration-300 font-bold shadow-large hover:shadow-xl transform hover:-translate-y-1 hover:scale-105'
              >
                <span className='flex items-center gap-3'>
                  Load More Articles
                  <svg
                    className='w-5 h-5 transform group-hover:translate-y-1 transition-transform duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 14l-7 7m0 0l-7-7m7 7V3'
                    />
                  </svg>
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className='py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 relative overflow-hidden'>
        {/* Background Pattern */}
        <div className='absolute inset-0 opacity-30'>
          <div className='absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-slate-400 to-blue-500 rounded-full blur-xl animate-float'></div>
          <div
            className='absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full blur-lg animate-float'
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className='absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-r from-indigo-500 to-slate-600 rounded-full blur-lg animate-float'
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
          <div className='text-center mb-16'>
            <div className='inline-block p-4 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl mb-6 shadow-large'>
              <svg
                className='w-12 h-12 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M13 10V3L4 14h7v7l9-11h-7z'
                />
              </svg>
            </div>
            <h2 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-700 via-blue-800 to-cyan-700 bg-clip-text text-transparent mb-6'>
              Why Choose Our Blog?
            </h2>
            <p className='text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed'>
              Experience the best in content creation and discovery with our
              vibrant community
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {/* Quality Content Card */}
            <div className='group relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-slate-400 to-blue-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300'></div>
              <div className='relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-large hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200'>
                <div className='w-20 h-20 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-large group-hover:scale-110 transition-transform duration-300'>
                  <svg
                    className='w-10 h-10 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                    />
                  </svg>
                </div>
                <h3 className='text-2xl font-bold text-gray-900 mb-4 text-center'>
                  Quality Content
                </h3>
                <p className='text-gray-700 text-center leading-relaxed'>
                  Curated articles from expert writers and industry
                  professionals with unmatched quality standards
                </p>
                <div className='mt-6 flex justify-center'>
                  <div className='flex space-x-2'>
                    <div className='w-2 h-2 bg-slate-400 rounded-full animate-pulse'></div>
                    <div
                      className='w-2 h-2 bg-blue-500 rounded-full animate-pulse'
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className='w-2 h-2 bg-cyan-500 rounded-full animate-pulse'
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Community Driven Card */}
            <div className='group relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300'></div>
              <div className='relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-large hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-cyan-200'>
                <div className='w-20 h-20 bg-gradient-to-r from-cyan-600 to-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-large group-hover:scale-110 transition-transform duration-300'>
                  <svg
                    className='w-10 h-10 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                    />
                  </svg>
                </div>
                <h3 className='text-2xl font-bold text-gray-900 mb-4 text-center'>
                  Community Driven
                </h3>
                <p className='text-gray-700 text-center leading-relaxed'>
                  Join a vibrant community of readers and writers sharing
                  knowledge and inspiring each other
                </p>
                <div className='mt-6 flex justify-center'>
                  <div className='flex space-x-1'>
                    <div className='w-3 h-3 bg-cyan-400 rounded-full animate-bounce'></div>
                    <div
                      className='w-3 h-3 bg-teal-500 rounded-full animate-bounce'
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className='w-3 h-3 bg-blue-500 rounded-full animate-bounce'
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lightning Fast Card */}
            <div className='group relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-indigo-400 to-slate-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300'></div>
              <div className='relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-large hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-indigo-200'>
                <div className='w-20 h-20 bg-gradient-to-r from-indigo-600 to-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-large group-hover:scale-110 transition-transform duration-300'>
                  <svg
                    className='w-10 h-10 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M13 10V3L4 14h7v7l9-11h-7z'
                    />
                  </svg>
                </div>
                <h3 className='text-2xl font-bold text-gray-900 mb-4 text-center'>
                  Lightning Fast
                </h3>
                <p className='text-gray-700 text-center leading-relaxed'>
                  Optimized performance for the best reading experience with
                  blazing-fast load times
                </p>
                <div className='mt-6 flex justify-center'>
                  <div className='flex space-x-2'>
                    <div className='w-2 h-2 bg-indigo-400 rounded-full animate-ping'></div>
                    <div
                      className='w-2 h-2 bg-slate-500 rounded-full animate-ping'
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className='w-2 h-2 bg-blue-600 rounded-full animate-ping'
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Features Row */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-12'>
            <div className='group relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-slate-400 to-blue-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300'></div>
              <div className='relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-large hover:shadow-xl transition-all duration-300 border border-slate-200'>
                <div className='flex items-center space-x-4'>
                  <div className='w-16 h-16 bg-gradient-to-r from-slate-600 to-blue-700 rounded-xl flex items-center justify-center shadow-large'>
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
                        d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className='text-xl font-bold text-gray-900 mb-2'>
                      Ad-Free Experience
                    </h4>
                    <p className='text-gray-700'>
                      Enjoy uninterrupted reading without any distractions or
                      advertisements
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='group relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300'></div>
              <div className='relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-large hover:shadow-xl transition-all duration-300 border border-cyan-200'>
                <div className='flex items-center space-x-4'>
                  <div className='w-16 h-16 bg-gradient-to-r from-cyan-600 to-teal-700 rounded-xl flex items-center justify-center shadow-large'>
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
                        d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className='text-xl font-bold text-gray-900 mb-2'>
                      Creative Freedom
                    </h4>
                    <p className='text-gray-700'>
                      Express yourself freely with our supportive and creative
                      community
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

/* 
import { useEffect, useRef, useState } from "react";
import { GlobalState } from "../Context";
import BlogCard from "./BlogCard";

function BlogList() {
  const { blogs } = GlobalState(); // assume this gives you all blogs
  const [visibleBlogs, setVisibleBlogs] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const observerRef = useRef();

  const blogsPerPage = 6;

  // Load blogs for current page
  useEffect(() => {
    const start = (page - 1) * blogsPerPage;
    const end = page * blogsPerPage;
    const nextChunk = blogs.slice(start, end);

    setVisibleBlogs((prev) => [...prev, ...nextChunk]);
    if (end >= blogs.length) {
      setHasMore(false);
    }
  }, [page, blogs]);

  // Intersection Observer to trigger loading more blogs
  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      {
        threshold: 1.0,
      }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [hasMore]);

  return (
    <div className="flex justify-center flex-wrap gap-6 px-8">
      {visibleBlogs.map((post) => (
        <BlogCard key={post._id} blog={post} />
      ))}
      {hasMore && (
        <div
          ref={observerRef}
          className="w-full text-center text-sm text-gray-400 py-4"
        >
          Loading more...
        </div>
      )}
    </div>
  );
}

export default BlogList;

*/

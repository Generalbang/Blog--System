import { useState } from "react";
import { GlobalState } from "../context/Context";
import BlogCard from "../components/Blog/BlogCard";

function Categories() {
  const { blogs } = GlobalState();
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Extract unique categories from blogs
  const categories = [
    "all",
    ...new Set(blogs?.map((blog) => blog.category).filter(Boolean)),
  ];

  // Filter blogs based on selected category
  const filteredBlogs =
    selectedCategory === "all"
      ? blogs
      : blogs?.filter((blog) => blog.category === selectedCategory);

  const categoryColors = {
    all: "bg-slate-100 text-slate-700 border-slate-200",
    technology:
      "bg-pastel-blue-100 text-pastel-blue-800 border-pastel-blue-200",
    lifestyle:
      "bg-pastel-green-100 text-pastel-green-800 border-pastel-green-200",
    travel:
      "bg-pastel-purple-100 text-pastel-purple-800 border-pastel-purple-200",
    food: "bg-pastel-orange-100 text-pastel-orange-800 border-pastel-orange-200",
    health: "bg-pastel-pink-100 text-pastel-pink-800 border-pastel-pink-200",
    business:
      "bg-pastel-yellow-100 text-pastel-yellow-800 border-pastel-yellow-200",
    education: "bg-indigo-100 text-indigo-800 border-indigo-200",
    entertainment: "bg-purple-100 text-purple-800 border-purple-200",
    sports: "bg-green-100 text-green-800 border-green-200",
    fashion: "bg-pink-100 text-pink-800 border-pink-200",
    default: "bg-gray-100 text-gray-800 border-gray-200",
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50'>
      {/* Header Section */}
      <section className='pt-24 pb-16 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto text-center'>
          <div className='max-w-4xl mx-auto animate-fade-in-up'>
            <div className='inline-block p-4 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl mb-8 shadow-large'>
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
                  d='M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'
                />
              </svg>
            </div>

            <h1 className='text-5xl md:text-6xl font-bold mb-6'>
              <span className='bg-gradient-to-r from-slate-700 via-blue-800 to-cyan-700 bg-clip-text text-transparent'>
                Explore Categories
              </span>
            </h1>

            <p className='text-xl text-gray-700 mb-12 leading-relaxed max-w-3xl mx-auto'>
              Discover articles across different topics and find content that
              interests you most
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className='pb-12 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto'>
          <div className='flex flex-wrap justify-center gap-3 mb-12'>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 transform hover:scale-105
                  ${
                    selectedCategory === category
                      ? `${categoryColors[category]} shadow-medium ring-2 ring-offset-2 ring-current`
                      : `${categoryColors[category]} hover:shadow-medium opacity-75 hover:opacity-100`
                  }
                `}
              >
                {category === "all"
                  ? "All Categories"
                  : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className='text-center mb-8'>
            <p className='text-gray-600'>
              {filteredBlogs?.length || 0}{" "}
              {filteredBlogs?.length === 1 ? "article" : "articles"} found
              {selectedCategory !== "all" && (
                <span className='font-medium text-blue-700'>
                  {" "}
                  in {selectedCategory}
                </span>
              )}
            </p>
          </div>

          {/* Blog Grid */}
          {filteredBlogs && filteredBlogs.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {filteredBlogs.map((post, index) => (
                <div
                  key={post._id}
                  className='animate-fade-in-up'
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <BlogCard blog={post} />
                </div>
              ))}
            </div>
          ) : (
            <div className='text-center py-16'>
              <div className='w-24 h-24 bg-gradient-to-r from-slate-200 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-6'>
                <svg
                  className='w-12 h-12 text-slate-500'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.5-.881-6.123-2.34M12 17v4m0 0v-4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                  />
                </svg>
              </div>
              <h3 className='text-2xl font-bold text-gray-900 mb-2'>
                No articles found
              </h3>
              <p className='text-gray-600 mb-6'>
                {selectedCategory === "all"
                  ? "There are no articles available at the moment."
                  : `No articles found in the "${selectedCategory}" category.`}
              </p>
              {selectedCategory !== "all" && (
                <button
                  onClick={() => setSelectedCategory("all")}
                  className='px-6 py-3 bg-gradient-to-r from-slate-600 to-blue-700 text-white rounded-xl hover:from-slate-700 hover:to-blue-800 transition-all duration-300 font-medium shadow-medium hover:shadow-large transform hover:-translate-y-0.5'
                >
                  View All Articles
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Popular Categories Section */}
      <section className='py-16 bg-white/50 backdrop-blur-sm'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
              Popular Categories
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              Explore our most popular content categories
            </p>
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6'>
            {[
              { name: "Technology", color: "blue", count: 45 },
              { name: "Lifestyle", color: "green", count: 32 },
              { name: "Travel", color: "purple", count: 28 },
              { name: "Food", color: "orange", count: 24 },
              { name: "Health", color: "pink", count: 19 },
              { name: "Business", color: "yellow", count: 15 },
            ].map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name.toLowerCase())}
                className='group relative p-6 bg-white rounded-2xl shadow-medium hover:shadow-large transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-gray-200'
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r from-pastel-${category.color}-400 to-pastel-${category.color}-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}
                >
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
                      d='M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'
                    />
                  </svg>
                </div>
                <h3 className='font-semibold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors duration-300'>
                  {category.name}
                </h3>
                <p className='text-sm text-gray-500'>
                  {category.count} articles
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Categories;

import { Link } from "react-router-dom";

function About() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50'>
      {/* Hero Section */}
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
                  d='M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                />
              </svg>
            </div>

            <h1 className='text-5xl md:text-6xl font-bold mb-6'>
              <span className='bg-gradient-to-r from-slate-700 via-blue-800 to-cyan-700 bg-clip-text text-transparent'>
                About Our Blog
              </span>
            </h1>

            <p className='text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto'>
              We&apos;re passionate about sharing knowledge, inspiring
              creativity, and building a community of writers and readers who
              believe in the power of words.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className='py-16 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            <div className='animate-fade-in-up'>
              <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
                Our Mission
              </h2>
              <p className='text-lg text-gray-700 mb-6 leading-relaxed'>
                We believe that great stories have the power to inspire,
                educate, and connect people across the globe. Our mission is to
                create a platform where writers can share their unique
                perspectives and readers can discover content that matters to
                them.
              </p>
              <p className='text-lg text-gray-700 mb-8 leading-relaxed'>
                Whether you&apos;re here to learn something new, find
                inspiration, or simply enjoy a good read, we&apos;re committed
                to delivering high-quality content that enriches your life.
              </p>

              <div className='flex flex-col sm:flex-row gap-4'>
                <Link
                  to='/categories'
                  className='px-8 py-4 bg-gradient-to-r from-slate-600 to-blue-700 text-white rounded-xl hover:from-slate-700 hover:to-blue-800 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5 text-center'
                >
                  Explore Categories
                </Link>
                <Link
                  to='/'
                  className='px-8 py-4 border-2 border-slate-300 text-slate-700 bg-white rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5 text-center'
                >
                  Read Latest Articles
                </Link>
              </div>
            </div>

            <div
              className='animate-fade-in-up'
              style={{ animationDelay: "0.2s" }}
            >
              <div className='relative'>
                <div className='absolute inset-0 bg-gradient-to-r from-slate-400 to-blue-500 rounded-3xl blur-lg opacity-20'></div>
                <div className='relative bg-white rounded-3xl p-8 shadow-large border border-slate-200'>
                  <div className='grid grid-cols-2 gap-6'>
                    <div className='text-center'>
                      <div className='w-16 h-16 bg-gradient-to-r from-slate-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium'>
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
                            d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'
                          />
                        </svg>
                      </div>
                      <h3 className='font-bold text-gray-900 mb-2'>
                        Community
                      </h3>
                      <p className='text-sm text-gray-600'>
                        Growing writers and readers
                      </p>
                    </div>

                    <div className='text-center'>
                      <div className='w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium'>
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
                            d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                          />
                        </svg>
                      </div>
                      <h3 className='font-bold text-gray-900 mb-2'>Quality</h3>
                      <p className='text-sm text-gray-600'>
                        Curated content standards
                      </p>
                    </div>

                    <div className='text-center'>
                      <div className='w-16 h-16 bg-gradient-to-r from-indigo-500 to-slate-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium'>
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
                            d='M13 10V3L4 14h7v7l9-11h-7z'
                          />
                        </svg>
                      </div>
                      <h3 className='font-bold text-gray-900 mb-2'>
                        Innovation
                      </h3>
                      <p className='text-sm text-gray-600'>
                        Modern reading experience
                      </p>
                    </div>

                    <div className='text-center'>
                      <div className='w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium'>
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
                      <h3 className='font-bold text-gray-900 mb-2'>Passion</h3>
                      <p className='text-sm text-gray-600'>
                        Love for great content
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className='py-16 bg-white/50 backdrop-blur-sm'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
              Our Values
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              The principles that guide everything we do
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='text-center p-8 bg-white rounded-3xl shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
              <div className='w-20 h-20 bg-gradient-to-r from-slate-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-medium'>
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
                    d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-4'>
                Authenticity
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                We believe in genuine voices and original perspectives. Every
                story shared on our platform is authentic and comes from real
                experiences.
              </p>
            </div>

            <div className='text-center p-8 bg-white rounded-3xl shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
              <div className='w-20 h-20 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-medium'>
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
              <h3 className='text-xl font-bold text-gray-900 mb-4'>
                Community
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                We&apos;re building more than just a blog - we&apos;re creating a
                community where writers and readers can connect, learn, and grow
                together.
              </p>
            </div>

            <div className='text-center p-8 bg-white rounded-3xl shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
              <div className='w-20 h-20 bg-gradient-to-r from-indigo-500 to-slate-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-medium'>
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
              <h3 className='text-xl font-bold text-gray-900 mb-4'>
                Excellence
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                We strive for excellence in everything we do, from the quality
                of our content to the user experience we provide to our
                community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className='py-16 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
              Meet Our Team
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              The passionate individuals behind our platform
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto'>
            <div className='text-center p-8 bg-white rounded-3xl shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
              <div className='w-24 h-24 bg-gradient-to-r from-slate-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-medium'>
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
                    d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-2'>
                Content Curator
              </h3>
              <p className='text-gray-600 mb-4'>
                Ensures every article meets our quality standards
              </p>
              <div className='flex justify-center space-x-4'>
                <div className='w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-slate-600'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z' />
                  </svg>
                </div>
                <div className='w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-slate-600'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.001z' />
                  </svg>
                </div>
              </div>
            </div>

            <div className='text-center p-8 bg-white rounded-3xl shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
              <div className='w-24 h-24 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-medium'>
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
                    d='M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-2'>
                Tech Lead
              </h3>
              <p className='text-gray-600 mb-4'>
                Builds and maintains our platform infrastructure
              </p>
              <div className='flex justify-center space-x-4'>
                <div className='w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-slate-600'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.001z' />
                  </svg>
                </div>
                <div className='w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-slate-600'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z' />
                  </svg>
                </div>
              </div>
            </div>

            <div className='text-center p-8 bg-white rounded-3xl shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200'>
              <div className='w-24 h-24 bg-gradient-to-r from-indigo-500 to-slate-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-medium'>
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
                    d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-2'>
                Community Manager
              </h3>
              <p className='text-gray-600 mb-4'>
                Fosters engagement and supports our writers
              </p>
              <div className='flex justify-center space-x-4'>
                <div className='w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-slate-600'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z' />
                  </svg>
                </div>
                <div className='w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-slate-600'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.001z' />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-600 to-blue-700'>
        <div className='container mx-auto text-center'>
          <div className='max-w-3xl mx-auto'>
            <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
              Ready to Join Our Community?
            </h2>
            <p className='text-xl text-blue-100 mb-8 leading-relaxed'>
              Start sharing your stories and connecting with readers who care
              about what you have to say.
            </p>

            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                to='/categories'
                className='px-8 py-4 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-300 font-semibold shadow-large hover:shadow-xl transform hover:-translate-y-0.5'
              >
                Explore Content
              </Link>
              <Link
                to='/'
                className='px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-slate-700 transition-all duration-300 font-semibold shadow-large hover:shadow-xl transform hover:-translate-y-0.5'
              >
                Read Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

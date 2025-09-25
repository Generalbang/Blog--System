import { Link } from "react-router-dom";

function Collaborate() {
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
                  d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                />
              </svg>
            </div>

            <h1 className='text-5xl md:text-6xl font-bold mb-6'>
              <span className='bg-gradient-to-r from-slate-700 via-blue-800 to-cyan-700 bg-clip-text text-transparent'>
                Let&apos;s Collaborate
              </span>
            </h1>

            <p className='text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto'>
              Join our community of writers, developers, and creators. Share
              your knowledge, contribute to our platform, and help us build
              something amazing together.
            </p>
          </div>
        </div>
      </section>

      {/* Collaboration Opportunities */}
      <section className='py-16 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
              Ways to Collaborate
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              There are many ways to get involved and make an impact
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div className='bg-white rounded-3xl p-8 shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200 text-center'>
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
                    d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-4'>
                Write Articles
              </h3>
              <p className='text-gray-600 mb-6 leading-relaxed'>
                Share your expertise and insights with our growing community.
                Write about topics you&apos;re passionate about and reach
                thousands of readers.
              </p>
              <Link
                to='/categories'
                className='px-6 py-3 bg-gradient-to-r from-slate-600 to-blue-700 text-white rounded-xl hover:from-slate-700 hover:to-blue-800 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5'
              >
                Start Writing
              </Link>
            </div>

            <div className='bg-white rounded-3xl p-8 shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200 text-center'>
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
                    d='M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-4'>
                Contribute Code
              </h3>
              <p className='text-gray-600 mb-6 leading-relaxed'>
                Help us improve our platform by contributing to our open-source
                codebase. Whether you&apos;re a frontend, backend, or full-stack
                developer, we welcome your contributions.
              </p>
              <a
                href='https://github.com'
                target='_blank'
                rel='noopener noreferrer'
                className='px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white rounded-xl hover:from-cyan-600 hover:to-teal-700 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5'
              >
                View on GitHub
              </a>
            </div>

            <div className='bg-white rounded-3xl p-8 shadow-medium hover:shadow-large transition-all duration-300 border border-slate-200 text-center'>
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
                    d='M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z'
                  />
                </svg>
              </div>
              <h3 className='text-xl font-bold text-gray-900 mb-4'>
                Join Discussions
              </h3>
              <p className='text-gray-600 mb-6 leading-relaxed'>
                Participate in community discussions, provide feedback, and help
                shape the future of our platform through active engagement.
              </p>
              <Link
                to='/categories'
                className='px-6 py-3 bg-gradient-to-r from-indigo-500 to-slate-600 text-white rounded-xl hover:from-indigo-600 hover:to-slate-700 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5'
              >
                Join Community
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className='py-16 bg-white/50 backdrop-blur-sm'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
              Why Collaborate With Us?
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              Discover the benefits of being part of our collaborative community
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
            <div>
              <div className='space-y-8'>
                <div className='flex items-start space-x-4'>
                  <div className='w-12 h-12 bg-gradient-to-r from-slate-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-medium'>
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
                    <h3 className='text-xl font-bold text-gray-900 mb-2'>
                      Expand Your Reach
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                      Share your content with thousands of engaged readers and
                      grow your audience alongside our established community.
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-4'>
                  <div className='w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-medium'>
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
                        d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-xl font-bold text-gray-900 mb-2'>
                      Learn & Grow
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                      Connect with other writers and developers, learn new
                      skills, and stay updated with the latest industry trends.
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-4'>
                  <div className='w-12 h-12 bg-gradient-to-r from-indigo-500 to-slate-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-medium'>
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
                        d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-xl font-bold text-gray-900 mb-2'>
                      Make an Impact
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                      Your contributions help shape our platform and improve the
                      experience for our entire community.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-slate-400 to-blue-500 rounded-3xl blur-lg opacity-20'></div>
              <div className='relative bg-white rounded-3xl p-8 shadow-large border border-slate-200'>
                <div className='text-center'>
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
                        d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                      />
                    </svg>
                  </div>
                  <h3 className='text-2xl font-bold text-gray-900 mb-4'>
                    Ready to Get Started?
                  </h3>
                  <p className='text-gray-600 mb-6'>
                    Join our community today and start making a difference.
                  </p>
                  <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                    <Link
                      to='/categories'
                      className='px-8 py-4 bg-gradient-to-r from-slate-600 to-blue-700 text-white rounded-xl hover:from-slate-700 hover:to-blue-800 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5 text-center'
                    >
                      Start Writing
                    </Link>
                    <Link
                      to='/about'
                      className='px-8 py-4 border-2 border-slate-300 text-slate-700 bg-white rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 font-semibold shadow-medium hover:shadow-large transform hover:-translate-y-0.5 text-center'
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className='py-16 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
              Community Guidelines
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              We&apos;re committed to maintaining a respectful and inclusive
              environment
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
            <div className='bg-white rounded-3xl p-8 shadow-medium border border-slate-200'>
              <h3 className='text-xl font-bold text-gray-900 mb-4 flex items-center'>
                <svg
                  className='w-6 h-6 text-green-600 mr-3'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M5 13l4 4L19 7'
                  />
                </svg>
                Be Respectful
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                Treat all community members with respect and kindness. We
                welcome diverse opinions and constructive feedback.
              </p>
            </div>

            <div className='bg-white rounded-3xl p-8 shadow-medium border border-slate-200'>
              <h3 className='text-xl font-bold text-gray-900 mb-4 flex items-center'>
                <svg
                  className='w-6 h-6 text-blue-600 mr-3'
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
                Share Quality Content
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                Focus on creating and sharing high-quality, original content
                that provides value to our community.
              </p>
            </div>

            <div className='bg-white rounded-3xl p-8 shadow-medium border border-slate-200'>
              <h3 className='text-xl font-bold text-gray-900 mb-4 flex items-center'>
                <svg
                  className='w-6 h-6 text-purple-600 mr-3'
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
                Stay On Topic
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                Keep discussions relevant and focused. Use appropriate channels
                for different types of conversations.
              </p>
            </div>

            <div className='bg-white rounded-3xl p-8 shadow-medium border border-slate-200'>
              <h3 className='text-xl font-bold text-gray-900 mb-4 flex items-center'>
                <svg
                  className='w-6 h-6 text-indigo-600 mr-3'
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
                Give Credit
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                Always give proper attribution when referencing others&apos;
                work and respect intellectual property rights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className='py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-600 to-blue-700'>
        <div className='container mx-auto text-center'>
          <div className='max-w-3xl mx-auto'>
            <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
              Have Questions?
            </h2>
            <p className='text-xl text-blue-100 mb-8 leading-relaxed'>
              We&apos;re here to help! Reach out to us if you have any questions
              about collaborating or need assistance getting started.
            </p>

            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                to='/about'
                className='px-8 py-4 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-300 font-semibold shadow-large hover:shadow-xl transform hover:-translate-y-0.5'
              >
                Learn More About Us
              </Link>
              <Link
                to='/categories'
                className='px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-slate-700 transition-all duration-300 font-semibold shadow-large hover:shadow-xl transform hover:-translate-y-0.5'
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Collaborate;

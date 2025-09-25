function ComingSoon() {
  return (
    <div className='flex flex-col items-center justify-center min-h-[60vh] space-y-8'>
      {/* Main Coming Soon Card */}
      <div className='glass rounded-2xl p-12 text-center max-w-2xl animate-fade-in-up'>
        {/* Icon */}
        <div className='w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-8 flex items-center justify-center animate-float'>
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
              d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className='text-5xl font-bold gradient-text mb-4'>Coming Soon</h1>

        {/* Subtitle */}
        <p className='text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed'>
          We&apos;re working hard to bring you something amazing.
          <br />
          This feature will be available very soon!
        </p>

        {/* Progress Indicator */}
        <div className='mb-8'>
          <div className='w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4'>
            <div
              className='bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full animate-pulse'
              style={{ width: "75%" }}
            ></div>
          </div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            75% Complete
          </p>
        </div>

        {/* Feature Preview */}
        <div className='grid md:grid-cols-3 gap-6 mb-8'>
          <div className='p-4 bg-white/30 dark:bg-gray-800/30 rounded-xl backdrop-blur-sm'>
            <div className='w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg mx-auto mb-3 flex items-center justify-center'>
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
            <h3 className='font-semibold text-gray-800 dark:text-white mb-2'>
              Advanced Analytics
            </h3>
            <p className='text-sm text-gray-600 dark:text-gray-400'>
              Detailed insights and reporting
            </p>
          </div>

          <div className='p-4 bg-white/30 dark:bg-gray-800/30 rounded-xl backdrop-blur-sm'>
            <div className='w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg mx-auto mb-3 flex items-center justify-center'>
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
            <h3 className='font-semibold text-gray-800 dark:text-white mb-2'>
              Real-time Updates
            </h3>
            <p className='text-sm text-gray-600 dark:text-gray-400'>
              Live data synchronization
            </p>
          </div>

          <div className='p-4 bg-white/30 dark:bg-gray-800/30 rounded-xl backdrop-blur-sm'>
            <div className='w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg mx-auto mb-3 flex items-center justify-center'>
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
                  d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                />
              </svg>
            </div>
            <h3 className='font-semibold text-gray-800 dark:text-white mb-2'>
              Enhanced Features
            </h3>
            <p className='text-sm text-gray-600 dark:text-gray-400'>
              More tools and capabilities
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
          <button className='px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300'>
            Notify Me When Ready
          </button>
          <button className='px-8 py-3 bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-all duration-300'>
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* Additional Info */}
      <div className='text-center max-w-md'>
        <p className='text-sm text-gray-500 dark:text-gray-400 mb-4'>
          Want to be the first to know when this feature launches?
        </p>
        <div className='flex gap-4 justify-center'>
          <div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center animate-bounce'>
            <span className='text-white text-xs font-bold'>1</span>
          </div>
          <div className='w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center animate-bounce delay-100'>
            <span className='text-white text-xs font-bold'>2</span>
          </div>
          <div className='w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center animate-bounce delay-200'>
            <span className='text-white text-xs font-bold'>3</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComingSoon;

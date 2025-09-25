import DashLinkComp from "./DashLinkComp";
import { dashLinks } from "./dashLinks";

function Sidebar() {
  return (
    <div className='glass rounded-2xl p-6 h-fit animate-slide-in-left'>
      {/* Header */}
      <div className='mb-8 text-center'>
        <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center'>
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
              d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
            />
          </svg>
        </div>
        <h2 className='text-xl font-bold text-gray-800 dark:text-white mb-1'>
          Dashboard
        </h2>
        <p className='text-sm text-gray-600 dark:text-gray-400'>
          Manage your content
        </p>
      </div>

      {/* Navigation Links */}
      <nav className='space-y-2'>
        {dashLinks.map(({ name, link, svg, active, end }, i) => (
          <DashLinkComp
            name={name}
            key={i}
            link={link}
            svg={svg}
            active={active}
            end={end}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className='mt-8 pt-6 border-t border-gray-200 dark:border-gray-700'>
        <div className='text-center'>
          <div className='w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center'>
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
          <p className='text-xs text-gray-500 dark:text-gray-400'>
            All systems operational
          </p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

import { NavLink, useLocation } from "react-router-dom";

// eslint-disable-next-line react/prop-types
function DashLinkComp({ link, name, onclick, svg, end = false }) {
  const location = useLocation();
  const fullPath = link ? `/dashboard/${link}` : "/dashboard";

  // manually match for dashboard home route
  const isExactDashboardHome =
    fullPath === "/dashboard" && location.pathname === "/dashboard";

  return (
    <NavLink
      to={fullPath}
      end={end}
      className={({ isActive }) =>
        `group relative block transition-all duration-300 ease-in-out transform hover:scale-105 ${
          isActive && (link || isExactDashboardHome)
            ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
            : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/50 dark:hover:bg-white/5"
        } rounded-xl p-4 mb-2`
      }
      onClick={onclick ? onclick : null}
    >
      {({ isActive }) => {
        const isLinkActive = isActive && (link || isExactDashboardHome);

        return (
          <div className='flex items-center gap-4'>
            <div
              className={`p-2 rounded-lg transition-all duration-300 ${
                isLinkActive
                  ? "bg-white/20"
                  : "bg-gray-100 dark:bg-gray-800 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30"
              }`}
            >
              <img
                src={`${svg}.svg`}
                alt={name}
                className={`w-5 h-5 transition-all duration-300 ${
                  isLinkActive ? "brightness-0 invert" : "group-hover:scale-110"
                }`}
              />
            </div>
            <div className='flex-1'>
              <h3 className='font-semibold text-sm uppercase tracking-wide'>
                {name}
              </h3>
              {isLinkActive && (
                <div className='w-2 h-2 bg-white rounded-full mt-1 animate-pulse' />
              )}
            </div>

            {/* Active indicator */}
            {isLinkActive && (
              <div className='absolute right-2 top-1/2 transform -translate-y-1/2'>
                <div className='w-1 h-8 bg-white rounded-full animate-pulse' />
              </div>
            )}
          </div>
        );
      }}
    </NavLink>
  );
}

export default DashLinkComp;

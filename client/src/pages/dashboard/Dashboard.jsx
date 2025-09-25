import { Outlet } from "react-router";
import { GlobalState } from "../../context/Context";
import Sidebar from "./Sidebar";

function Dashboard() {
  const { authState } = GlobalState();
  console.log(authState);

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900'>
      <div className='container mx-auto px-4 py-8'>
        <div className='flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-4rem)]'>
          {/* Sidebar */}
          <div className='lg:w-64 flex-shrink-0'>
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className='flex-1'>
            <div className='glass rounded-2xl p-6 lg:p-8 min-h-full animate-fade-in-up'>
              {/* <div className='mb-6'>
                <h1 className='text-3xl font-bold gradient-text mb-2'>
                  Welcome back!
                </h1>
                <p className='text-gray-600 dark:text-gray-300'>
                  Manage your content and explore your dashboard
                </p>
              </div> */}
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

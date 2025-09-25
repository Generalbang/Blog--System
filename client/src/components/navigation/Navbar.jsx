import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import { links } from "./navlinks/link";
import NavLinks from "./navlinks/NavLinks";
import Logo from "./Logo";
import { GlobalState } from "../../context/Context";

const Navbar = () => {
  const { authToken, setAuthToken } = GlobalState();
  const [isOpen, setIsOpen] = useState(false);

  // Toggle menu function
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className='fixed w-full top-0 left-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-soft'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <Logo />

          {/* Desktop Menu */}
          <div className='hidden md:flex items-center space-x-1'>
            {links.map(({ name, link }, i) => (
              <NavLinks
                name={name}
                link={link}
                key={i}
                classes={
                  "px-4 py-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 font-medium"
                }
              />
            ))}

            {authToken ? (
              <>
                <NavLinks
                  name={"Profile"}
                  link={"dashboard"}
                  classes={
                    "px-4 py-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 font-medium"
                  }
                />
                <button
                  onClick={() => {
                    setAuthToken("");
                    localStorage.removeItem("token");
                  }}
                  className='ml-4 px-6 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 font-medium shadow-medium hover:shadow-large transform hover:-translate-y-0.5'
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLinks
                name={"Log In"}
                link={"login"}
                classes={
                  "ml-4 px-6 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 font-medium shadow-medium hover:shadow-large transform hover:-translate-y-0.5"
                }
              />
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className='md:hidden p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200'
            onClick={toggleMenu}
            aria-label='Toggle menu'
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden'
          onClick={toggleMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className='p-6'>
          <div className='flex items-center justify-between mb-8'>
            <Logo />
            <button
              className='p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200'
              onClick={toggleMenu}
              aria-label='Close menu'
            >
              <FiX size={24} />
            </button>
          </div>

          <nav className='space-y-2'>
            {links.map(({ name, link }, i) => (
              <NavLinks
                name={name}
                link={link}
                key={i}
                classes={
                  "block w-full px-4 py-3 text-left text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
                }
                onclick={toggleMenu}
              />
            ))}

            {authToken ? (
              <>
                <NavLinks
                  name={"Profile"}
                  link={"dashboard"}
                  classes={
                    "block w-full px-4 py-3 text-left text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
                  }
                  onclick={toggleMenu}
                />
                <button
                  onClick={() => {
                    setAuthToken("");
                    localStorage.removeItem("token");
                    toggleMenu();
                  }}
                  className='w-full mt-4 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 font-medium shadow-medium'
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLinks
                name={"Log In"}
                link={"login"}
                classes={
                  "block w-full px-4 py-3 text-left text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
                }
                onclick={toggleMenu}
              />
            )}
          </nav>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// import { useState } from "react";
// import { FiMenu, FiX } from "react-icons/fi";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-blue-600 text-white p-4">
//       <div className="container mx-auto flex justify-between items-center">
//         <h1 className="text-2xl font-bold">Brand</h1>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-6">
//           <li><a href="#" className="hover:text-gray-300">Home</a></li>
//           <li><a href="#" className="hover:text-gray-300">About</a></li>
//           <li><a href="#" className="hover:text-gray-300">Services</a></li>
//           <li><a href="#" className="hover:text-gray-300">Contact</a></li>
//         </ul>

//         {/* Mobile Menu Toggle */}
//         <button
//           className="md:hidden text-2xl"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <FiX /> : <FiMenu />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <ul className="md:hidden bg-blue-700 p-4 space-y-4">
//           <li><a href="#" className="block hover:text-gray-300">Blog</a></li>
//           <li><a href="#" className="block hover:text-gray-300">About</a></li>
//           <li><a href="#" className="block hover:text-gray-300">Collaborate</a></li>
//           <li><a href="#" className="block hover:text-gray-300">Log in</a></li>
//         </ul>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
{
  /* 
          <li>
            <a href='#' className='block text-lg hover:text-gray-300'>
              Home
            </a>
          </li>
          <li>
            <a href='#' className='block text-lg hover:text-gray-300'>
              About
            </a>
          </li>
          <li>
            <a href='#' className='block text-lg hover:text-gray-300'>
              Services
            </a>
          </li>
          <li>
            <a href='#' className='block text-lg hover:text-gray-300'>
              Contact
            </a>
          </li> 
          */
}

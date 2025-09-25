import { NavLink } from "react-router-dom";

// eslint-disable-next-line react/prop-types
function NavLinks({ link, classes, name, onclick }) {
  return (
    <NavLink
      to={link}
      className={({ isActive }) =>
        isActive
          ? `hover:text-blue-100 transition duration-300 block py-2 text-blue-400 ${classes}`
          : `hover:text-blue-100 transition duration-300 block py-2 ${classes}`
      }
      onClick={onclick ? onclick : null}
    >
      {name}
    </NavLink>
  );
}

export default NavLinks;

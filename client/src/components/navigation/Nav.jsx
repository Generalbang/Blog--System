import { Link } from "react-router";

function Nav() {
  return (
    <div>
      <Link to={"/create"}>Add Blog</Link>
    </div>
  );
}

export default Nav;

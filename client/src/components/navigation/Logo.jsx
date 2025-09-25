import { Link } from "react-router";

function Logo() {
  return (
    <Link to={"/"}>
      <h1 className='text-2xl font-bold'>NewsLet</h1>
    </Link>
  );
}

export default Logo;

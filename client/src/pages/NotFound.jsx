import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
        <p className="mt-4">Sorry, the page you’re looking for doesn’t exist.</p>
        <Link to="/" className="text-blue-500 mt-4 block">Go Back to Home</Link>
      </div>
    </div>
  );
};

export default NotFound;

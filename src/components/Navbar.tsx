import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">
        ImageGallery
      </Link>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-blue-500">
          Gallery
        </Link>
        <Link to="/upload" className="hover:text-blue-500">
          Upload
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-3xl font-extrabold">
            <span className="text-blue-600">Resume</span>
            <span className="text-slate-900">X AI</span>
          </h1>
        </Link>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-slate-700">

          <li>
            <Link
              to="/"
              className="hover:text-blue-600 transition"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/templates"
              className="hover:text-blue-600 transition"
            >
              Templates
            </Link>
          </li>

          <li>
            <Link
              to="/resume-builder"
              className="hover:text-blue-600 transition"
            >
              Resume Builder
            </Link>
          </li>

          <li>
            <Link
              to="/job-match"
              className="hover:text-blue-600 transition"
            >
              AI Job Match
            </Link>
          </li>

          <li>
            <Link
              to="/cover-letter"
              className="hover:text-blue-600 transition"
            >
              Cover Letter
            </Link>
          </li>

        </ul>

        {/* CTA Button */}
        <Link
          to="/resume-builder"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition"
        >
          🚀 Build Resume
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
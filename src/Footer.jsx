import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo */}

        <div>

          <h2 className="text-3xl font-extrabold">
            <span className="text-blue-500">Resume</span>X AI
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            AI Powered Resume Builder that helps students and professionals
            create ATS-friendly resumes, generate cover letters and improve
            interview opportunities.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="text-xl font-bold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/resume-builder"
                className="hover:text-white"
              >
                Resume Builder
              </Link>
            </li>

            <li>
              <Link
                to="/templates"
                className="hover:text-white"
              >
                Templates
              </Link>
            </li>

            <li>
              <Link
                to="/cover-letter"
                className="hover:text-white"
              >
                Cover Letter
              </Link>
            </li>

          </ul>

        </div>

        {/* Features */}

        <div>

          <h3 className="text-xl font-bold mb-5">
            Features
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>🤖 AI Resume Builder</li>
            <li>📊 ATS Checker</li>
            <li>💼 Job Match Analyzer</li>
            <li>📈 Resume Analytics</li>
            <li>📥 PDF Download</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-xl font-bold mb-5">
            Contact
          </h3>

          <p className="text-gray-400">
            📧 support@resumexai.com
          </p>

          <p className="text-gray-400 mt-3">
            🌍 India
          </p>

          <button
            onClick={() => window.scrollTo(0, 0)}
            className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
          >
            ↑ Back to Top
          </button>

        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400">

        © 2026 ResumeX AI. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;

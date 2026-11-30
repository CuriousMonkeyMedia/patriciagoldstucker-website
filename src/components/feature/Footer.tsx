
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-100 via-[#E8DCC8] to-amber-200 text-amber-900 py-16 border-t border-amber-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3
              className="text-3xl font-bold mb-4 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 bg-clip-text text-transparent"
              style={{ fontFamily: '"Bodoni Moda", serif' }}
            >
              Patricia Goldstucker
            </h3>
            <p
              className="text-amber-800 leading-relaxed"
              style={{ fontFamily: '"Lora", serif' }}
            >
              Contemporary fiction author crafting stories of resilience, friendship,
              and transformation from Boston.
            </p>
          </div>

          <div>
            <h4
              className="text-lg font-semibold mb-4 text-amber-900"
              style={{ fontFamily: '"Bodoni Moda", serif' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2" style={{ fontFamily: '"Lora", serif' }}>
              <li>
                <Link
                  to="/"
                  className="text-amber-800 hover:text-amber-900 transition-colors cursor-pointer inline-block relative group"
                >
                  <span>Home</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-amber-800 hover:text-amber-900 transition-colors cursor-pointer inline-block relative group"
                >
                  <span>About</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </li>
              <li>
                <Link
                  to="/books"
                  className="text-amber-800 hover:text-amber-900 transition-colors cursor-pointer inline-block relative group"
                >
                  <span>Books</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="text-amber-800 hover:text-amber-900 transition-colors cursor-pointer inline-block relative group"
                >
                  <span>Events</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-amber-800 hover:text-amber-900 transition-colors cursor-pointer inline-block relative group"
                >
                  <span>Contact</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4
              className="text-lg font-semibold mb-4 text-amber-900"
              style={{ fontFamily: '"Bodoni Moda", serif' }}
            >
              Connect
            </h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-amber-800 hover:bg-amber-900 hover:scale-110 rounded-full flex items-center justify-center transition-all duration-300 transform cursor-pointer shadow-lg hover:shadow-amber-900/50"
                aria-label="Facebook"
              >
                <i className="ri-facebook-fill text-amber-50 text-xl w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-amber-800 hover:bg-amber-900 hover:scale-110 rounded-full flex items-center justify-center transition-all duration-300 transform cursor-pointer shadow-lg hover:shadow-amber-900/50"
                aria-label="Twitter"
              >
                <i className="ri-twitter-fill text-amber-50 text-xl w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a
                href="https://www.instagram.com/authorpatriciagoldstucker/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-amber-800 hover:bg-amber-900 hover:scale-110 rounded-full flex items-center justify-center transition-all duration-300 transform cursor-pointer shadow-lg hover:shadow-amber-900/50"
                aria-label="Instagram"
              >
                <i className="ri-instagram-line text-amber-50 text-xl w-5 h-5 flex items-center justify-center"></i>
              </a>
            </div>
          </div>
        </div>

        <div
          className="border-t border-amber-300 pt-8 text-center text-amber-800"
          style={{ fontFamily: '"Lora", serif' }}
        >
          <p>© {new Date().getFullYear()} Patricia Goldstucker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import logoimg from "../images/images/logo/logo.png";
import { pageLinks } from "../data";
import { NavLink } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-primary flex">
      <div className="flex  grow justify-between items-center h-[70px] mr-4 md:px-10 px-8 ">
        <Link to="/" className="block w-[150px] sm:w-auto">
          <img src={logoimg} alt="narosundar-logo" className="object-cover" />
        </Link>

        <nav className="hidden lg:flex  lg:space-x-6">
          {/* Add your navigation links here */}
          {pageLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.url}
              className="uppercase text-sm font-semibold hover:text-secondary transition duration-300 tracking-wide block lg:inline-block text-black lg:text-white py-4 px-6 lg:py-0 lg:px-0"
            >
              {link.title}
            </NavLink>
          ))}
        </nav>
      </div>
      <button className="hidden  lg:block text-white ms-auto bg-secondary px-5 w-[200px] uppercase font-base text-base cursor-pointer">
        Free Quote
      </button>

      <button
        className="text-white ms-auto md:px-10 px-8 cursor-pointer lg:hidden"
        onClick={toggleMenu}
      >
        <FiMenu className="sm:text-4xl text-2xl" />
      </button>

      {/* Mobile Navigation */}

      <nav
        className={`lg:hidden absolute h-screen top-0 left-0 bg-white transition-all duration-300 w-1/3 py-10 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Add Your Navigation Links Here */}

        {pageLinks.map((link) => (
          <NavLink
            key={link.id}
            to={link.url}
            className="uppercase text-sm font-semibold hover:text-secondary transition duration-300 tracking-wide block lg:inline-block text-black lg:text-white py-4 px-6 lg:py-0 lg:px-0"
          >
            {link.title}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;

import React, { useState, useEffect } from 'react';
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
} from 'react-icons/ai';
import { CgGitFork } from 'react-icons/cg';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to the top of the new page after navigation
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  // Effect to make the header smoother when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItemStyle =
    'flex items-center gap-2 text-custom-cream hover:text-custom-accent transition-all duration-300 px-4 py-2 font-medium text-base group relative';
  
  const activeNavItemStyle =
    'flex items-center gap-2 text-custom-accent transition-all duration-300 px-4 py-2 font-medium text-base group relative';

  // Underline on hover
  const underlineStyle =
    'absolute bottom-0 left-0 w-0 h-0.5 bg-custom-accent transition-all duration-300 group-hover:w-full';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-custom-bg/70 backdrop-blur-md border-b border-custom-card/60 shadow-xl shadow-custom-accent/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-6">
        {/* Logo */}
        <button 
          onClick={() => {
            closeMenu();
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-custom-cream text-3xl font-bold tracking-tight hover:text-custom-accent transition-colors duration-300 cursor-pointer"
        >
          <span className="text-custom-accent">Sk</span>.
        </button>

        {/* Menu */}
        <div className="hidden flex-1 items-center justify-center gap-4 md:flex">
          <NavLink to="/" className={({ isActive }) => isActive ? activeNavItemStyle : navItemStyle}>
            <AiOutlineHome className="text-xl" />
            <span>Home</span>
            <span className={underlineStyle}></span>
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => isActive ? activeNavItemStyle : navItemStyle}>
            <AiOutlineUser className="text-xl" />
            <span>About</span>
            <span className={underlineStyle}></span>
          </NavLink>

          <NavLink to="/projects" className={({ isActive }) => isActive ? activeNavItemStyle : navItemStyle}>
            <AiOutlineFundProjectionScreen className="text-xl" />
            <span>Projects</span>
            <span className={underlineStyle}></span>
          </NavLink>
        </div>

        {/* GitHub Button */}
        <div className="hidden md:flex">
          <a
            href="https://github.com/tup0g"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-custom-card/80 border border-custom-accent/30 text-custom-cream hover:bg-custom-accent hover:text-custom-bg hover:border-custom-accent hover:shadow-lg hover:shadow-custom-accent/20 flex items-center gap-2.5 rounded-lg px-5 py-2.5 font-semibold transition-all duration-300 backdrop-blur-sm"
          >
            <CgGitFork className="text-lg" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-custom-accent/30 bg-custom-card/80 text-2xl text-custom-cream transition-colors duration-300 hover:border-custom-accent hover:text-custom-accent md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="fade-in-soft mx-4 mt-3 flex flex-col gap-1 rounded-xl border border-custom-accent/20 bg-custom-card/95 p-3 shadow-xl shadow-custom-accent/10 backdrop-blur-md md:hidden">
          <NavLink onClick={closeMenu} to="/" className={({ isActive }) => isActive ? activeNavItemStyle : navItemStyle}>
            <AiOutlineHome className="text-xl" />
            <span>Home</span>
          </NavLink>
          <NavLink onClick={closeMenu} to="/about" className={({ isActive }) => isActive ? activeNavItemStyle : navItemStyle}>
            <AiOutlineUser className="text-xl" />
            <span>About</span>
          </NavLink>
          <NavLink onClick={closeMenu} to="/projects" className={({ isActive }) => isActive ? activeNavItemStyle : navItemStyle}>
            <AiOutlineFundProjectionScreen className="text-xl" />
            <span>Projects</span>
          </NavLink>
          <a
            href="https://github.com/tup0g"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className={navItemStyle}
          >
            <CgGitFork className="text-xl" />
            <span>GitHub</span>
          </a>
        </div>
      )}
    </nav>
  );
};

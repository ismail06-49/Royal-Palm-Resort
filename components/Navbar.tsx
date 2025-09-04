'use client';

import { AlignJustify, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${
        isScrolled
          ? "fixed top-0 right-1/2 translate-x-1/2 w-[95%] md:w-[70%] z-10 justify-between"
          : "fixed top-6 z-20 right-1/2 translate-x-1/2 w-[95%] md:w-[80%] justify-between"
      } bg-secondary/45 shadow-lg rounded-lg flex items-center p-4 animate-slide-in-left transition-all duration-300`}
    >
      <Link href="/" className="heading-3 text-primary hover:text-secondary transition-colors duration-200">
        Royal Palm Resort
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden mx-auto me-0 text-primary hover:text-primary cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X className='size-6' /> : <AlignJustify className='size-6' />}
      </button>

      {/* Desktop Menu */}
      <div className="hidden md:flex justify-center items-center gap-4">
        <Link href="#home" className="nav-link">Home</Link>
        <Link href="#rooms" className="nav-link">Rooms</Link>
        <Link href="#restaurant" className="nav-link">Dining</Link>
        <Link href="#spa" className="nav-link">Spa</Link>
        <Link href="#about" className="nav-link">About</Link>
        <Link href="#blog" className="nav-link">Blog</Link>
        <Link href="#contact" className="nav-link">Contact</Link>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-secondary rounded-lg p-4 md:hidden">
          <div className="flex flex-col gap-2">
            <Link href="#home" className="nav-link text-center">Home</Link>
            <Link href="#rooms" className="nav-link text-center">Rooms</Link>
            <Link href="#restaurant" className="nav-link text-center">Dining</Link>
            <Link href="#spa" className="nav-link text-center">Spa</Link>
            <Link href="#about" className="nav-link text-center">About</Link>
            <Link href="#blog" className="nav-link text-center">Blog</Link>
            <Link href="#contact" className="nav-link text-center">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
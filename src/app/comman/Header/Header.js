'use client';
import Image from "next/image"
import { usePathname } from 'next/navigation';
import { useEffect, useState } from "react";
import './Header.scss';
function Header() {
  const pathname = usePathname();
  const homeHeader = pathname === '/' ? 'home-header' : '';
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 100) {
      header.classList.add('bg-white', 'shadow');
    } else {
      header.classList.remove('bg-white', 'shadow');
    }

    document.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.classList.add('bg-white', 'shadow');
      } else {
        header.classList.remove('bg-white', 'shadow');
      }
    });
  }, [])
  return (
    <header className="main-header bg-transparent" homeheader={homeHeader}>
      <div className="max-w-7xl block mx-auto px-4 py-2">
        <div className="inner-container flex justify-center items-center">
            <div className="logo">
              <a href="/" className="text-3xl font-bold">
                Panto
              </a>
            </div>
            <nav className="nav-links" open={menuOpen}>
              <ul className="flex space-x-4">
                <li><a href="/">Furniture</a></li>
                <li><a href="/about">Shop</a></li>
                <li><a href="/services">About Us</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
              <div className="overlay" onClick={() => setMenuOpen(!menuOpen)}></div>
            </nav>
            <div className="icons-links">
              <ul className="flex space-x-4">
                <li>
                  <a href="" className="cart-link">
                    <Image src="/assets/cart-icon.svg" alt="Icon" width={34} height={34} className="cart-icon" />
                    <Image src="/assets/cart-icon-black.svg" alt="Icon" width={34} height={34} className="cart-icon-black" />
                    <span className="count">
                      0
                    </span>
                  </a>
                </li>
                <li>
                  <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
                    <Image src="/assets/menu-icon-white.svg" alt="Icon" width={34} height={34} className="menu-icon-white" />
                    <Image src="/assets/menu-icon.svg" alt="Icon" width={34} height={34} className="menu-icon-black" />
                  </button>
                </li>
              </ul>
            </div>
        </div>
      </div>
    </header>
  )
}

export default Header

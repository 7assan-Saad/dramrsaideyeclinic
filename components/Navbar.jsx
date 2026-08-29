'use client'
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import Container from './Container';
import Logo from './Logo';

import { Menu, Bell, X, CalendarClock } from 'lucide-react';

const NavLink = ({ href, children, isActive }) => {
 
  return (
    <Link href={href}
      className={`px-3 py-2 text-sm transition-colors
      ${isActive
          ? 'font-bold text-primary dark:text-secondary dark:hover:text-secondary'
          : 'text-foreground hover:text-primary dark:hover:text-secondary'}`}>
      {children}
    </Link>
  );
};

export default function Navbar({ t }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Using a simplified pathname for now
  // const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

  const pathname = usePathname()

  // دالة لإزالة بادئة اللغة من المسار للمقارنة
  const getCleanPathname = (path) => {
    // إزالة /ar أو /en من بداية المسار
    const clean = path.replace(/^\/(ar|en)\//, '/')
    return clean === '/' ? '/' : clean
  }

  const navLinks = [
    { href: '/', text: t.home },
    { href: '/about', text: t.about },
    { href: '/services', text: t.services },
    { href: '/medical-info', text: t.info },
    { href: '#footer', text: t.contact },
  ];

  return (
    <nav className="bg-background shadow-lg fixed w-full top-0 z-40">
      <Container>

        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Logo/>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-4">
                  
              {navLinks.map((link) => (
                <NavLink key={link.href} href={link.href} isActive={getCleanPathname(pathname) === link.href}>
                  {link.text}
                </NavLink>
              ))}
              <Link href="/book-appointment"
                className="flex items-center bg-gradient rounded-3xl text-sm font-bold px-5 py-2 transition-transform hover:scale-105">
                <CalendarClock className="w-5 h-5 me-2" />
                {t.book}
              </Link>
            </div>
          </div>

          {/* Right side icons */}
          <div className="flex items-center">
            <button className="p-2 rounded-full hover:bg-secondary/10 focus:outline-none" aria-label="Notifications">
              <Bell className="h-6 w-6 text-foreground" />
            </button>
            <div className="hidden lg:flex items-center ml-3">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
            {/* Mobile Menu Button */}
            <div className="lg:hidden ml-2">
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full text-foreground hover:bg-secondary/10 focus:outline-none"
                aria-label="Open main menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

        </div>

      </Container>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-background shadow-lg z-50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
              const isActive = getCleanPathname(pathname) === link.href
              return (
                <Link key={link.href} href={link.href}
                  className={`block px-3 py-2 rounded-md text-base text-foreground
                  ${isActive
                    ? 'font-bold text-primary dark:text-secondary dark:hover:text-secondary'
                    : 'text-foreground hover:text-primary dark:hover:text-secondary'}`}
                >
                  {link.text}
                </Link>
              )
            })}
            <Link href="/book-appointment"
              className="flex items-center justify-center w-full bg-gradient rounded-3xl font-bold text-primary-foreground text-base text-center px-3 py-2" style={{ marginTop: '18px' }}>
              <CalendarClock className="w-5 h-5 me-2" />
              {t.book}
            </Link>
            <div className="pt-4 pb-2 flex justify-around items-center">
                <ThemeToggle />
                <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}

    </nav>
  );
}

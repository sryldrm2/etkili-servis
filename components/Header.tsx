'use client'

import Link from 'next/link'
import { useState } from 'react'
import { phones } from '@/data/contact'

const PHONE_ICON_PATH =
  'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCallMenuOpen, setIsCallMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-primary-darkest border-b border-primary-darkest/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" onClick={closeMenu} aria-label="Etkili Servis Anasayfa">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-primary-darkest font-extrabold text-xl">ES</span>
            </div>
            <div className='flex flex-col'>
              <span className="text-white font-bold text-xl leading-none">Etkili Servis</span>
              <span className="text-primary-lightest text-[10px] uppercase tracking-widest font-semibold whitespace-nowrap">Endüstriyel Teknik Destek</span>
            </div>
          </Link>

          {/* Kendi logolarını isterlerse burayı aç*/}
          {/*
          <Link href="/" className="flex items-center" onClick={closeMenu}>
            <img 
              src="/logo.png" 
              alt="Etkili Servis" 
              className="h-10 w-auto"
            />
          </Link>
          */}

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 whitespace-nowrap">
            <Link
              href="/"
              className="text-gray-200 hover:text-white transition-colors"
            >
              Anasayfa
            </Link>
            <Link
              href="/hizmetlerimiz"
              className="text-gray-200 hover:text-white transition-colors"
            >
              Hizmetlerimiz
            </Link>
            <Link
              href="/referanslar"
              className="text-gray-200 hover:text-white transition-colors"
            >
              Referanslar
            </Link>
            <Link
              href="/iletisim"
              className="text-gray-200 hover:text-white transition-colors"
            >
              İletişim
            </Link>
          </nav>

          {/* Geniş ekran (xl+): tüm numaralar yan yana */}
          <div className="hidden xl:flex items-center space-x-3">
            {phones.map((phone) => (
              <a
                key={phone.tel}
                href={phone.tel}
                className="bg-primary-lightest text-white font-semibold px-4 py-2 rounded-lg transition-colors items-center space-x-2 shadow-md hover:shadow-lg hover:bg-primary-lightest/90 text-sm whitespace-nowrap"
              >
                <span>{phone.display}</span>
              </a>
            ))}
          </div>

          {/* Tablet / küçük laptop (md–xl): tek "Bizi Arayın" butonu, açılır liste */}
          <div className="hidden md:block xl:hidden relative">
            {isCallMenuOpen && (
              <button
                type="button"
                className="fixed inset-0 z-40 cursor-default"
                aria-label="Numara listesini kapat"
                onClick={() => setIsCallMenuOpen(false)}
              />
            )}
            <button
              type="button"
              onClick={() => setIsCallMenuOpen((v) => !v)}
              aria-expanded={isCallMenuOpen}
              aria-controls="header-call-menu"
              className="relative z-50 bg-primary-lightest text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-primary-lightest/90 text-sm flex items-center space-x-2 whitespace-nowrap ml-4"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={PHONE_ICON_PATH} />
              </svg>
              <span>Ara<span className="hidden lg:inline">yın</span></span>
              <svg className={`w-4 h-4 transition-transform ${isCallMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isCallMenuOpen && (
              <ul
                id="header-call-menu"
                className="absolute right-0 mt-2 z-50 w-56 bg-white rounded-lg shadow-xl py-2"
              >
                {phones.map((phone) => (
                  <li key={phone.tel}>
                    <a
                      href={phone.tel}
                      onClick={() => setIsCallMenuOpen(false)}
                      className="flex items-center space-x-3 px-4 py-2.5 text-primary-dark font-semibold tabular-nums hover:bg-bg-light"
                    >
                      <svg className="w-4 h-4 text-primary-lightest" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={PHONE_ICON_PATH} />
                      </svg>
                      <span>{phone.display}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={toggleMenu}
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-200 hover:text-white transition-colors py-2"
                onClick={closeMenu}
              >
                Anasayfa
              </Link>
              <Link
                href="/hizmetlerimiz"
                className="text-gray-200 hover:text-white transition-colors py-2"
                onClick={closeMenu}
              >
                Hizmetlerimiz
              </Link>
              <Link
                href="/referanslar"
                className="text-gray-200 hover:text-white transition-colors py-2"
                onClick={closeMenu}
              >
                Referanslar
              </Link>
              <Link
                href="/iletisim"
                className="text-gray-200 hover:text-white transition-colors py-2"
                onClick={closeMenu}
              >
                İletişim
              </Link>
              {phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={phone.tel}
                  className="bg-primary-lightest text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 mt-2 shadow-md hover:bg-primary-lightest/90"
                  onClick={closeMenu}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={PHONE_ICON_PATH} />
                  </svg>
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}


import React, { useState } from 'react';
import { Menu, X, Scale, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-midnight_blue text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>0212 809 92 00</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@seramarka.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Profesyonel Marka Danışmanlığı</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-3">
              <img
                src="/sera-marka-logo.png"
                alt="Sera Marka Logo"
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-midnight_blue">SERA MARKA</h1>
                <p className="text-sm text-space_cadet-600">Marka Vekil Ofisi</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#anasayfa" className="text-space_cadet-700 hover:text-midnight_blue font-medium transition-colors">
              Ana Sayfa
            </a>
            <a href="#hizmetler" className="text-space_cadet-700 hover:text-midnight_blue font-medium transition-colors">
              Hizmetler
            </a>
            <a href="#hakkimizda" className="text-space_cadet-700 hover:text-midnight_blue font-medium transition-colors">
              Hakkımızda
            </a>
            <a href="#referanslar" className="text-space_cadet-700 hover:text-midnight_blue font-medium transition-colors">
              Referanslar
            </a>
            <a href="#iletisim" className="text-space_cadet-700 hover:text-midnight_blue font-medium transition-colors">
              İletişim
            </a>
            <button className="bg-midnight_blue text-white px-6 py-2 rounded-lg hover:bg-midnight_blue-600 transition-colors">
              Ücretsiz Danışmanlık
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#anasayfa" className="text-space_cadet-700 hover:text-midnight_blue font-medium">
                Ana Sayfa
              </a>
              <a href="#hizmetler" className="text-space_cadet-700 hover:text-midnight_blue font-medium">
                Hizmetler
              </a>
              <a href="#hakkimizda" className="text-space_cadet-700 hover:text-midnight_blue font-medium">
                Hakkımızda
              </a>
              <a href="#referanslar" className="text-space_cadet-700 hover:text-midnight_blue font-medium">
                Referanslar
              </a>
              <a href="#iletisim" className="text-space_cadet-700 hover:text-midnight_blue font-medium">
                İletişim
              </a>
              <button className="bg-midnight_blue text-white px-6 py-2 rounded-lg hover:bg-midnight_blue-600 transition-colors w-full">
                Ücretsiz Danışmanlık
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
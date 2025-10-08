
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const navigation = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.collections'), href: '/collections' },
    { name: t('nav.exhibitions'), href: '/exhibitions' },
    { name: t('nav.virtual_tour'), href: '/virtual-tour' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.contact'), href: '/contact' }
  ];
  console.log('====================================');
  console.log(navigation);
  console.log('====================================');

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'fr' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <nav className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 flex items-center justify-center bg-amber-600 rounded-full">
              <i className="ri-ancient-gate-line text-xl text-white"></i>
            </div>
            <span className="text-xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
              Museum of Black Civilizations
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-amber-400 ${
                  location.pathname === item.href ? 'text-amber-400' : 'text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-sm font-medium text-white hover:text-amber-400 transition-colors duration-200"
            >
              <i className="ri-global-line"></i>
              <span>{i18n.language === 'en' ? 'FR' : 'EN'}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-6 h-6 flex items-center justify-center"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-amber-400 ${
                    location.pathname === item.href ? 'text-amber-400' : 'text-white'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 text-sm font-medium text-white hover:text-amber-400 transition-colors duration-200 self-start"
              >
                <i className="ri-global-line"></i>
                <span>{i18n.language === 'en' ? 'FR' : 'EN'}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

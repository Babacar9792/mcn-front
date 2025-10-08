import { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const langMenuRef = useRef<HTMLDivElement>(null);

  const navigation = useMemo(
    () => [
      { name: t('nav.home'), href: '/' },
      { name: t('nav.collections'), href: '/collections' },
      { name: t('nav.exhibitions'), href: '/exhibitions' },
      { name: t('nav.virtual_tour'), href: '/virtual-tour' },
      { name: t('nav.about'), href: '/about' },
      { name: t('nav.contact'), href: '/contact' }
    ],
    [t]
  );


  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
    { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
    { code: 'wo', name: 'Wolof', flag: '🇸🇳', dir: 'ltr' },
    { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr' }
  ];


  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('lang', langCode);
    const selectedLang = languages.find(l => l.code === langCode);
    if (selectedLang) {
      document.documentElement.dir = selectedLang.dir;
      document.documentElement.lang = langCode;
    }
    setIsLangMenuOpen(false);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('lang');
    if (savedLang && savedLang !== i18n.language) {
      changeLanguage(savedLang);
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <nav className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:scale-105 transition-transform duration-300">
            <div className="w-10 h-10 flex items-center justify-center bg-amber-600 rounded-full">
              <i className="ri-ancient-gate-line text-xl text-white"></i>
            </div>
            <span className="text-xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
              Musée des Civilisations Noires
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

            {/* Language Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center space-x-2 text-sm font-medium text-white hover:text-amber-400 transition-colors duration-200 px-3 py-2 rounded-md hover:bg-gray-900"
              >
                <span className="text-lg">{currentLang.flag}</span>
                <span>{currentLang.code.toUpperCase()}</span>
                <i className={`ri-arrow-${isLangMenuOpen ? 'up' : 'down'}-s-line`}></i>
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-md shadow-lg py-1">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 text-sm hover:bg-gray-800 transition-colors ${
                        i18n.language === lang.code ? 'text-amber-400 bg-gray-800' : 'text-white'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.name}</span>
                      {i18n.language === lang.code && <i className="ri-check-line ml-auto"></i>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label={t('nav.toggle_menu')}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-6 h-6 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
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

              {/* Mobile Language Selector */}
              <div className="pt-3 border-t border-gray-800">
                <p className="text-xs text-gray-400 mb-2">Language / Langue / Idioma</p>
                <div className="flex flex-col space-y-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setIsMenuOpen(false);
                      }}
                      className={`flex items-center space-x-3 text-sm font-medium transition-colors duration-200 ${
                        i18n.language === lang.code ? 'text-amber-400' : 'text-white hover:text-amber-400'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.name}</span>
                      {i18n.language === lang.code && <i className="ri-check-line ml-auto"></i>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

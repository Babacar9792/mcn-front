
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Museum Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center bg-amber-600 rounded-full">
                <i className="ri-ancient-gate-line text-xl text-white"></i>
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
                Musée des Civilisations Noires
              </span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-amber-600 rounded-full hover:bg-amber-700 transition-colors duration-200">
                <i className="ri-facebook-fill text-white"></i>
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-amber-600 rounded-full hover:bg-amber-700 transition-colors duration-200">
                <i className="ri-twitter-fill text-white"></i>
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-amber-600 rounded-full hover:bg-amber-700 transition-colors duration-200">
                <i className="ri-instagram-fill text-white"></i>
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-amber-600 rounded-full hover:bg-amber-700 transition-colors duration-200">
                <i className="ri-youtube-fill text-white"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.quick_links')}</h3>
            <ul className="space-y-2">
              <li><Link to="/collections" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">{t('nav.collections')}</Link></li>
              <li><Link to="/exhibitions" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">{t('nav.exhibitions')}</Link></li>
              <li><Link to="/virtual-tour" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">{t('nav.virtual_tour')}</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">{t('nav.about')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.contact_info')}</h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <i className="ri-map-pin-line text-amber-400"></i>
                <span className="text-sm">Dakar, Senegal</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-phone-line text-amber-400"></i>
                <span className="text-sm">+221 33 123 45 67</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-mail-line text-amber-400"></i>
                <span className="text-sm">info@museumblackcivilizations.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-time-line text-amber-400"></i>
                <span className="text-sm">{t('footer.hours')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Musée des Civilisations Noires. {t('footer.rights_reserved')}
          </p>
          <a 
            href="https://readdy.ai/?origin=logo" 
            className="text-gray-400 hover:text-amber-400 text-sm transition-colors duration-200 mt-2 sm:mt-0"
          >
            {/* Website Builder */}
          </a>
        </div>
      </div>
    </footer>
  );
}


import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';
import { artworks, exhibitions } from '../../mocks/artworks';

export default function Home() {
  const { t } = useTranslation();

  const featuredArtworks = artworks.slice(0, 3);
  const featuredExhibitions = exhibitions.filter(exp => exp.featured);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: 'url(https://readdy.ai/api/search-image?query=Majestic%20African%20museum%20interior%20with%20ancient%20artifacts%2C%20golden%20lighting%2C%20cultural%20heritage%20displays%2C%20visitors%20exploring%2C%20grand%20architecture%2C%20warm%20ambient%20lighting%2C%20educational%20environment%2C%20prestigious%20cultural%20institution&width=1920&height=1080&seq=hero001&orientation=landscape)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {t('home.hero_title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            {t('home.hero_subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/collections">
              <Button size="lg" className="w-full sm:w-auto">
                <i className="ri-gallery-line mr-2"></i>
                {t('home.explore_collections')}
              </Button>
            </Link>
            <Link to="/virtual-tour">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-black">
                <i className="ri-vr-line mr-2"></i>
                {t('home.virtual_tour')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Exhibitions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('home.featured_exhibitions')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredExhibitions.map((exhibition) => (
              <div key={exhibition.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={exhibition.image} 
                    alt={exhibition.title}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      exhibition.type === 'permanent' 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {t(exhibition.type)}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{exhibition.title}</h3>
                  <p className="text-gray-600 mb-4">{exhibition.description}</p>
                  <Link to="/exhibitions">
                    <Button variant="outline" size="sm">
                      {t('home.learn_more')}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('home.featured_artworks')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.work')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtworks.map((artwork) => (
              <div key={artwork.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={artwork.image} 
                    alt={artwork.title}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{artwork.title}</h3>
                  <p className="text-amber-600 font-medium mb-1">{artwork.civilization}</p>
                  <p className="text-gray-500 text-sm mb-3">{artwork.era}</p>
                  <p className="text-gray-600 mb-4 line-clamp-3">{artwork.description}</p>
                  <div className="flex gap-2">
                    <Link to="/collections">
                      <Button variant="outline" size="sm">
                        <i className="ri-eye-line mr-1"></i>
                        {t('collections.view_details')}
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm">
                      <i className="ri-qr-code-line mr-1"></i>
                      {t('collections.scan_qr')}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Information */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('exhibition.visit_info')}</h2>
            <p className="text-xl text-gray-600">
              {t('exhibition.need')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-time-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('exhibition.opening_hours')}</h3>
              <div className="space-y-2 text-gray-600">
                <p>{t('opening_hours.hours')}</p>
                <p className="font-semibold">{t('opening_hours.hours_range')}</p>
                <p className="text-sm">{t('opening_hours.closed_on_mondays')}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-ticket-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('exhibition.admission')}</h3>
              <div className="space-y-2 text-gray-600">
                <p>{t('opening_hours.adults')}</p>
                <p>{t('opening_hours.students')}</p>
                <p>{t('opening_hours.children')}</p>
                <p>{t('opening_hours.seniors')}</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-map-pin-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('exhibition.location')}</h3>
              <div className="space-y-2 text-gray-600">
                <p>Corniche Ouest</p>
                <p>Dakar, Senegal</p>
                <p className="text-sm">{t('exhibition.locations')}</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/contact">
              <Button size="lg">
                <i className="ri-calendar-line mr-2"></i>
                {t('home.book_tickets')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';
import { exhibitions } from '../../mocks/artworks';

interface Exhibition {
  id: string;
  title: string;
  type: string;
  description: string;
  descriptionKey?: string;
  detailedDescription?: string;
  image: string;
  startDate: string;
  endDate?: string | null;
  featured: boolean;
  highlights?: string[];
  vrAvailable?: boolean;
}

export default function Exhibitions() {
  const { t } = useTranslation();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVRModalOpen, setIsVRModalOpen] = useState(false);

  const permanentExhibitions = exhibitions.filter(exp => exp.type === 'permanent');
  const temporaryExhibitions = exhibitions.filter(exp => exp.type === 'temporary');
  const upcomingExhibitions = [
    {
      id: 'exp-004',
      title: 'Textiles of the Sahel',
      type: 'upcoming',
      description: 'An exploration of the rich textile traditions across the Sahel region, featuring rare fabrics and weaving techniques.',
      detailedDescription: 'Discover the intricate world of Sahelian textiles through this comprehensive exhibition featuring rare fabrics, traditional weaving techniques, and contemporary interpretations. From ancient indigo-dyed cloths to modern artistic expressions, this exhibition celebrates the enduring legacy of textile arts across the Sahel region.',
      image: 'https://readdy.ai/api/search-image?query=African%20textile%20exhibition%2C%20traditional%20fabrics%20and%20weaving%2C%20museum%20gallery%20space%2C%20colorful%20textiles%20display%2C%20cultural%20heritage%2C%20educational%20environment%2C%20visitors%20exploring&width=600&height=400&seq=exp004&orientation=landscape',
      startDate: '2024-09-15',
      endDate: '2025-02-28',
      featured: false,
      highlights: [
        'Plus de 150 textiles rares et historiques',
        'Démonstrations de tissage en direct',
        'Ateliers de teinture traditionnelle',
        'Collection de costumes cérémoniels',
        'Expérience tactile interactive'
      ],
      vrAvailable: true
    },
    {
      id: 'exp-005',
      title: 'Music and Instruments of Africa',
      type: 'upcoming',
      description: 'Discover the diverse musical traditions of Africa through historical instruments and interactive displays.',
      detailedDescription: 'Embark on a sonic journey through Africa\'s rich musical heritage. This immersive exhibition features over 200 traditional instruments, interactive sound stations, and live performances that showcase the diversity and complexity of African musical traditions from ancient times to the present.',
      image: 'https://readdy.ai/api/search-image?query=African%20musical%20instruments%20exhibition%2C%20traditional%20drums%20and%20string%20instruments%2C%20museum%20display%20cases%2C%20cultural%20heritage%2C%20educational%20panels%2C%20interactive%20music%20experience&width=600&height=400&seq=exp005&orientation=landscape',
      startDate: '2024-11-01',
      endDate: '2025-04-30',
      featured: false,
      highlights: [
        'Plus de 200 instruments traditionnels',
        'Stations d\'écoute interactives',
        'Performances musicales en direct',
        'Ateliers de fabrication d\'instruments',
        'Expérience de réalité virtuelle musicale'
      ],
      vrAvailable: true
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const openBookingModal = (exhibition: Exhibition) => {
    setSelectedExhibition(exhibition);
    setIsBookingModalOpen(true);
    setSubmitStatus('idle');
    document.body.style.overflow = 'hidden';
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedExhibition(null);
    setSubmitStatus('idle');
    document.body.style.overflow = 'unset';
  };

  const openNotificationModal = (exhibition: Exhibition) => {
    setSelectedExhibition(exhibition);
    setIsNotificationModalOpen(true);
    setSubmitStatus('idle');
    document.body.style.overflow = 'hidden';
  };

  const closeNotificationModal = () => {
    setIsNotificationModalOpen(false);
    setSelectedExhibition(null);
    setSubmitStatus('idle');
    document.body.style.overflow = 'unset';
  };

  const openExhibitionModal = (exhibition: Exhibition) => {
    setSelectedExhibition(exhibition);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeExhibitionModal = () => {
    setIsModalOpen(false);
    setSelectedExhibition(null);
    document.body.style.overflow = 'unset';
  };

  const openVRModal = (exhibition: Exhibition) => {
    setSelectedExhibition(exhibition);
    setIsVRModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVRModal = () => {
    setIsVRModalOpen(false);
    setSelectedExhibition(null);
    document.body.style.overflow = 'unset';
  };

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = new URLSearchParams();
    
    formData.forEach((value, key) => {
      data.append(key, value.toString());
    });

    try {
      const response = await fetch('https://readdy.ai/api/form/d3fehe0oo35phc13lfjg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: data
      });

      if (response.ok) {
        setSubmitStatus('success');
        setTimeout(() => {
          closeBookingModal();
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNotificationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = new URLSearchParams();
    
    formData.forEach((value, key) => {
      data.append(key, value.toString());
    });

    try {
      const response = await fetch('https://readdy.ai/api/form/d3fehe0oo35phc13lfk0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: data
      });

      if (response.ok) {
        setSubmitStatus('success');
        setTimeout(() => {
          closeNotificationModal();
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderExhibitionCard = (exhibition: Exhibition) => (
    <div key={exhibition.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="h-80 overflow-hidden">
        <img 
          src={exhibition.image} 
          alt={exhibition.title}
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${
            exhibition.type === 'permanent' 
              ? 'bg-green-100 text-green-800' 
              : exhibition.type === 'temporary'
              ? 'bg-blue-100 text-blue-800'
              : 'bg-purple-100 text-purple-800'
          }`}>
            {t(exhibition.type === 'permanent' ? 'permanent' : exhibition.type === 'temporary' ? 'temporary' : 'upcoming')}
          </span>
          {exhibition.endDate && (
            <div className="text-sm text-gray-500">
              {exhibition.type === 'upcoming' ? `Ouvre le ${formatDate(exhibition.startDate)}` : `${formatDate(exhibition.startDate)} - ${formatDate(exhibition.endDate)}`}
            </div>
          )}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{exhibition.title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {exhibition.descriptionKey ? t(exhibition.descriptionKey) : exhibition.description}
        </p>
        <div className="flex gap-3 flex-wrap">
          {exhibition.type !== 'upcoming' ? (
            <button 
              onClick={() => openBookingModal(exhibition)}
              className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-base rounded-lg"
            >
              <i className="ri-calendar-line mr-2"></i>
              {t('exhibition.book_visit')}
            </button>
          ) : (
            <button 
              onClick={() => openNotificationModal(exhibition)}
              className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-4 py-2 text-base rounded-lg"
            >
              <i className="ri-notification-line mr-2"></i>
              Être Notifié
            </button>
          )}
          <button 
            onClick={() => openExhibitionModal(exhibition)}
            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-4 py-2 text-base rounded-lg"
          >
            {t('exhibition.learn_more')}
          </button>
          {exhibition.vrAvailable && (
            <button 
              onClick={() => openVRModal(exhibition)}
              className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-4 py-2 text-base rounded-lg"
            >
              <i className="ri-vr-box-line mr-2"></i>
              {t('exhibition.view_in_vr')}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('exhibition.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            {t('exhibition.subtitle')}
          </p>
        </div>
      </section>

      {/* Permanent Exhibitions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('exhibition.permanent')}</h2>
            <p className="text-xl text-gray-600">
              {t('exhibition.main_exhibitions_description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {permanentExhibitions.map(renderExhibitionCard)}
          </div>
        </div>
      </section>

      {/* Temporary Exhibitions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('exhibition.temporary')}</h2>
            <p className="text-xl text-gray-600">
              {t('exhibition.temporary_exhibitions_description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {temporaryExhibitions.map(renderExhibitionCard)}
          </div>
        </div>
      </section>

      {/* Upcoming Exhibitions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('exhibition.upcoming')}</h2>
            <p className="text-xl text-gray-600">
              {t('exhibition.upcoming_exhibitions_description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {upcomingExhibitions.map(renderExhibitionCard)}
          </div>
        </div>
      </section>

      {/* Exhibition Detail Modal */}
      {isModalOpen && selectedExhibition && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeExhibitionModal}></div>
            
            <div className="inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">{selectedExhibition.title}</h2>
                <button
                  onClick={closeExhibitionModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Image Section */}
                  <div className="space-y-4">
                    <div className="aspect-video overflow-hidden rounded-lg bg-gray-100">
                      <img
                        src={selectedExhibition.image}
                        alt={selectedExhibition.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Exhibition Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="w-8 h-8 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-2">
                          <i className="ri-calendar-line text-amber-600"></i>
                        </div>
                        <p className="text-sm font-medium text-gray-900">{t('exhibition.duration')}</p>
                        <p className="text-xs text-gray-600">
                          {selectedExhibition.type === 'permanent' ? 'Permanente' : '6 mois'}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="w-8 h-8 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-2">
                          <i className="ri-group-line text-amber-600"></i>
                        </div>
                        <p className="text-sm font-medium text-gray-900">{t('exhibition.visitors')}</p>
                        <p className="text-xs text-gray-600">50 000+</p>
                      </div>
                    </div>
                  </div>

                  {/* Details Section */}
                  <div className="space-y-6">
                    {/* Basic Info */}
                    <div>
                      <div className="flex items-center mb-3">
                        <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                          selectedExhibition.type === 'permanent' 
                            ? 'bg-green-100 text-green-800' 
                            : selectedExhibition.type === 'temporary'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}>
                          {selectedExhibition.type === 'permanent' ? 'Exposition Permanente' : selectedExhibition.type === 'temporary' ? 'Exposition Temporaire' : 'Exposition à Venir'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedExhibition.title}</h3>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {selectedExhibition.detailedDescription || selectedExhibition.description}
                      </p>
                    </div>

                    {/* Exhibition Highlights */}
                    {selectedExhibition.highlights && (
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">{t('exhibition.highlights')}</h4>
                        <ul className="space-y-2 text-gray-700">
                          {selectedExhibition.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-start">
                              <i className="ri-check-line text-amber-600 mr-2 mt-0.5"></i>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Visit Information */}
                    <div className="bg-amber-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3">{t('exhibition.visit_info')}</h4>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-center">
                          <i className="ri-time-line text-amber-600 mr-2"></i>
                          <span>{t('exhibition.opening_hours')}: {t('exhibition.opening_hours_detail')}</span>
                        </div>
                        <div className="flex items-center">
                          <i className="ri-map-pin-line text-amber-600 mr-2"></i>
                          <span>{t('exhibition.location')}: {t('exhibition.location_detail')}</span>
                        </div>
                        <div className="flex items-center">
                          <i className="ri-ticket-line text-amber-600 mr-2"></i>
                          <span>{t('exhibition.admission')}: {t('exhibition.included_with_general')}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 flex-wrap">
                      <button 
                        onClick={() => openBookingModal(selectedExhibition)}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-6 py-3 rounded-md flex-1"
                      >
                        <i className="ri-calendar-line mr-2"></i>
                        {t('exhibition.plan_visit')}
                      </button>
                      {selectedExhibition.vrAvailable && (
                        <button 
                          onClick={() => openVRModal(selectedExhibition)}
                          className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-6 py-3 rounded-md"
                        >
                          <i className="ri-vr-box-line mr-2"></i>
                          {t('exhibition.view_in_vr')}
                        </button>
                      )}
                      <button 
                        onClick={() => {
                          const shareData = {
                            title: `Exposition - ${selectedExhibition.title}`,
                            text: `Découvrez ${selectedExhibition.title} au Musée des Civilisations Noires`,
                            url: `${window.location.origin}/exhibitions?exhibition=${selectedExhibition.id}`
                          };
                          
                          if (navigator.share) {
                            navigator.share(shareData);
                          } else {
                            navigator.clipboard.writeText(shareData.url);
                            alert('Lien de l\'exposition copié dans le presse-papiers !');
                          }
                        }}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md"
                      >
                        <i className="ri-share-line mr-2"></i>
                        {t('exhibition.share')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VR Experience Modal */}
      {isVRModalOpen && selectedExhibition && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-90" onClick={closeVRModal}></div>
            
            <div className="inline-block w-full max-w-6xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full mr-4">
                    <i className="ri-vr-box-line text-2xl text-purple-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{t('exhibition.vr_experience_title')}</h2>
                    <p className="text-gray-600">{selectedExhibition.title}</p>
                  </div>
                </div>
                <button
                  onClick={closeVRModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* VR Content */}
              <div className="p-6">
                {/* VR Viewer */}
                <div className="relative bg-black rounded-lg overflow-hidden mb-6" style={{ aspectRatio: '16/9' }}>
                  <img
                    src={selectedExhibition.image}
                    alt="Vue VR"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                  
                  {/* VR Controls Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/70 rounded-lg p-4">
                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center space-x-4">
                          <button className="w-12 h-12 flex items-center justify-center bg-purple-600 rounded-full hover:bg-purple-700 transition-colors duration-200 cursor-pointer">
                            <i className="ri-play-line text-xl"></i>
                          </button>
                          <div className="text-sm">
                            <p className="font-medium">{t('exhibition.vr_view_title')}</p>
                            <p className="text-gray-300">{t('exhibition.vr_view_instructions')}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="w-8 h-8 flex items-center justify-center text-white hover:text-purple-400 transition-colors duration-200 cursor-pointer">
                            <i className="ri-fullscreen-line"></i>
                          </button>
                          <button className="w-8 h-8 flex items-center justify-center text-white hover:text-purple-400 transition-colors duration-200 cursor-pointer">
                            <i className="ri-settings-3-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* VR Hotspots */}
                  <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                    <button className="w-6 h-6 flex items-center justify-center bg-purple-400 rounded-full animate-pulse cursor-pointer">
                      <i className="ri-information-line text-white text-sm"></i>
                    </button>
                  </div>
                  <div className="absolute top-1/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
                    <button className="w-6 h-6 flex items-center justify-center bg-purple-400 rounded-full animate-pulse cursor-pointer">
                      <i className="ri-information-line text-white text-sm"></i>
                    </button>
                  </div>
                </div>

                {/* VR Instructions and Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">{t('exhibition.vr_controls_title')}</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-center">
                        <i className="ri-mouse-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_control_drag')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-zoom-in-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_control_zoom')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-cursor-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_control_click')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-fullscreen-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_control_fullscreen')}
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">{t('exhibition.vr_features_title')}</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-center">
                        <i className="ri-check-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_feature_navigation')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-check-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_feature_info_points')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-check-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_feature_audio_guide')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-check-line text-purple-600 mr-2"></i>
                        {t('exhibition.vr_feature_vr_headset')}
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-purple-600 text-white hover:bg-purple-700 px-6 py-3 rounded-md flex-1">
                    <i className="ri-play-line mr-2"></i>
                    {t('exhibition.vr_button_start')}
                  </button>
                  <button className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md">
                    <i className="ri-headphone-line mr-2"></i>
                    {t('exhibition.vr_button_audio_guide')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ... existing booking and notification modals ... */}
      {isBookingModalOpen && selectedExhibition && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeBookingModal}></div>
            
            <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-calendar-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{t('exhibition.booking_title')}</h2>
                    <p className="text-gray-600">{selectedExhibition.title}</p>
                  </div>
                </div>
                <button
                  onClick={closeBookingModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {submitStatus === 'success' ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                      <i className="ri-check-line text-3xl text-green-600"></i>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('exhibition.booking_confirmed')}</h3>
                    <p className="text-gray-600">{t('exhibition.booking_success_message')}</p>
                  </div>
                ) : (
                  <form id="booking-form" onSubmit={handleBookingSubmit} data-readdy-form>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Personal Information */}
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.first_name')} *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder={t('exhibition.first_name_placeholder')}
                        />
                      </div>

                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.last_name')} *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder={t('exhibition.last_name_placeholder')}
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.email_address')} *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder={t('exhibition.email_placeholder')}
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.phone_number')}
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Enter your phone number"
                        />
                      </div>

                      {/* Visit Details */}
                      <div>
                        <label htmlFor="visitDate" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.visit_date')} *
                        </label>
                        <input
                          type="date"
                          id="visitDate"
                          name="visitDate"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="visitTime" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.visit_time')} *
                        </label>
                        <select
                          id="visitTime"
                          name="visitTime"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                        >
                          <option value="">{t('exhibition.select_time')}</option>
                          <option value={t('exhibition.time_9_00')}>{t('exhibition.time_9_00')}</option>
                          <option value={t('exhibition.time_10_00')}>{t('exhibition.time_10_00')}</option>
                          <option value={t('exhibition.time_11_00')}>{t('exhibition.time_11_00')}</option>
                          <option value={t('exhibition.time_12_00')}>{t('exhibition.time_12_00')}</option>
                          <option value={t('exhibition.time_13_00')}>{t('exhibition.time_13_00')}</option>
                          <option value={t('exhibition.time_14_00')}>{t('exhibition.time_14_00')}</option>
                          <option value={t('exhibition.time_15_00')}>{t('exhibition.time_15_00')}</option>
                          <option value={t('exhibition.time_16_00')}>{t('exhibition.time_16_00')}</option>
                          <option value={t('exhibition.time_17_00')}>{t('exhibition.time_17_00')}</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="groupSize" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.group_size')} *
                        </label>
                        <select
                          id="groupSize"
                          name="groupSize"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                        >
                          <option value="">{t('exhibition.select_group_size')}</option>
                          <option value="1">{t('exhibition.person_1')}</option>
                          <option value="2">{t('exhibition.people_2')}</option>
                          <option value="3-5">{t('exhibition.people_3_5')}</option>
                          <option value="6-10">{t('exhibition.people_6_10')}</option>
                          <option value="11-20">{t('exhibition.people_11_20')}</option>
                          <option value="20+">{t('exhibition.people_20_plus')}</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="ticketType" className="block text-sm font-medium text-gray-700 mb-2">
                          {t('exhibition.ticket_type')} *
                        </label>
                        <select
                          id="ticketType"
                          name="ticketType"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                        >
                          <option value="">{t('exhibition.select_ticket_type')}</option>
                          <option value={t('exhibition.ticket_adult')}>{t('exhibition.ticket_adult')}</option>
                          <option value={t('exhibition.ticket_student')}>{t('exhibition.ticket_student')}</option>
                          <option value={t('exhibition.ticket_senior')}>{t('exhibition.ticket_senior')}</option>
                          <option value={t('exhibition.ticket_child')}>{t('exhibition.ticket_child')}</option>
                          <option value="Group Rate">{t('exhibition.ticket_group')}</option>
                        </select>
                      </div>
                    </div>

                    {/* Hidden field for exhibition */}
                    <input type="hidden" name="exhibition" value={selectedExhibition.title} />

                    {/* Special Requests */}
                    <div className="mt-6">
                      <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('exhibition.special_requests')}
                      </label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        rows={3}
                        maxLength={500}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm resize-none"
                        placeholder={t('exhibition.special_requests_placeholder')}
                      ></textarea>
                      <p className="text-xs text-gray-500 mt-1">{t('exhibition.max_characters')}</p>
                    </div>

                    {/* Terms and Conditions */}
                    <div className="mt-6">
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="agreeTerms"
                          required
                          className="mt-1 mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          {t('exhibition.agree_terms')} *
                        </span>
                      </label>
                    </div>

                    {/* Submit Status */}
                    {submitStatus === 'error' && (
                      <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-600">
                          {t('exhibition.submit_error')}
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-8">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-md flex-1"
                      >
                        {isSubmitting ? (
                          <>
                            <i className="ri-loader-4-line mr-2 animate-spin"></i>
                            {t('exhibition.submitting')}
                          </>
                        ) : (
                          <>
                            <i className="ri-calendar-check-line mr-2"></i>
                            {t('exhibition.confirm_booking')}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={closeBookingModal}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md"
                      >
                        {t('exhibition.cancel')}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {isNotificationModalOpen && selectedExhibition && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeNotificationModal}></div>
            
            <div className="inline-block w-full max-w-lg my-8 overflow-hidden text-left align-middle transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-notification-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{t('exhibition.notificationModal.title')}</h2>
                    <p className="text-gray-600">{selectedExhibition.title}</p>
                  </div>
                </div>
                <button
                  onClick={closeNotificationModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {submitStatus === 'success' ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                      <i className="ri-check-line text-3xl text-green-600"></i>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('exhibition.notificationModal.success_title')}</h3>
                    <p className="text-gray-600">{t('exhibition.notificationModal.success_text')}</p>
                  </div>
                ) : (
                  <>
                    {/* Exhibition Info */}
                    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center mb-2">
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full mr-2">
                          {t('exhibition.notificationModal.upcoming_label')}
                        </span>
                        <span className="text-sm text-gray-600">
                          Opens {formatDate(selectedExhibition.startDate)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{selectedExhibition.title}</h3>
                      <p className="text-sm text-gray-600">{selectedExhibition.description}</p>
                    </div>

                    <form id="notification-form" onSubmit={handleNotificationSubmit} data-readdy-form>
                      {/* Personal Information */}
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="notifyFirstName" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('exhibition.notificationModal.first_name')}
                          </label>
                          <input
                            type="text"
                            id="notifyFirstName"
                            name="firstName"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                            placeholder={t('exhibition.first_name_placeholder')}
                          />
                        </div>

                        <div>
                          <label htmlFor="notifyLastName" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('exhibition.notificationModal.last_name')}
                          </label>
                          <input
                            type="text"
                            id="notifyLastName"
                            name="lastName"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                            placeholder={t('exhibition.last_name_placeholder')}
                          />
                        </div>

                        <div>
                          <label htmlFor="notifyEmail" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('exhibition.notificationModal.email')}
                          </label>
                          <input
                            type="email"
                            id="notifyEmail"
                            name="email"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                            placeholder={t('exhibition.email_placeholder')}
                          />
                        </div>

                        <div>
                          <label htmlFor="notifyPhone" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('exhibition.notificationModal.phone')}
                          </label>
                          <input
                            type="tel"
                            id="notifyPhone"
                            name="phone"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                            placeholder={t('exhibition.phone_placeholder')}
                          />
                        </div>

                        {/* Notification Preferences */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-3">
                            {t('exhibition.notificationModal.notification_label')}
                          </label>
                          <div className="space-y-2">
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                name="notifyOpening"
                                value="Exhibition Opening"
                                className="mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                              />
                              <span className="text-sm text-gray-700">{t('exhibition.notificationModal.notify_opening')}</span>
                            </label>
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                name="notifyTickets"
                                value="Ticket Availability"
                                className="mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                              />
                              <span className="text-sm text-gray-700">{t('exhibition.notificationModal.notify_tickets')}</span>
                            </label>
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                name="notifyEvents"
                                value="Special Events"
                                className="mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                              />
                              <span className="text-sm text-gray-700">{t('exhibition.notificationModal.notify_events')}</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Hidden field for exhibition */}
                      <input type="hidden" name="exhibition" value={selectedExhibition.title} />
                      <input type="hidden" name="exhibitionDate" value={selectedExhibition.startDate} />

                      {/* Submit Status */}
                      {submitStatus === 'error' && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                          <p className="text-sm text-red-600">
                            {t('exhibition.notificationModal.submit_error')}
                          </p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3 mt-6">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-md flex-1"
                        >
                          {isSubmitting ? (
                            <>
                              <i className="ri-loader-4-line mr-2 animate-spin"></i>
                              {t('exhibition.submitting')}
                            </>
                          ) : (
                            <>
                              <i className="ri-notification-check-line mr-2"></i>
                              {t('exhibition.notificationModal.submit_button')}
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={closeNotificationModal}
                          className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md"
                        >
                          {t('exhibition.notificationModal.cancel_button')}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Exhibitions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ... existing content ... */}
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* ... existing content ... */}
            
            <div className="space-y-6">
              {/* ... existing content ... */}
              
              <div className="flex gap-4">
                <button 
                  onClick={() => openExhibitionModal(featuredExhibitions[0])}
                  className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-4 py-2 text-base rounded-lg"
                >
                  {t('home.learn_more')}
                </button>
                {/* ... other buttons ... */}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

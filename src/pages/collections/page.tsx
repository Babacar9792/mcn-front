
import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { artworks } from '../../mocks/artworks';

interface Artwork {
  id: string;
  title: string;
  artist: string;
  civilization: string;
  era: string;
  category: string;
  description: string;
  image: string;
  qrCode: string;
  audioGuide: string;
  videoGuide: string;
}

export default function Collections() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCivilization, setSelectedCivilization] = useState('all');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAudioModalOpen, setIsAudioModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [currentAudioArtwork, setCurrentAudioArtwork] = useState<Artwork | null>(null);
  const [currentVideoArtwork, setCurrentVideoArtwork] = useState<Artwork | null>(null);
  const [currentQRArtwork, setCurrentQRArtwork] = useState<Artwork | null>(null);
  const [currentShareArtwork, setCurrentShareArtwork] = useState<Artwork | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [shareSuccess, setShareSuccess] = useState('');

  const categories = [
    { value: 'all', label: t('collections.all_categories') },
    { value: 'sculpture', label: t('collections.sculpture') },
    { value: 'painting', label: t('collections.painting') },
    { value: 'textile', label: t('collections.textile') },
    { value: 'jewelry', label: t('collections.jewelry') },
    { value: 'pottery', label: t('collections.pottery') },
    { value: 'mask', label: t('collections.mask') }
  ];

  const civilizations = [
    { value: 'all', label: t('collections.all_civilizations') },
    { value: 'Ancient Egypt', label: t('collections.ancient_egypt') },
    { value: 'Nubia', label: t('collections.nubia') },
    { value: 'Mali Empire', label: t('collections.mali_empire') },
    { value: 'Songhai', label: t('collections.songhai') },
    { value: 'Ethiopia', label: t('collections.ethiopia') },
    { value: 'Yoruba', label: t('collections.yoruba') }
  ];

  const filteredArtworks = useMemo(() => {
    return artworks.filter(artwork => {
      const matchesSearch =
        artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artwork.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artwork.civilization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === 'all' || artwork.category === selectedCategory;
      const matchesCivilization =
        selectedCivilization === 'all' ||
        artwork.civilization === selectedCivilization;

      return matchesSearch && matchesCategory && matchesCivilization;
    });
  }, [searchTerm, selectedCategory, selectedCivilization]);

  const openArtworkModal = (artwork: Artwork) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeArtworkModal = () => {
    setIsModalOpen(false);
    setSelectedArtwork(null);
    document.body.style.overflow = 'unset';
  };

  const openAudioModal = (artwork: Artwork) => {
    setCurrentAudioArtwork(artwork);
    setIsAudioModalOpen(true);
    setIsPlaying(false);
    setAudioProgress(0);
    document.body.style.overflow = 'hidden';
  };

  const closeAudioModal = () => {
    setIsAudioModalOpen(false);
    setCurrentAudioArtwork(null);
    setIsPlaying(false);
    setAudioProgress(0);
    document.body.style.overflow = 'unset';
  };

  const openVideoModal = (artwork: Artwork) => {
    setCurrentVideoArtwork(artwork);
    setIsVideoModalOpen(true);
    setIsPlaying(false);
    setVideoProgress(0);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    setCurrentVideoArtwork(null);
    setIsPlaying(false);
    setVideoProgress(0);
    document.body.style.overflow = 'unset';
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });
        setVideoProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });
      }, 200);
    }
  };

  const openQRModal = (artwork: Artwork) => {
    setCurrentQRArtwork(artwork);
    setIsQRModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeQRModal = () => {
    setIsQRModalOpen(false);
    setCurrentQRArtwork(null);
    document.body.style.overflow = 'unset';
  };

  const generateQRCode = (artwork: Artwork) => {
    openQRModal(artwork);
  };

  const openShareModal = (artwork: Artwork) => {
    setCurrentShareArtwork(artwork);
    setIsShareModalOpen(true);
    setShareSuccess('');
    document.body.style.overflow = 'hidden';
  };

  const closeShareModal = () => {
    setIsShareModalOpen(false);
    setCurrentShareArtwork(null);
    setShareSuccess('');
    document.body.style.overflow = 'unset';
  };

  const shareToSocialMedia = (platform: string, artwork: Artwork) => {
    const artworkUrl = `${window.location.origin}/collections?artwork=${artwork.id}`;
    const shareText = `Check out "${artwork.title}" by ${artwork.artist} at the Museum of Black Civilizations`;

    let shareUrl = '';

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          artworkUrl
        )}&quote=${encodeURIComponent(shareText)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          shareText
        )}&url=${encodeURIComponent(artworkUrl)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          artworkUrl
        )}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(
          shareText + ' ' + artworkUrl
        )}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${encodeURIComponent(
          `Museum Artwork: ${artwork.title}`
        )}&body=${encodeURIComponent(shareText + '\n\n' + artworkUrl)}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
      setShareSuccess(
        `Shared to ${platform.charAt(0).toUpperCase() + platform.slice(1)}!`
      );
      setTimeout(() => setShareSuccess(''), 3000);
    }
  };

  const copyArtworkLink = (artwork: Artwork) => {
    const artworkUrl = `${window.location.origin}/collections?artwork=${artwork.id}`;
    navigator.clipboard
      .writeText(artworkUrl)
      .then(() => {
        setShareSuccess('Link copied to clipboard!');
        setTimeout(() => setShareSuccess(''), 3000);
      })
      .catch(() => {
        setShareSuccess('Failed to copy link. Please try again.');
        setTimeout(() => setShareSuccess(''), 3000);
      });
  };

  const useNativeShare = async (artwork: Artwork) => {
    const artworkUrl = `${window.location.origin}/collections?artwork=${artwork.id}`;
    const shareText = `Check out "${artwork.title}" by ${artwork.artist} at the Museum of Black Civilizations`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Museum Artwork: ${artwork.title}`,
          text: shareText,
          url: artworkUrl
        });
        setShareSuccess('Shared successfully!');
        setTimeout(() => setShareSuccess(''), 3000);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          setShareSuccess('Share failed. Please try another method.');
          setTimeout(() => setShareSuccess(''), 3000);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('collections.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            {t('collections.subtitle')}
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder={t('collections.search_placeholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex flex-col">
                {/* <label className="text-sm font-medium text-gray-700 mb-1">{t('collections.filter_by')} Category</label> */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                {/* <label className="text-sm font-medium text-gray-700 mb-1">{t('collections.filter_by')} Civilization</label> */}
                <select
                  value={selectedCivilization}
                  onChange={(e) => setSelectedCivilization(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                >
                  {civilizations.map(civilization => (
                    <option key={civilization.value} value={civilization.value}>
                      {civilization.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artworks Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              {t('collections.showing')} {filteredArtworks.length} {t('collections.of')} {artworks.length} {t('collections.artworks')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-product-shop>
            {filteredArtworks.map((artwork) => (
              <div key={artwork.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-64 overflow-hidden relative group">
                  <img 
                    src={artwork.image} 
                    alt={artwork.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <button 
                      onClick={() => generateQRCode(artwork)}
                      className="w-8 h-8 flex items-center justify-center bg-white/90 rounded-full hover:bg-white transition-colors duration-200 cursor-pointer"
                    >
                      <i className="ri-qr-code-line text-gray-700"></i>
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">
                      {artwork.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{artwork.title}</h3>
                  <p className="text-amber-600 font-medium mb-1">{artwork.artist}</p>
                  <p className="text-gray-500 text-sm mb-2">{artwork.civilization} • {artwork.era}</p>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{artwork.description}</p>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => openArtworkModal(artwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-3 py-1.5 text-sm rounded-md flex-1"
                    >
                      <i className="ri-eye-line mr-1"></i>
                      {t('collections.view_details')}
                    </button>
                    <button 
                      onClick={() => openShareModal(artwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-4 py-2 text-sm rounded-md flex-1"
                    >
                      <i className="ri-share-line mr-2"></i>
                      {t('collections.share')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredArtworks.length === 0 && (
            <div className="text-center py-12">
              <i className="ri-search-line text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">{t('collections.no_artworks_found')}</h3>
              <p className="text-gray-500">{t('collections.try_adjusting_search')}</p>
            </div>
          )}
        </div>
      </section>

      {/* Share Modal */}
      {isShareModalOpen && currentShareArtwork && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeShareModal}></div>
            
            <div className="inline-block w-full max-w-md my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mr-3">
                    <i className="ri-share-line text-xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{t('collections.share_artwork')}</h2>
                    <p className="text-sm text-gray-600">{t('collections.share_this_piece')}</p>
                  </div>
                </div>
                <button
                  onClick={closeShareModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Artwork Preview */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <img
                    src={currentShareArtwork.image}
                    alt={currentShareArtwork.title}
                    className="w-16 h-16 object-cover object-top rounded-lg mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{currentShareArtwork.title}</h3>
                    <p className="text-sm text-amber-600">{currentShareArtwork.artist}</p>
                    <p className="text-xs text-gray-500">{currentShareArtwork.civilization}</p>
                  </div>
                </div>
              </div>

              {/* Share Options */}
              <div className="p-6">
                {/* Success Message */}
                {shareSuccess && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <i className="ri-check-line text-green-600 mr-2"></i>
                      <span className="text-sm text-green-700">{shareSuccess}</span>
                    </div>
                  </div>
                )}

                {/* Native Share (if supported) */}
                {navigator.share && (
                  <div className="mb-4">
                    <button
                      onClick={() => useNativeShare(currentShareArtwork)}
                      className="w-full inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-4 py-3 rounded-lg"
                    >
                      <i className="ri-share-line mr-2"></i>
                      {t('collections.share_via_device')}
                    </button>
                  </div>
                )}

                {/* Social Media Options */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">{t('collections.share_on_social_media')}:</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => shareToSocialMedia('facebook', currentShareArtwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-blue-600 text-white hover:bg-blue-700 px-4 py-3 rounded-lg"
                    >
                      <i className="ri-facebook-fill mr-2"></i>
                      Facebook
                    </button>
                    
                    <button
                      onClick={() => shareToSocialMedia('twitter', currentShareArtwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-sky-500 text-white hover:bg-sky-600 px-4 py-3 rounded-lg"
                    >
                      <i className="ri-twitter-fill mr-2"></i>
                      Twitter
                    </button>
                    
                    <button
                      onClick={() => shareToSocialMedia('linkedin', currentShareArtwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-blue-700 text-white hover:bg-blue-800 px-4 py-3 rounded-lg"
                    >
                      <i className="ri-linkedin-fill mr-2"></i>
                      LinkedIn
                    </button>
                    
                    <button
                      onClick={() => shareToSocialMedia('whatsapp', currentShareArtwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-green-500 text-white hover:bg-green-600 px-4 py-3 rounded-lg"
                    >
                      <i className="ri-whatsapp-fill mr-2"></i>
                      WhatsApp
                    </button>
                  </div>
                  
                  <button
                    onClick={() => shareToSocialMedia('email', currentShareArtwork)}
                    className="w-full inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-gray-600 text-white hover:bg-gray-700 px-4 py-3 rounded-lg"
                  >
                    <i className="ri-mail-fill mr-2"></i>
                    {t('collections.share_via_email')}
                  </button>
                </div>

                {/* Copy Link */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">{t('collections.or_copy_link')}:</h4>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={`${window.location.origin}/collections?artwork=${currentShareArtwork.id}`}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm text-gray-600"
                    />
                    <button
                      onClick={() => copyArtworkLink(currentShareArtwork)}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 text-sm rounded-lg"
                    >
                      <i className="ri-file-copy-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {isQRModalOpen && currentQRArtwork && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeQRModal}></div>
            
            <div className="inline-block w-full max-w-md my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mr-3">
                    <i className="ri-qr-code-line text-xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{t('collections.qr_code')}</h2>
                    <p className="text-sm text-gray-600">{t('collections.scan_mobile')}</p>
                  </div>
                </div>
                <button
                  onClick={closeQRModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* QR Code Content */}
              <div className="p-6 text-center">
                {/* QR Code Display */}
                <div className="w-48 h-48 mx-auto bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <div className="w-40 h-40 bg-gray-100 rounded flex items-center justify-center">
                    <div className="grid grid-cols-8 gap-1">
                      {Array.from({ length: 64 }, (_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Artwork Info */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-1">{currentQRArtwork.title}</h3>
                  <p className="text-sm text-gray-600">{currentQRArtwork.artist}</p>
                  <p className="text-xs text-gray-500">{currentQRArtwork.civilization}</p>
                </div>

                {/* Instructions */}
                <div className="bg-amber-50 rounded-lg p-4 mb-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 flex items-center justify-center bg-amber-100 rounded-full mr-3 mt-0.5">
                      <i className="ri-smartphone-line text-amber-600 text-sm"></i>
                    </div>
                    <div className="text-left">
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{t('collections.how_to_use')}:</h4>
                      <ul className="text-xs text-gray-700 space-y-1">
                        <li>• {t('collections.open_camera')}</li>
                        <li>• {t('collections.point_camera')}</li>
                        <li>• {t('collections.tap_notification')}</li>
                        <li>• {t('collections.access_guide')}</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      const qrData = `${window.location.origin}/artwork/${currentQRArtwork.id}`;
                      navigator.clipboard.writeText(qrData);
                      alert('Link copied to clipboard!');
                    }}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 text-sm rounded-md flex-1"
                  >
                    <i className="ri-link mr-2"></i>
                    {t('collections.copy_link')}
                  </button>
                  <button 
                    onClick={() => {
                      const qrData = `${window.location.origin}/artwork/${currentQRArtwork.id}`;
                      if (navigator.share) {
                        navigator.share({
                          title: currentQRArtwork.title,
                          text: `Check out ${currentQRArtwork.title} at the Museum of Black Civilizations`,
                          url: qrData
                        });
                      } else {
                        alert(`Share this artwork: ${qrData}`);
                      }
                    }}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-4 py-2 text-sm rounded-md flex-1"
                  >
                    <i className="ri-share-line mr-2"></i>
                    {t('collections.share')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Artwork Detail Modal */}
      {isModalOpen && selectedArtwork && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeArtworkModal}></div>
            
            <div className="inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">{selectedArtwork.title}</h2>
                <button
                  onClick={closeArtworkModal}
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
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
                      <img
                        src={selectedArtwork.image}
                        alt={selectedArtwork.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    
                    {/* QR Code Section */}
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="w-24 h-24 mx-auto bg-white rounded-lg flex items-center justify-center mb-3 border-2 border-gray-200">
                        <i className="ri-qr-code-line text-3xl text-gray-600"></i>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{t('collections.scan_qr_mobile')}</p>
                      <button
                        onClick={() => generateQRCode(selectedArtwork)}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-4 py-2 text-sm rounded-md"
                      >
                        <i className="ri-qr-code-line mr-2"></i>
                        {t('collections.generate_qr')}
                      </button>
                    </div>
                  </div>

                  {/* Details Section */}
                  <div className="space-y-6">
                    {/* Basic Info */}
                    <div>
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full">
                          {selectedArtwork.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedArtwork.title}</h3>
                      <p className="text-lg text-amber-600 font-medium mb-1">{selectedArtwork.artist}</p>
                      <p className="text-gray-600">{selectedArtwork.civilization} • {selectedArtwork.era}</p>
                    </div>

                    {/* Description */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">{t('collections.description_label')}</h4>
                      <p className="text-gray-700 leading-relaxed">{selectedArtwork.description}</p>
                    </div>

                    {/* Multimedia Controls */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">{t('collections.multimedia_experience')}</h4>
                      
                      {/* Audio Guide */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mr-3">
                              <i className="ri-headphone-line text-amber-600"></i>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{t('collections.audio_guide.title')}</p>
                              <p className="text-sm text-gray-600">{t('collections.audio_guide.description')}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => openAudioModal(selectedArtwork)}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-4 py-2 text-sm rounded-md"
                          >
                            <i className="ri-play-line mr-2"></i>
                            {t('collections.audio_guide.play')}
                          </button>
                        </div>
                      </div>

                      {/* Video Guide */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mr-3">
                              <i className="ri-video-line text-amber-600"></i>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{t('collections.video_guide.title')}</p>
                              <p className="text-sm text-gray-600">{t('collections.video_guide.description')}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => openVideoModal(selectedArtwork)}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-4 py-2 text-sm rounded-md"
                          >
                            <i className="ri-play-line mr-2"></i>
                            {t('collections.video_guide.action')}
                          </button>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-3 pt-4">
                        <button className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 text-white hover:bg-amber-700 px-6 py-3 rounded-md flex-1">
                          <i className="ri-bookmark-line mr-2"></i>
                            {t('collections.favorites_actions.save')}
                        </button>
                        <button 
                          onClick={() => copyArtworkLink(selectedArtwork)}
                          className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 text-sm rounded-md flex-1"
                        >
                          <i className="ri-link mr-2"></i>
                          {t('collections.favorites_actions.copy')}
                        </button>
                        <button className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md">
                          <i className="ri-share-line mr-2"></i>
                          {t('collections.favorites_actions.share')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Audio Modal */}
      {isAudioModalOpen && currentAudioArtwork && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeAudioModal}></div>
            
            <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-headphone-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{t('collections.audio_guide.title')}</h2>
                    <p className="text-gray-600">{currentAudioArtwork.title}</p>
                  </div>
                </div>
                <button
                  onClick={closeAudioModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Audio Player */}
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <img
                    src={currentAudioArtwork.image}
                    alt={currentAudioArtwork.title}
                    className="w-20 h-20 object-cover object-top rounded-lg mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{currentAudioArtwork.title}</h3>
                    <p className="text-gray-600">{currentAudioArtwork.artist}</p>
                    <p className="text-sm text-gray-500">{currentAudioArtwork.civilization}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>{Math.floor(audioProgress * 3.2 / 60)}:{String(Math.floor(audioProgress * 3.2 % 60)).padStart(2, '0')}</span>
                    <span>5:20</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-amber-600 h-2 rounded-full transition-all duration-200"
                      style={{ width: `${audioProgress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <button className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-amber-600 transition-colors duration-200 cursor-pointer">
                    <i className="ri-skip-back-line text-xl"></i>
                  </button>
                  <button 
                    onClick={togglePlayback}
                    className="w-14 h-14 flex items-center justify-center bg-amber-600 text-white rounded-full hover:bg-amber-700 transition-colors duration-200 cursor-pointer"
                  >
                    <i className={`ri-${isPlaying ? 'pause' : 'play'}-line text-2xl`}></i>
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-amber-600 transition-colors duration-200 cursor-pointer">
                    <i className="ri-skip-forward-line text-xl"></i>
                  </button>
                </div>

                {/* Audio Description */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">{t('collections.audio_guide.audio_guide_content')}</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {t('collections.audio_guide.audio_guide_welcome')} {currentAudioArtwork.title}. {currentAudioArtwork.description} 
                    {t('collections.audio_guide.audio_guide_welcome_description')} {currentAudioArtwork.civilization}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {isVideoModalOpen && currentVideoArtwork && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeVideoModal}></div>
            
            <div className="inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-video-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{t('collections.video_guide.title')}</h2>
                    <p className="text-gray-600">{currentVideoArtwork.title}</p>
                  </div>
                </div>
                <button
                  onClick={closeVideoModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Video Player */}
              <div className="p-6">
                {/* Video Display Area */}
                <div className="relative bg-black rounded-lg overflow-hidden mb-4" style={{ aspectRatio: '16/9' }}>
                  <img
                    src={currentVideoArtwork.image}
                    alt={currentVideoArtwork.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <button 
                      onClick={togglePlayback}
                      className="w-20 h-20 flex items-center justify-center bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200 cursor-pointer"
                    >
                      <i className={`ri-${isPlaying ? 'pause' : 'play'}-line text-3xl text-gray-800`}></i>
                    </button>
                  </div>
                  
                  {/* Video Progress Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center space-x-3 text-white">
                      <span className="text-sm">{Math.floor(videoProgress * 4.5 / 60)}:{String(Math.floor(videoProgress * 4.5 % 60)).padStart(2, '0')}</span>
                      <div className="flex-1 bg-white bg-opacity-30 rounded-full h-1">
                        <div 
                          className="bg-amber-400 h-1 rounded-full transition-all duration-200"
                          style={{ width: `${videoProgress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm">7:30</span>
                    </div>
                  </div>
                </div>

                {/* Video Info */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{currentVideoArtwork.title}</h3>
                    <p className="text-amber-600 font-medium mb-1">{currentVideoArtwork.artist}</p>
                    <p className="text-gray-600 mb-4">{currentVideoArtwork.civilization} • {currentVideoArtwork.era}</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{currentVideoArtwork.description}</p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">{t('collections.video_guide_features_title')}</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-center">
                        <i className="ri-check-line text-amber-600 mr-2"></i>
                        {t('collections.video_guide_feature_1')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-check-line text-amber-600 mr-2"></i>
                        {t('collections.video_guide_feature_2')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-check-line text-amber-600 mr-2"></i>
                        {t('collections.video_guide_feature_3')}
                      </li>
                      <li className="flex items-center">
                        <i className="ri-check-line text-amber-600 mr-2"></i>
                        {t('collections.video_guide_feature_4')}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

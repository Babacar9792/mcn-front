
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function VirtualTour() {
  const { t } = useTranslation();
  const [selectedRoom, setSelectedRoom] = useState('entrance');
  const [isVRModalOpen, setIsVRModalOpen] = useState(false);
  const [currentVRRoom, setCurrentVRRoom] = useState<string | null>(null);
  const [is360ViewOpen, setIs360ViewOpen] = useState(false);
  const [isAudioGuideOpen, setIsAudioGuideOpen] = useState(false);
  const [isRoomInfoOpen, setIsRoomInfoOpen] = useState(false);
  const [isMultimediaOpen, setIsMultimediaOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [currentMediaType, setCurrentMediaType] = useState('video');

  const rooms = [
    {
      id: 'entrance',
      name: 'Entrée du Musée',
      description: 'Bienvenue au Musée des Civilisations Noires. Commencez votre voyage à travers le patrimoine africain.',
      image: 'https://readdy.ai/api/search-image?query=Museum%20entrance%20hall%20with%20African%20art%20displays%2C%20grand%20architecture%2C%20welcoming%20atmosphere%2C%20cultural%20artifacts%2C%20modern%20museum%20interior%2C%20visitors%20exploring%2C%20educational%20environment&width=800&height=600&seq=room001&orientation=landscape',
      panorama: 'https://readdy.ai/api/search-image?query=360%20degree%20panoramic%20view%20of%20museum%20entrance%20hall%2C%20African%20art%20displays%2C%20grand%20architecture%2C%20immersive%20perspective%2C%20cultural%20artifacts%2C%20modern%20museum%20interior%2C%20wide%20angle%20view&width=1200&height=600&seq=pano001&orientation=landscape',
      audioGuide: 'Bienvenue au Musée des Civilisations Noires. Ce magnifique hall d\'entrée présente la diversité et la richesse du patrimoine africain...',
      highlights: [
        'Grande entrée avec des éléments architecturaux africains traditionnels',
        'Exposition d\'accueil présentant des artefacts de tout le continent',
        'Bornes d\'information interactives',
        'Boutique du musée et services aux visiteurs'
      ]
    },
    {
      id: 'ancient-egypt',
      name: 'Galerie de l\'Égypte Antique',
      description: 'Explorez la magnifique civilisation de l\'Égypte antique et ses connexions avec l\'Afrique.',
      image: 'https://readdy.ai/api/search-image?query=Ancient%20Egypt%20museum%20gallery%2C%20Egyptian%20artifacts%20and%20statues%2C%20hieroglyphics%2C%20museum%20lighting%2C%20cultural%20displays%2C%20educational%20panels%2C%20visitors%20learning%20about%20Egyptian%20history&width=800&height=600&seq=room002&orientation=landscape',
      panorama: 'https://readdy.ai/api/search-image?query=360%20degree%20panoramic%20view%20of%20Ancient%20Egypt%20gallery%2C%20Egyptian%20artifacts%20and%20statues%2C%20hieroglyphics%2C%20immersive%20museum%20experience%2C%20cultural%20displays%2C%20educational%20panels&width=1200&height=600&seq=pano002&orientation=landscape',
      audioGuide: 'Entrez dans le monde de l\'Égypte antique, l\'une des civilisations les plus célèbres d\'Afrique. Cette galerie présente les connexions profondes...',
      highlights: [
        'Sarcophages et momies égyptiens authentiques',
        'Systèmes d\'écriture hiéroglyphique et rouleaux de papyrus',
        'Bijoux pharaoniques et objets cérémoniels',
        'Chronologie interactive des dynasties égyptiennes'
      ]
    },
    {
      id: 'west-africa',
      name: 'Empires d\'Afrique de l\'Ouest',
      description: 'Découvrez les puissants royaumes du Ghana, du Mali et du Songhaï.',
      image: 'https://readdy.ai/api/search-image?query=West%20African%20empire%20museum%20gallery%2C%20traditional%20masks%20and%20sculptures%2C%20gold%20artifacts%2C%20cultural%20heritage%20displays%2C%20museum%20lighting%2C%20educational%20environment%2C%20African%20art%20collection&width=800&height=600&seq=room003&orientation=landscape',
      panorama: 'https://readdy.ai/api/search-image?query=360%20degree%20panoramic%20view%20of%20West%20African%20empire%20gallery%2C%20traditional%20masks%20and%20sculptures%2C%20gold%20artifacts%2C%20immersive%20cultural%20heritage%20displays%2C%20museum%20lighting&width=1200&height=600&seq=pano003&orientation=landscape',
      audioGuide: 'Bienvenue dans la galerie des Empires d\'Afrique de l\'Ouest, où l\'âge d\'or des royaumes africains prend vie à travers de magnifiques artefacts...',
      highlights: [
        'Artefacts en or de l\'Empire du Mali',
        'Masques traditionnels et objets cérémoniels',
        'Cartes des routes commerciales et documents historiques',
        'Réplique des célèbres manuscrits de Tombouctou'
      ]
    },
    {
      id: 'contemporary',
      name: 'Art Africain Contemporain',
      description: 'Découvrez l\'expression artistique africaine moderne et l\'évolution culturelle.',
      image: 'https://readdy.ai/api/search-image?query=Contemporary%20African%20art%20gallery%2C%20modern%20paintings%20and%20sculptures%2C%20artistic%20lighting%2C%20white%20gallery%20walls%2C%20cultural%20diversity%2C%20modern%20museum%20interior%2C%20art%20appreciation&width=800&height=600&seq=room004&orientation=landscape',
      panorama: 'https://readdy.ai/api/search-image?query=360%20degree%20panoramic%20view%20of%20contemporary%20African%20art%20gallery%2C%20modern%20paintings%20and%20sculptures%2C%20artistic%20lighting%2C%20white%20gallery%20walls%2C%20immersive%20art%20experience&width=1200&height=600&seq=pano004&orientation=landscape',
      audioGuide: 'Cette galerie contemporaine célèbre les expressions artistiques vibrantes de l\'Afrique moderne, montrant comment les thèmes traditionnels...',
      highlights: [
        'Œuvres d\'artistes africains contemporains renommés',
        'Installations multimédias et art numérique',
        'Expositions tournantes d\'artistes émergents',
        'Stations de création artistique interactives'
      ]
    },
    {
      id: 'textiles',
      name: 'Patrimoine Textile',
      description: 'Admirez la riche tradition des textiles africains et de l\'artisanat.',
      image: 'https://readdy.ai/api/search-image?query=African%20textile%20museum%20display%2C%20traditional%20fabrics%20and%20weaving%2C%20colorful%20patterns%2C%20cultural%20heritage%2C%20museum%20cases%2C%20educational%20panels%2C%20textile%20art%20collection&width=800&height=600&seq=room005&orientation=landscape',
      panorama: 'https://readdy.ai/api/search-image?query=360%20degree%20panoramic%20view%20of%20African%20textile%20heritage%20gallery%2C%20traditional%20fabrics%20and%20weaving%2C%20colorful%20patterns%2C%20immersive%20cultural%20heritage%20display&width=1200&height=600&seq=pano005&orientation=landscape',
      audioGuide: 'Les textiles africains racontent des histoires d\'identité, de statut et de patrimoine culturel. Chaque motif et couleur porte une signification profonde...',
      highlights: [
        'Tissu Kente traditionnel du Ghana',
        'Tissu de boue (Bogolan) du Mali',
        'Techniques de tissage du coton éthiopien',
        'Zone de démonstration de tissage interactive'
      ]
    },
    {
      id: 'music',
      name: 'Musique et Instruments',
      description: 'Plongez-vous dans les sons et rythmes des traditions musicales africaines.',
      image: 'https://readdy.ai/api/search-image?query=African%20musical%20instruments%20museum%20display%2C%20traditional%20drums%20and%20string%20instruments%2C%20cultural%20heritage%2C%20interactive%20exhibits%2C%20museum%20lighting%2C%20educational%20environment&width=800&height=600&seq=room006&orientation=landscape',
      panorama: 'https://readdy.ai/api/search-image?query=360%20degree%20panoramic%20view%20of%20African%20musical%20instruments%20gallery%2C%20traditional%20drums%20and%20string%20instruments%2C%20immersive%20cultural%20heritage%2C%20interactive%20exhibits&width=1200&height=600&seq=pano006&orientation=landscape',
      audioGuide: 'La musique est le battement de cœur de la culture africaine. Cette galerie présente des instruments qui ont façonné les traditions musicales...',
      highlights: [
        'Djembés traditionnels et tambours parlants',
        'Instruments à cordes comme la kora et le mbira',
        'Stations musicales interactives',
        'Échantillons audio de musique africaine traditionnelle'
      ]
    }
  ];

  const currentRoom = rooms.find(room => room.id === selectedRoom) || rooms[0];

  const open360View = () => {
    setIs360ViewOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const close360View = () => {
    setIs360ViewOpen(false);
    document.body.style.overflow = 'unset';
  };

  const openAudioGuide = () => {
    setIsAudioGuideOpen(true);
    setIsPlaying(false);
    setAudioProgress(0);
    document.body.style.overflow = 'hidden';
  };

  const closeAudioGuide = () => {
    setIsAudioGuideOpen(false);
    setIsPlaying(false);
    setAudioProgress(0);
    document.body.style.overflow = 'unset';
  };

  const openRoomInfo = () => {
    setIsRoomInfoOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeRoomInfo = () => {
    setIsRoomInfoOpen(false);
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
      }, 150);
    }
  };

  const shareRoom = () => {
    const shareData = {
      title: `Virtual Tour - ${currentRoom.name}`,
      text: `Explore the ${currentRoom.name} at the Museum of Black Civilizations`,
      url: `${window.location.origin}/virtual-tour?room=${currentRoom.id}`
    };
    
    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('Room link copied to clipboard!');
    }
  };

  const openMultimediaExperience = () => {
    setIsMultimediaOpen(true);
    setCurrentMediaType('video');
    setIsPlaying(false);
    setVideoProgress(0);
    setAudioProgress(0);
    document.body.style.overflow = 'hidden';
  };

  const closeMultimediaExperience = () => {
    setIsMultimediaOpen(false);
    setIsPlaying(false);
    setVideoProgress(0);
    setAudioProgress(0);
    document.body.style.overflow = 'unset';
  };

  const toggleMediaPlayback = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        if (currentMediaType === 'video') {
          setVideoProgress(prev => {
            if (prev >= 100) {
              clearInterval(interval);
              setIsPlaying(false);
              return 100;
            }
            return prev + 1;
          });
        } else {
          setAudioProgress(prev => {
            if (prev >= 100) {
              clearInterval(interval);
              setIsPlaying(false);
              return 100;
            }
            return prev + 1;
          });
        }
      }, 180);
    }
  };

  const openVRModal = (roomId: string) => {
    setCurrentVRRoom(roomId);
    setIsVRModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVRModal = () => {
    setIsVRModalOpen(false);
    setCurrentVRRoom(null);
    document.body.style.overflow = 'unset';
  };

  const startVRExperience = () => {
    // Check if WebXR is supported
    if (navigator.xr) {
      navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
        if (supported) {
          // Start VR session
          alert('Starting VR experience... Please put on your VR headset.');
        } else {
          alert('VR is not supported on this device. Please use a VR-compatible browser or device.');
        }
      });
    } else {
      // Fallback for devices without WebXR
      alert('VR experience starting... For the best experience, use a VR headset or VR-compatible device.');
    }
  };

  const shareVRExperience = () => {
    const vrRoom = rooms.find(r => r.id === currentVRRoom);
    if (vrRoom) {
      const shareData = {
        title: `VR Experience - ${vrRoom.name}`,
        text: `Experience ${vrRoom.name} in Virtual Reality at the Museum of Black Civilizations`,
        url: `${window.location.origin}/virtual-tour?room=${vrRoom.id}&mode=vr`
      };
      
      if (navigator.share) {
        navigator.share(shareData);
      } else {
        navigator.clipboard.writeText(shareData.url);
        alert('VR experience link copied to clipboard!');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('virtual_tour.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            {t('virtual_tour.subtitle')}
          </p>
        </div>
      </section>

      {/* Virtual Tour Interface */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Room Navigation */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{t('virtual_tour.gallery_rooms')}</h3>
              <div className="space-y-3">
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room.id)}
                    className={`w-full text-left p-4 rounded-lg transition-colors duration-200 cursor-pointer ${
                      selectedRoom === room.id
                        ? 'bg-amber-100 border-2 border-amber-500 text-amber-800'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent text-gray-700'
                    }`}
                  >
                    <div className="font-medium">{room.name}</div>
                    <div className="text-sm opacity-75 mt-1">{room.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Virtual Tour Viewer */}
            <div className="lg:col-span-3">
              <div className="bg-black rounded-xl overflow-hidden shadow-2xl">
                <div className="relative">
                  <img 
                    src={currentRoom.image}
                    alt={currentRoom.name}
                    className="w-full h-96 lg:h-[600px] object-cover"
                  />
                  
                  {/* Tour Controls Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent">
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentRoom.name}</h2>
                        <p className="text-gray-700 mb-4">{currentRoom.description}</p>
                        
                        <div className="flex flex-wrap gap-3">
                          <button 
                            onClick={() => setIs360ViewOpen(true)}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 text-sm rounded-md"
                          >
                            <i className="ri-fullscreen-line mr-2"></i>
                            {t('virtual_tour.view_360')}
                          </button>
                          <button 
                            onClick={() => setIsAudioGuideOpen(true)}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-3 py-1.5 text-sm rounded-md"
                          >
                            <i className="ri-volume-up-line mr-2"></i>
                            {t('virtual_tour.audio_guide')}
                          </button>
                          <button 
                            onClick={() => setIsRoomInfoOpen(true)}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-3 py-1.5 text-sm rounded-md"
                          >
                            <i className="ri-information-line mr-2"></i>
                            {t('virtual_tour.room_info')}
                          </button>
                          <button 
                            onClick={() => openVRModal(selectedRoom)}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-white px-4 py-2 text-sm rounded-md"
                          >
                            <i className="ri-vr-box-line mr-2"></i>
                            {t('virtual_tour.view_in_vr')}
                          </button>
                          <button 
                            onClick={() => {
                              const shareData = {
                                title: `Visite Virtuelle - ${currentRoom.name}`,
                                text: `Explorez ${currentRoom.name} au Musée des Civilisations Noires`,
                                url: `${window.location.origin}/virtual-tour?room=${currentRoom.id}`
                              };
                              
                              if (navigator.share) {
                                navigator.share(shareData);
                              } else {
                                navigator.clipboard.writeText(shareData.url);
                                alert('Lien de la salle copié dans le presse-papiers !');
                              }
                            }}
                            className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer text-gray-600 hover:text-amber-600 px-3 py-1.5 text-sm rounded-md"
                          >
                            <i className="ri-share-line mr-2"></i>
                            {t('virtual_tour.share')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Hotspots */}
                  <div className="absolute top-1/2 left-8 transform -translate-y-1/2">
                    <button className="w-12 h-12 flex items-center justify-center bg-white/80 hover:bg-white rounded-full shadow-lg transition-colors duration-200 cursor-pointer">
                      <i className="ri-arrow-left-line text-xl text-gray-700"></i>
                    </button>
                  </div>
                  <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                    <button className="w-12 h-12 flex items-center justify-center bg-white/80 hover:bg-white rounded-full shadow-lg transition-colors duration-200 cursor-pointer">
                      <i className="ri-arrow-right-line text-xl text-gray-700"></i>
                    </button>
                  </div>

                  {/* Interactive Hotspots */}
                  <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                    <button 
                      onClick={() => setIsRoomInfoOpen(true)}
                      className="w-8 h-8 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-colors duration-200 animate-pulse cursor-pointer"
                    >
                      <i className="ri-information-line text-white text-sm"></i>
                    </button>
                  </div>
                  <div className="absolute top-2/3 right-1/4 transform translate-x-1/2 -translate-y-1/2">
                    <button 
                      onClick={() => setIsMultimediaOpen(true)}
                      className="w-10 h-10 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-colors duration-200 animate-pulse cursor-pointer"
                    >
                      <i className="ri-play-circle-line text-white"></i>
                    </button>
                  </div>
                </div>
              </div>

              {/* Tour Features */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                    <i className="ri-360-line text-2xl text-amber-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{t('virtual_tour.experience_360')}</h3>
                  <p className="text-sm text-gray-600">Vues panoramiques immersives de chaque galerie</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                    <i className="ri-headphone-line text-2xl text-amber-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{t('virtual_tour.audio_guides')}</h3>
                  <p className="text-sm text-gray-600">Narration d'experts en plusieurs langues</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                    <i className="ri-smartphone-line text-2xl text-amber-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{t('virtual_tour.mobile_friendly')}</h3>
                  <p className="text-sm text-gray-600">Optimisé pour tous les appareils et casques VR</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VR Modal */}
      {isVRModalOpen && currentVRRoom && (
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
                    <h2 className="text-xl font-bold text-gray-900">VR Experience</h2>
                    <p className="text-gray-600">{rooms.find(r => r.id === currentVRRoom)?.name}</p>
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
                {/* VR Preview */}
                <div className="relative bg-black rounded-lg overflow-hidden mb-6" style={{ aspectRatio: '16/9' }}>
                  <img
                    src={rooms.find(r => r.id === currentVRRoom)?.panorama}
                    alt="VR Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
                  
                  {/* VR Start Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button 
                      onClick={startVRExperience}
                      className="w-24 h-24 flex items-center justify-center bg-purple-600 hover:bg-purple-700 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
                    >
                      <i className="ri-vr-box-line text-3xl text-white"></i>
                    </button>
                  </div>
                  
                  {/* VR Controls Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/70 rounded-lg p-4">
                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center space-x-4">
                          <div className="text-sm">
                            <p className="font-medium">Immersive VR Experience</p>
                            <p className="text-gray-300">Compatible with VR headsets and mobile devices</p>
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

                  {/* VR Interaction Hotspots */}
                  <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                    <button className="w-6 h-6 flex items-center justify-center bg-purple-400 rounded-full animate-pulse cursor-pointer">
                      <i className="ri-information-line text-white text-sm"></i>
                    </button>
                  </div>
                  <div className="absolute top-1/2 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
                    <button className="w-6 h-6 flex items-center justify-center bg-purple-400 rounded-full animate-pulse cursor-pointer">
                      <i className="ri-play-circle-line text-white text-sm"></i>
                    </button>
                  </div>
                  <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                    <button className="w-6 h-6 flex items-center justify-center bg-purple-400 rounded-full animate-pulse cursor-pointer">
                      <i className="ri-zoom-in-line text-white text-sm"></i>
                    </button>
                  </div>
                </div>

                {/* VR Experience Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">VR Experience Features</h4>
                    <ul className="space-y-3 text-sm text-gray-700">
                      <li className="flex items-center">
                        <i className="ri-vr-box-line text-purple-600 mr-3"></i>
                        Full 360° immersive environment
                      </li>
                      <li className="flex items-center">
                        <i className="ri-hand-heart-line text-purple-600 mr-3"></i>
                        Hand tracking and gesture controls
                      </li>
                      <li className="flex items-center">
                        <i className="ri-headphone-line text-purple-600 mr-3"></i>
                        Spatial audio narration
                      </li>
                      <li className="flex items-center">
                        <i className="ri-zoom-in-line text-purple-600 mr-3"></i>
                        Interactive artifact examination
                      </li>
                      <li className="flex items-center">
                        <i className="ri-smartphone-line text-purple-600 mr-3"></i>
                        Mobile VR compatibility
                      </li>
                      <li className="flex items-center">
                        <i className="ri-share-line text-purple-600 mr-3"></i>
                        Social VR sharing features
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Room Information</h4>
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-medium text-purple-800 mb-1">
                          {rooms.find(r => r.id === currentVRRoom)?.name}
                        </h5>
                        <p className="text-sm text-gray-700">
                          {rooms.find(r => r.id === currentVRRoom)?.description}
                        </p>
                      </div>
                      
                      <div className="pt-3 border-t border-purple-200">
                        <h6 className="font-medium text-gray-900 mb-2">VR Highlights</h6>
                        <ul className="space-y-1 text-sm text-gray-700">
                          {rooms.find(r => r.id === currentVRRoom)?.highlights.slice(0, 3).map((highlight, index) => (
                            <li key={index} className="flex items-start">
                              <i className="ri-check-line text-purple-600 mr-2 mt-0.5"></i>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* VR Device Compatibility */}
                <div className="mt-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6">
                  <h4 className="font-medium text-gray-900 mb-4">VR Device Compatibility</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg mx-auto mb-2">
                        <i className="ri-vr-box-line text-xl text-purple-600"></i>
                      </div>
                      <p className="text-sm font-medium text-gray-900">Oculus Quest</p>
                      <p className="text-xs text-gray-600">Fully Supported</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg mx-auto mb-2">
                        <i className="ri-smartphone-line text-xl text-purple-600"></i>
                      </div>
                      <p className="text-sm font-medium text-gray-900">Mobile VR</p>
                      <p className="text-xs text-gray-600">iOS & Android</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg mx-auto mb-2">
                        <i className="ri-computer-line text-xl text-purple-600"></i>
                      </div>
                      <p className="text-sm font-medium text-gray-900">PC VR</p>
                      <p className="text-xs text-gray-600">Steam VR</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg mx-auto mb-2">
                        <i className="ri-global-line text-xl text-purple-600"></i>
                      </div>
                      <p className="text-sm font-medium text-gray-900">WebXR</p>
                      <p className="text-xs text-gray-600">Browser Based</p>
                    </div>
                  </div>
                </div>

                {/* VR Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-gray-200">
                  <button 
                    onClick={startVRExperience}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md flex-1"
                  >
                    <i className="ri-vr-box-line mr-2"></i>
                    Start VR Experience
                  </button>
                  <button 
                    onClick={() => {
                      closeVRModal();
                      open360View();
                    }}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-6 py-3 rounded-md flex-1"
                  >
                    <i className="ri-360-line mr-2"></i>
                    360° Preview
                  </button>
                  <button 
                    onClick={shareVRExperience}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer text-gray-600 hover:text-purple-600 px-6 py-3 rounded-md"
                  >
                    <i className="ri-share-line mr-2"></i>
                    Share VR
                  </button>
                </div>

                {/* VR Instructions */}
                <div className="mt-6 bg-amber-50 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 flex items-center justify-center bg-amber-100 rounded-full mr-3 mt-0.5">
                      <i className="ri-information-line text-amber-600 text-sm"></i>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900 text-sm mb-1">Getting Started with VR</h5>
                      <ul className="text-xs text-gray-700 space-y-1">
                        <li>• Ensure your VR headset is connected and calibrated</li>
                        <li>• For mobile VR, insert your phone into a VR headset</li>
                        <li>• Use headphones for the best spatial audio experience</li>
                        <li>• Look around and use hand gestures to interact with objects</li>
                        <li>• Click on highlighted areas to access detailed information</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 360° View Modal */}
      {is360ViewOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-90" onClick={close360View}></div>
            
            <div className="inline-block w-full max-w-7xl my-8 overflow-hidden text-left align-middle transition-all transform bg-black shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 bg-black text-white">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-600 rounded-full mr-4">
                    <i className="ri-360-line text-2xl text-white"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">360° Virtual Tour</h2>
                    <p className="text-gray-300">{currentRoom.name}</p>
                  </div>
                </div>
                <button
                  onClick={close360View}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* 360° Viewer */}
              <div className="relative bg-black" style={{ height: '70vh' }}>
                <img
                  src={currentRoom.panorama}
                  alt={`360° view of ${currentRoom.name}`}
                  className="w-full h-full object-cover"
                />
                
                {/* 360° Controls Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 flex items-center justify-center bg-white/20 rounded-full mb-4 mx-auto animate-pulse">
                      <i className="ri-drag-move-line"></i>
                    </div>
                    <p className="text-lg font-medium mb-2">Drag to explore 360°</p>
                    <p className="text-sm text-gray-300">Use mouse or touch to navigate around the room</p>
                  </div>
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center space-x-4 bg-black/50 rounded-full px-6 py-3">
                    <button className="w-10 h-10 flex items-center justify-center text-white hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                      <i className="ri-arrow-left-line text-xl"></i>
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center text-white hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                      <i className="ri-zoom-in-line text-xl"></i>
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center text-white hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                      <i className="ri-zoom-out-line text-xl"></i>
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center text-white hover:text-amber-400 transition-colors duration-200 cursor-pointer">
                      <i className="ri-arrow-right-line text-xl"></i>
                    </button>
                  </div>
                </div>

                {/* Room Hotspots */}
                <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                  <button className="w-10 h-10 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-colors duration-200 animate-pulse cursor-pointer">
                    <i className="ri-information-line text-white"></i>
                  </button>
                </div>
                <div className="absolute top-1/2 right-1/3 transform translate-x-1/2 -translate-y-1/2">
                  <button className="w-10 h-10 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-colors duration-200 animate-pulse cursor-pointer">
                    <i className="ri-play-circle-line text-white"></i>
                  </button>
                </div>
              </div>

              {/* 360° Info Panel */}
              <div className="p-6 bg-gray-900 text-white">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold mb-2">{currentRoom.name}</h3>
                    <p className="text-gray-300 mb-4">{currentRoom.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        onClick={openAudioGuide}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-sm rounded-md"
                      >
                        <i className="ri-headphone-line mr-2"></i>
                        Audio Guide
                      </button>
                      <button 
                        onClick={openRoomInfo}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-600 text-gray-300 hover:bg-gray-600 hover:text-white px-4 py-2 text-sm rounded-md"
                      >
                        <i className="ri-information-line mr-2"></i>
                        Details
                      </button>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-400 mb-2">VR Compatible</div>
                    <button className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-white px-4 py-2 text-sm rounded-md">
                      <i className="ri-vr-box-line mr-2"></i>
                      View in VR
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Multimedia Experience Modal */}
      {isMultimediaOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-90" onClick={closeMultimediaExperience}></div>
            
            <div className="inline-block w-full max-w-5xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-play-circle-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Multimedia Experience</h2>
                    <p className="text-gray-600">{currentRoom.name}</p>
                  </div>
                </div>
                <button
                  onClick={closeMultimediaExperience}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Media Type Selector */}
              <div className="px-6 pt-4">
                <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setCurrentMediaType('video')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer ${
                      currentMediaType === 'video'
                        ? 'bg-white text-amber-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <i className="ri-video-line mr-2"></i>
                    Documentary Video
                  </button>
                  <button
                    onClick={() => setCurrentMediaType('audio')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer ${
                      currentMediaType === 'audio'
                        ? 'bg-white text-amber-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <i className="ri-headphone-line mr-2"></i>
                    Expert Commentary
                  </button>
                  <button
                    onClick={() => setCurrentMediaType('interactive')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer ${
                      currentMediaType === 'interactive'
                        ? 'bg-white text-amber-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <i className="ri-cursor-line mr-2"></i>
                    Interactive Tour
                  </button>
                </div>
              </div>

              {/* Media Content */}
              <div className="p-6">
                {currentMediaType === 'video' && (
                  <div>
                    {/* Video Player */}
                    <div className="relative bg-black rounded-lg overflow-hidden mb-6" style={{ aspectRatio: '16/9' }}>
                      <img
                        src={currentRoom.image}
                        alt={currentRoom.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                        <button 
                          onClick={toggleMediaPlayback}
                          className="w-20 h-20 flex items-center justify-center bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200 cursor-pointer"
                        >
                          <i className={`ri-${isPlaying ? 'pause' : 'play'}-line text-3xl text-gray-800`}></i>
                        </button>
                      </div>
                      
                      {/* Video Progress */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="flex items-center space-x-3 text-white">
                          <span className="text-sm">{Math.floor(videoProgress * 6.2 / 60)}:{String(Math.floor(videoProgress * 6.2 % 60)).padStart(2, '0')}</span>
                          <div className="flex-1 bg-white bg-opacity-30 rounded-full h-1">
                            <div 
                              className="bg-amber-400 h-1 rounded-full transition-all duration-200"
                              style={{ width: `${videoProgress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">6:12</span>
                        </div>
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Documentary: {currentRoom.name}</h3>
                        <p className="text-gray-700 mb-4">
                          Explore the fascinating history and cultural significance of {currentRoom.name.toLowerCase()}. 
                          This documentary features expert interviews, historical reconstructions, and detailed analysis 
                          of the artifacts and their cultural context.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm rounded-full">HD Quality</span>
                          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm rounded-full">Subtitles Available</span>
                          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm rounded-full">6 min duration</span>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-3">Video Features</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Expert historian commentary
                          </li>
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            3D artifact reconstructions
                          </li>
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Historical timeline visualization
                          </li>
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Cultural context explanations
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {currentMediaType === 'audio' && (
                  <div>
                    {/* Audio Player Interface */}
                    <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg p-8 mb-6">
                      <div className="flex items-center mb-6">
                        <img
                          src={currentRoom.image}
                          alt={currentRoom.name}
                          className="w-24 h-24 object-cover rounded-lg mr-6"
                        />
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Commentary</h3>
                          <p className="text-gray-700 mb-1">{currentRoom.name}</p>
                          <p className="text-sm text-gray-600">Narrated by Dr. Amina Kone, Museum Curator</p>
                        </div>
                      </div>

                      {/* Audio Progress */}
                      <div className="mb-6">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>{Math.floor(audioProgress * 4.8 / 60)}:{String(Math.floor(audioProgress * 4.8 % 60)).padStart(2, '0')}</span>
                          <span>4:48</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-amber-600 h-2 rounded-full transition-all duration-200"
                            style={{ width: `${audioProgress}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Audio Controls */}
                      <div className="flex items-center justify-center space-x-4">
                        <button className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-amber-600 transition-colors duration-200 cursor-pointer">
                          <i className="ri-skip-back-line text-xl"></i>
                        </button>
                        <button 
                          onClick={toggleMediaPlayback}
                          className="w-16 h-16 flex items-center justify-center bg-amber-600 text-white rounded-full hover:bg-amber-700 transition-colors duration-200 cursor-pointer"
                        >
                          <i className={`ri-${isPlaying ? 'pause' : 'play'}-line text-2xl`}></i>
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-amber-600 transition-colors duration-200 cursor-pointer">
                          <i className="ri-skip-forward-line text-xl"></i>
                        </button>
                      </div>
                    </div>

                    {/* Audio Content Description */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Commentary Highlights</h4>
                        <div className="space-y-3">
                          <div className="flex items-start">
                            <div className="w-6 h-6 flex items-center justify-center bg-amber-100 rounded-full mr-3 mt-0.5">
                              <span className="text-xs font-medium text-amber-600">1</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">Historical Context</p>
                              <p className="text-sm text-gray-600">Understanding the cultural significance</p>
                            </div>
                          </div>
                          <div className="flex items-start">
                            <div className="w-6 h-6 flex items-center justify-center bg-amber-100 rounded-full mr-3 mt-0.5">
                              <span className="text-xs font-medium text-amber-600">2</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">Artistic Techniques</p>
                              <p className="text-sm text-gray-600">Craftsmanship and materials used</p>
                            </div>
                          </div>
                          <div className="flex items-start">
                            <div className="w-6 h-6 flex items-center justify-center bg-amber-100 rounded-full mr-3 mt-0.5">
                              <span className="text-xs font-medium text-amber-600">3</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">Cultural Impact</p>
                              <p className="text-sm text-gray-600">Influence on modern African culture</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-3">Audio Guide Features</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Professional narration
                          </li>
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Multiple language options
                          </li>
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Downloadable for offline use
                          </li>
                          <li className="flex items-center">
                            <i className="ri-check-line text-amber-600 mr-2"></i>
                            Synchronized with visual tour
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {currentMediaType === 'interactive' && (
                  <div>
                    {/* Interactive Tour Interface */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-6 mb-6">
                      <div className="text-center mb-6">
                        <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                          <i className="ri-cursor-line text-2xl text-amber-600"></i>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Experience</h3>
                        <p className="text-gray-600">Click on hotspots to discover hidden stories and details</p>
                      </div>

                      {/* Interactive Image with Hotspots */}
                      <div className="relative rounded-lg overflow-hidden">
                        <img
                          src={currentRoom.image}
                          alt={currentRoom.name}
                          className="w-full h-80 object-cover"
                        />
                        
                        {/* Interactive Hotspots */}
                        <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                          <button className="w-8 h-8 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-all duration-200 animate-pulse cursor-pointer group">
                            <i className="ri-add-line text-white text-sm"></i>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <div className="bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                                Ancient Artifact
                              </div>
                            </div>
                          </button>
                        </div>
                        
                        <div className="absolute top-1/2 right-1/3 transform translate-x-1/2 -translate-y-1/2">
                          <button className="w-8 h-8 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-all duration-200 animate-pulse cursor-pointer group">
                            <i className="ri-add-line text-white text-sm"></i>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <div className="bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                                Historical Context
                              </div>
                            </div>
                          </button>
                        </div>
                        
                        <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                          <button className="w-8 h-8 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full shadow-lg transition-all duration-200 animate-pulse cursor-pointer group">
                            <i className="ri-add-line text-white text-sm"></i>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <div className="bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                                Cultural Significance
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Features */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                        <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mb-3">
                          <i className="ri-search-line text-amber-600"></i>
                        </div>
                        <h4 className="font-medium text-gray-900 mb-2">Zoom & Explore</h4>
                        <p className="text-sm text-gray-600">Get up close with high-resolution artifact details</p>
                      </div>
                      
                      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                        <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mb-3">
                          <i className="ri-information-line text-amber-600"></i>
                        </div>
                        <h4 className="font-medium text-gray-900 mb-2">Rich Information</h4>
                        <p className="text-sm text-gray-600">Access detailed descriptions and historical data</p>
                      </div>
                      
                      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                        <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full mb-3">
                          <i className="ri-share-line text-amber-600"></i>
                        </div>
                        <h4 className="font-medium text-gray-900 mb-2">Share Discoveries</h4>
                        <p className="text-sm text-gray-600">Share interesting findings with friends and family</p>
                      </div>
                    </div>
                  </div>
                )}
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-gray-200">
                  <button 
                    onClick={open360View}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md flex-1"
                  >
                    <i className="ri-360-line mr-2"></i>
                    View in 360°
                  </button>
                  <button 
                    onClick={() => {
                      closeMultimediaExperience();
                      openAudioGuide();
                    }}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-6 py-3 rounded-md flex-1"
                  >
                    <i className="ri-headphone-line mr-2"></i>
                    Audio Guide
                  </button>
                  <button 
                    onClick={() => {
                      const shareData = {
                        title: `Multimedia Experience - ${currentRoom.name}`,
                        text: `Explore the multimedia experience of ${currentRoom.name} at the Museum of Black Civilizations`,
                        url: `${window.location.origin}/virtual-tour?room=${currentRoom.id}&media=${currentMediaType}`
                      };
                      
                      if (navigator.share) {
                        navigator.share(shareData);
                      } else {
                        navigator.clipboard.writeText(shareData.url);
                        alert('Experience link copied to clipboard!');
                      }
                    }}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer text-gray-600 hover:text-amber-600 px-6 py-3 rounded-md"
                  >
                    <i className="ri-share-line mr-2"></i>
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Audio Guide Modal */}
      {isAudioGuideOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeAudioGuide}></div>
            
            <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-headphone-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Audio Guide</h2>
                    <p className="text-gray-600">{currentRoom.name}</p>
                  </div>
                </div>
                <button
                  onClick={closeAudioGuide}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Audio Player */}
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <img
                    src={currentRoom.image}
                    alt={currentRoom.name}
                    className="w-20 h-20 object-cover rounded-lg mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{currentRoom.name}</h3>
                    <p className="text-gray-600">Virtual Tour Audio Guide</p>
                    <p className="text-sm text-gray-500">Duration: 4:30</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>{Math.floor(audioProgress * 4.5 / 60)}:{String(Math.floor(audioProgress * 4.5 % 60)).padStart(2, '0')}</span>
                    <span>4:30</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-amber-600 h-2 rounded-full transition-all duration-200"
                      style={{ width: `${audioProgress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4 mb-6">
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

                {/* Audio Content */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Audio Guide Transcript</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {currentRoom.audioGuide}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Room Info Modal */}
      {isRoomInfoOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeRoomInfo}></div>
            
            <div className="inline-block w-full max-w-3xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-information-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Room Information</h2>
                    <p className="text-gray-600">{currentRoom.name}</p>
                  </div>
                </div>
                <button
                  onClick={closeRoomInfo}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Room Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={currentRoom.image}
                      alt={currentRoom.name}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{currentRoom.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{currentRoom.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Room Highlights</h4>
                    <ul className="space-y-3">
                      {currentRoom.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start">
                          <i className="ri-check-line text-amber-600 mr-3 mt-0.5"></i>
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                      <h5 className="font-medium text-amber-800 mb-2">Virtual Tour Features</h5>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center text-amber-700">
                          <i className="ri-360-line mr-2"></i>
                          360° View
                        </div>
                        <div className="flex items-center text-amber-700">
                          <i className="ri-headphone-line mr-2"></i>
                          Audio Guide
                        </div>
                        <div className="flex items-center text-amber-700">
                          <i className="ri-zoom-in-line mr-2"></i>
                          Zoom Controls
                        </div>
                        <div className="flex items-center text-amber-700">
                          <i className="ri-smartphone-line mr-2"></i>
                          Mobile Ready
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            {t('virtual_tour.ready_to_visit')}
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Découvrez toute la magie de nos collections avec une visite physique du musée
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              <i className="ri-calendar-line mr-2"></i>
              {t('virtual_tour.book_your_visit')}
            </Button>
            <Button variant="outline" size="lg">
              <i className="ri-map-pin-line mr-2"></i>
              {t('virtual_tour.get_directions')}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

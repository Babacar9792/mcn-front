
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function About() {
  const { t } = useTranslation();
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [selectedMembershipTier, setSelectedMembershipTier] = useState('individual');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const membershipTiers = [
    {
      id: 'individual',
      name: 'Individual Membership',
      price: '$50/year',
      benefits: [
        'Free unlimited museum admission',
        'Priority booking for exhibitions',
        'Monthly newsletter with exclusive content',
        '10% discount in museum shop',
        'Access to members-only events'
      ]
    },
    {
      id: 'family',
      name: 'Family Membership',
      price: '$85/year',
      benefits: [
        'Free admission for up to 4 family members',
        'Priority booking for exhibitions',
        'Monthly newsletter with exclusive content',
        '15% discount in museum shop',
        'Access to members-only events',
        'Free children\'s workshop participation'
      ]
    },
    {
      id: 'patron',
      name: 'Patron Membership',
      price: '$250/year',
      benefits: [
        'Free unlimited museum admission',
        'VIP access to exhibition openings',
        'Quarterly curator-led private tours',
        '20% discount in museum shop',
        'Access to exclusive patron events',
        'Annual behind-the-scenes tour',
        'Recognition in annual report'
      ]
    }
  ];

  const openMembershipModal = () => {
    setIsMembershipModalOpen(true);
    setSubmitSuccess(false);
    document.body.style.overflow = 'hidden';
  };

  const closeMembershipModal = () => {
    setIsMembershipModalOpen(false);
    setSubmitSuccess(false);
    document.body.style.overflow = 'unset';
  };

  const handleMembershipSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const submitData = new URLSearchParams();

    // Add form data
    for (const [key, value] of formData.entries()) {
      submitData.append(key, value.toString());
    }

    try {
      const response = await fetch('https://readdy.ai/api/form/d3i3q154ikgvg63iuaog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: submitData
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setTimeout(() => {
          closeMembershipModal();
        }, 3000);
      } else {
        alert('Submission failed. Please try again.');
      }
    } catch (error) {
      alert('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('about.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('about.mission_title')}</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {t('about.mission_text')}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">50,000+</div>
                  <div className="text-gray-600">Artifacts</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">15</div>
                  <div className="text-gray-600">Galleries</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">500,000+</div>
                  <div className="text-gray-600">Annual Visitors</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">25</div>
                  <div className="text-gray-600">Countries Represented</div>
                </div>
              </div>
            </div>
            <div className="h-96 overflow-hidden rounded-xl">
              <img 
                src="https://readdy.ai/api/search-image?query=Museum%20of%20Black%20Civilizations%20exterior%20building%2C%20modern%20African%20architecture%2C%20cultural%20institution%2C%20Dakar%20Senegal%2C%20grand%20entrance%2C%20visitors%20approaching%2C%20cultural%20heritage%20building%2C%20prestigious%20museum&width=600&height=400&seq=about001&orientation=landscape"
                alt="Museum Building"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="h-96 overflow-hidden rounded-xl">
              <img 
                src="https://readdy.ai/api/search-image?query=Museum%20construction%20and%20development%2C%20African%20cultural%20institution%20building%20process%2C%20architectural%20progress%2C%20cultural%20heritage%20preservation%2C%20museum%20establishment%2C%20historical%20documentation&width=600&height=400&seq=about002&orientation=landscape"
                alt="Museum History"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('about.history_title')}</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {t('about.history_text')}
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                    <i className="ri-calendar-line text-amber-600"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">2018 - Grand Opening</h3>
                    <p className="text-gray-600">Official inauguration with international dignitaries and cultural leaders</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                    <i className="ri-award-line text-amber-600"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">2019 - UNESCO Recognition</h3>
                    <p className="text-gray-600">Recognized as a Category 2 Centre under UNESCO auspices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                    <i className="ri-global-line text-amber-600"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">2020 - Digital Innovation</h3>
                    <p className="text-gray-600">Launch of virtual tours and digital collection access</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('about.values_title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('about.values_text')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-book-open-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Education</h3>
              <p className="text-gray-600">Fostering learning and understanding through innovative educational programs</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-shield-check-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Preservation</h3>
              <p className="text-gray-600">Protecting and conserving African cultural heritage for future generations</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-wheelchair-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-600">Ensuring our collections are accessible to all visitors regardless of ability</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                <i className="ri-earth-line text-2xl text-amber-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cultural Exchange</h3>
              <p className="text-gray-600">Building bridges between cultures and promoting global understanding</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Leadership Team</h2>
            <p className="text-xl text-gray-600">
              Meet the dedicated professionals who guide our mission
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20African%20museum%20director%20portrait%2C%20cultural%20leader%2C%20academic%20professional%2C%20museum%20leadership%2C%20cultural%20heritage%20expert%2C%20formal%20business%20portrait&width=200&height=200&seq=team001&orientation=squarish"
                  alt="Director"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dr. Aminata Diallo</h3>
              <p className="text-amber-600 font-medium mb-3">Museum Director</p>
              <p className="text-gray-600 text-sm">Leading cultural preservation initiatives across Africa with over 20 years of experience</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20African%20museum%20curator%20portrait%2C%20art%20historian%2C%20cultural%20expert%2C%20academic%20professional%2C%20museum%20specialist%2C%20formal%20business%20portrait&width=200&height=200&seq=team002&orientation=squarish"
                  alt="Chief Curator"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Prof. Kwame Asante</h3>
              <p className="text-amber-600 font-medium mb-3">Chief Curator</p>
              <p className="text-gray-600 text-sm">Renowned expert in African art history and cultural anthropology</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20African%20museum%20education%20director%20portrait%2C%20cultural%20educator%2C%20academic%20professional%2C%20museum%20specialist%2C%20formal%20business%20portrait&width=200&height=200&seq=team003&orientation=squarish"
                  alt="Education Director"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dr. Fatou Sow</h3>
              <p className="text-amber-600 font-medium mb-3">Education Director</p>
              <p className="text-gray-600 text-sm">Developing innovative educational programs for diverse audiences</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Support the preservation and celebration of African cultural heritage
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={openMembershipModal}
              className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 text-lg rounded-lg "
            >
              <i className="ri-heart-line mr-2"></i>
              Become a Member
            </button>
            <Button variant="outline" size="lg">
              <i className="ri-hand-coin-line mr-2"></i>
              Make a Donation
            </Button>
          </div>
        </div>
      </section>

      {/* Membership Modal */}
      {isMembershipModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeMembershipModal}></div>
            
            <div className="inline-block w-full max-w-5xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-heart-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Museum Membership</h2>
                    <p className="text-gray-600">Join our community of cultural heritage supporters</p>
                  </div>
                </div>
                <button
                  onClick={closeMembershipModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {submitSuccess ? (
                /* Success Message */
                <div className="p-8 text-center">
                  <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                    <i className="ri-check-line text-2xl text-green-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Membership Application Submitted!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for your interest in becoming a museum member. We'll review your application and contact you within 2-3 business days with membership details and payment instructions.
                  </p>
                  <div className="bg-amber-50 rounded-lg p-4">
                    <h4 className="font-medium text-amber-800 mb-2">What happens next?</h4>
                    <ul className="text-sm text-amber-700 space-y-1 text-left">
                      <li>• You'll receive a confirmation email shortly</li>
                      <li>• Our membership team will process your application</li>
                      <li>• We'll send you membership materials and benefits information</li>
                      <li>• Your membership card will be mailed within 5-7 business days</li>
                    </ul>
                  </div>
                </div>
              ) : (
                /* Membership Form */
                <form onSubmit={handleMembershipSubmit} data-readdy-form id="membership-form">
                  <div className="p-6">
                    {/* Membership Tiers */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Your Membership Level</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {membershipTiers.map((tier) => (
                          <div
                            key={tier.id}
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                              selectedMembershipTier === tier.id
                                ? 'border-amber-500 bg-amber-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => setSelectedMembershipTier(tier.id)}
                          >
                            <div className="flex items-center mb-3">
                              <input
                                type="radio"
                                name="membership_tier"
                                value={tier.id}
                                checked={selectedMembershipTier === tier.id}
                                onChange={() => setSelectedMembershipTier(tier.id)}
                                className="mr-3"
                                required
                              />
                              <div>
                                <h4 className="font-semibold text-gray-900">{tier.name}</h4>
                                <p className="text-amber-600 font-medium">{tier.price}</p>
                              </div>
                            </div>
                            <ul className="space-y-1 text-sm text-gray-600">
                              {tier.benefits.slice(0, 3).map((benefit, index) => (
                                <li key={index} className="flex items-start">
                                  <i className="ri-check-line text-amber-600 mr-1 mt-0.5 flex-shrink-0"></i>
                                  <span>{benefit}</span>
                                </li>
                              ))}
                              {tier.benefits.length > 3 && (
                                <li className="text-amber-600 text-xs">+{tier.benefits.length - 3} more benefits</li>
                              )}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="first_name"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="last_name"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Street address"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          State/Province
                        </label>
                        <input
                          type="text"
                          name="state"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="State/Province"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Country *
                        </label>
                        <input
                          type="text"
                          name="country"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="Country"
                        />
                      </div>
                    </div>

                    {/* Interests and Preferences */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Areas of Interest (Select all that apply)
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                          'Ancient Egyptian Art',
                          'West African Empires',
                          'Contemporary African Art',
                          'Traditional Textiles',
                          'Musical Instruments',
                          'Archaeological Artifacts',
                          'Educational Programs',
                          'Cultural Events'
                        ].map((interest) => (
                          <label key={interest} className="flex items-center">
                            <input
                              type="checkbox"
                              name="interests"
                              value={interest}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700">{interest}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Special Requests or Comments
                      </label>
                      <textarea
                        name="comments"
                        rows={4}
                        maxLength={500}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Any special requests, accessibility needs, or additional comments (max 500 characters)"
                      ></textarea>
                      <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
                    </div>

                    {/* Newsletter Subscription */}
                    <div className="mb-6">
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="newsletter_subscription"
                          value="yes"
                          defaultChecked
                          className="mr-3 mt-1"
                        />
                        <div>
                          <span className="text-sm font-medium text-gray-700">Subscribe to our newsletter</span>
                          <p className="text-xs text-gray-500">Receive updates about exhibitions, events, and museum news</p>
                        </div>
                      </label>
                    </div>

                    {/* Terms and Conditions */}
                    <div className="mb-6">
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="terms_accepted"
                          value="yes"
                          required
                          className="mr-3 mt-1"
                        />
                        <div>
                          <span className="text-sm font-medium text-gray-700">I agree to the terms and conditions *</span>
                          <p className="text-xs text-gray-500">
                            By checking this box, you agree to our membership terms, privacy policy, and communication preferences
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={closeMembershipModal}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md flex-1 sm:flex-none"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <i className="ri-loader-4-line mr-2 animate-spin"></i>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <i className="ri-heart-line mr-2"></i>
                          Submit Membership Application
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

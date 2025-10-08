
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
                    <div className="text-gray-600">{t('about.stats.artifacts')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600 mb-2">15</div>
                    <div className="text-gray-600">{t('about.stats.galleries')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600 mb-2">500,000+</div>
                    <div className="text-gray-600">{t('about.stats.annual_visitors')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600 mb-2">25</div>
                    <div className="text-gray-600">{t('about.stats.countries')}</div>
                  </div>
                </div>
              </div>
              <div className="h-96 overflow-hidden rounded-xl">
                <img
                    src="https://readdy.ai/api/search-image?query=Museum%20of%20Black%20Civilizations%20exterior%20building%2C%20modern%20African%20architecture%2C%20cultural%20institution%2C%20Dakar%20Senegal%2C%20grand%20entrance%2C%20visitors%20approaching%2C%20cultural%20heritage%20building%2C%20prestigious%20museum&width=600&height=400&seq=about001&orientation=landscape"
                    alt={t('about.mission_title')}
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
                    alt={t('about.history_title')}
                    className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 id="history-title" className="text-4xl font-bold text-gray-900 mb-6">{t('about.history_title')}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  {t('about.history_text')}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-calendar-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t('about.timeline.opening_title')}</h3>
                      <p className="text-gray-600">{t('about.timeline.opening_desc')}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-award-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t('about.timeline.unesco_title')}</h3>
                      <p className="text-gray-600">{t('about.timeline.unesco_desc')}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-global-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t('about.timeline.digital_title')}</h3>
                      <p className="text-gray-600">{t('about.timeline.digital_desc')}</p>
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
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values_cards.education_title')}</h3>
                <p className="text-gray-600">{t('about.values_cards.education_desc')}</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                  <i className="ri-shield-check-line text-2xl text-amber-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values_cards.preservation_title')}</h3>
                <p className="text-gray-600">{t('about.values_cards.preservation_desc')}</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                  <i className="ri-wheelchair-line text-2xl text-amber-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values_cards.accessibility_title')}</h3>
                <p className="text-gray-600">{t('about.values_cards.accessibility_desc')}</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-amber-100 rounded-full mx-auto mb-4">
                  <i className="ri-earth-line text-2xl text-amber-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values_cards.exchange_title')}</h3>
                <p className="text-gray-600">{t('about.values_cards.exchange_desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{t('about.team.title')}</h2>
              <p className="text-xl text-gray-600">{t('about.team.subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                  <img
                      src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQtcTR33hEBhMqy4it6kdnv-ytlkgXvvYw7uCTX47NkBo0bXxRDW8K9ttkFHsUl0Yl-NGC_DGyMJKlZtUsprUcpT-pzwwb4bS8GiGyCRksP"
                      alt={t('about.team.director_name')}
                      className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('about.team.director_name')}</h3>
                <p className="text-amber-600 font-medium mb-3">{t('about.team.director_title')}</p>
                <p className="text-gray-600 text-sm">{t('about.team.director_desc')}</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                  <img
                      src="https://readdy.ai/api/search-image?query=Professional%20African%20museum%20curator%20portrait%2C%20art%20historian%2C%20cultural%20expert%2C%20academic%20professional%2C%20museum%20specialist%2C%20formal%20business%20portrait&width=200&height=200&seq=team002&orientation=squarish"
                      alt={t('about.team.curator_name')}
                      className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('about.team.curator_name')}</h3>
                <p className="text-amber-600 font-medium mb-3">{t('about.team.curator_title')}</p>
                <p className="text-gray-600 text-sm">{t('about.team.curator_desc')}</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                  <img
                      src="https://readdy.ai/api/search-image?query=Professional%20African%20museum%20education%20director%20portrait%2C%20cultural%20educator%2C%20academic%20professional%2C%20museum%20specialist%2C%20formal%20business%20portrait&width=200&height=200&seq=team003&orientation=squarish"
                      alt={t('about.team.education_name')}
                      className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('about.team.education_name')}</h3>
                <p className="text-amber-600 font-medium mb-3">{t('about.team.education_title')}</p>
                <p className="text-gray-600 text-sm">{t('about.team.education_desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-amber-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {t('about.cta.title')}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {t('about.cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                  onClick={openMembershipModal}
                  className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 text-lg rounded-lg "
              >
                <i className="ri-heart-line mr-2"></i>
                {t('about.cta.become_member')}
              </button>
              <Button variant="outline" size="lg">
                <i className="ri-hand-coin-line mr-2"></i>
                {t('about.cta.make_donation')}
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
                        <h2 className="text-2xl font-bold text-gray-900">{t('about.membership.modal_title')}</h2>
                        <p className="text-gray-600">{t('about.membership.modal_subtitle')}</p>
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
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('about.membership.success_title')}</h3>
                        <p className="text-gray-600 mb-6">{t('about.membership.success_message')}</p>
                        <div className="bg-amber-50 rounded-lg p-4">
                          <h4 className="font-medium text-amber-800 mb-2">{t('about.membership.success_next_title')}</h4>
                          <ul className="text-sm text-amber-700 space-y-1 text-left">
                            <li>• {t('about.membership.success_step_1')}</li>
                            <li>• {t('about.membership.success_step_2')}</li>
                            <li>• {t('about.membership.success_step_3')}</li>
                            <li>• {t('about.membership.success_step_4')}</li>
                          </ul>
                        </div>
                      </div>
                  ) : (
                      /* Membership Form */
                      <form onSubmit={handleMembershipSubmit} data-readdy-form id="membership-form">
                        <div className="p-6">
                          {/* Membership Tiers */}
                          <div className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('about.membership.choose_level')}</h3>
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
                                            <span>{t(`about.membership.benefits.${benefit}`)}</span>
                                          </li>
                                      ))}
                                      {tier.benefits.length > 3 && (
                                          <li className="text-amber-600 text-xs">{t('about.membership.more_benefits', { count: tier.benefits.length - 3 })}</li>
                                      )}
                                    </ul>
                                  </div>
                              ))}
                            </div>
                          </div>

                          {/* Personal Information */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {['first_name', 'last_name'].map((field) => (
                                <div key={field}>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t(`about.membership.${field}`)} {t('about.membership.required')}
                                  </label>
                                  <input
                                      type="text"
                                      name={field}
                                      required
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                      placeholder={t(`about.membership.placeholder_${field}`)}
                                  />
                                </div>
                            ))}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {['email_address', 'phone_number'].map((field) => (
                                <div key={field}>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t(`about.membership.${field}`)} {field === 'email_address' && t('about.membership.required')}
                                  </label>
                                  <input
                                      type={field === 'email_address' ? 'email' : 'tel'}
                                      name={field}
                                      required={field === 'email_address'}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                      placeholder={t(`about.membership.placeholder_${field}`)}
                                  />
                                </div>
                            ))}
                          </div>

                          {/* Address Information */}
                          <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('about.membership.address')} {t('about.membership.required')}
                            </label>
                            <input
                                type="text"
                                name="address"
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                placeholder={t('about.membership.placeholder_address')}
                            />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            {['city', 'state', 'country'].map((field) => (
                                <div key={field}>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {t(`about.membership.${field}`)} {['city', 'country'].includes(field) && t('about.membership.required')}
                                  </label>
                                  <input
                                      type="text"
                                      name={field}
                                      required={['city', 'country'].includes(field)}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                      placeholder={t(`about.membership.placeholder_${field}`)}
                                  />
                                </div>
                            ))}
                          </div>

                          {/* Interests */}
                          <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('about.membership.interests_title')}
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                              {[
                                'interest_egypt',
                                'interest_west_africa',
                                'interest_contemporary',
                                'interest_textiles',
                                'interest_music',
                                'interest_archaeology',
                                'interest_education',
                                'interest_events'
                              ].map((interest) => (
                                  <label key={interest} className="flex items-center">
                                    <input type="checkbox" name="interests" value={interest} className="mr-2" />
                                    <span className="text-sm text-gray-700">{t(`about.membership.${interest}`)}</span>
                                  </label>
                              ))}
                            </div>
                          </div>

                          {/* Special Requests */}
                          <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('about.membership.special_requests')}
                            </label>
                            <textarea
                                name="comments"
                                rows={4}
                                maxLength={500}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                placeholder={t('about.membership.placeholder_comments')}
                            ></textarea>
                            <p className="text-xs text-gray-500 mt-1">{t('about.membership.max_characters')}</p>
                          </div>

                          {/* Newsletter */}
                          <div className="mb-6">
                            <label className="flex items-start">
                              <input type="checkbox" name="newsletter_subscription" value="yes" defaultChecked className="mr-3 mt-1" />
                              <div>
                                <span className="text-sm font-medium text-gray-700">{t('about.membership.newsletter_label')}</span>
                                <p className="text-xs text-gray-500">{t('about.membership.newsletter_desc')}</p>
                              </div>
                            </label>
                          </div>

                          {/* Terms */}
                          <div className="mb-6">
                            <label className="flex items-start">
                              <input type="checkbox" name="terms_accepted" value="yes" required className="mr-3 mt-1" />
                              <div>
                                <span className="text-sm font-medium text-gray-700">{t('about.membership.terms_label')} {t('about.membership.required')}</span>
                                <p className="text-xs text-gray-500">{t('about.membership.terms_desc')}</p>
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
                            {t('about.membership.cancel')}
                          </button>
                          <button
                              type="submit"
                              disabled={isSubmitting}
                              className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? (
                                <>
                                  <i className="ri-loader-4-line mr-2 animate-spin"></i>
                                  {t('about.membership.submitting')}
                                </>
                            ) : (
                                <>
                                  <i className="ri-heart-line mr-2"></i>
                                  {t('about.membership.submit_application')}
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

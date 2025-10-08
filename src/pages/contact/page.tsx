
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isTicketSubmitting, setIsTicketSubmitting] = useState(false);
  const [ticketSubmitStatus, setTicketSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/submit/contact', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openTicketModal = () => {
    setIsTicketModalOpen(true);
    setTicketSubmitStatus('idle');
    document.body.style.overflow = 'hidden';
  };

  const closeTicketModal = () => {
    setIsTicketModalOpen(false);
    setTicketSubmitStatus('idle');
    document.body.style.overflow = 'unset';
  };

  const handleTicketSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsTicketSubmitting(true);
    setTicketSubmitStatus('idle');
    
    const formData = new FormData(e.currentTarget);
    const data = new URLSearchParams();
    
    formData.forEach((value, key) => {
      data.append(key, value.toString());
    });

    try {
      const response = await fetch('https://readdy.ai/api/form/d3i3om93290jal8ucuig', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: data
      });

      if (response.ok) {
        setTicketSubmitStatus('success');
        setTimeout(() => {
          closeTicketModal();
        }, 3000);
      } else {
        setTicketSubmitStatus('error');
      }
    } catch (error) {
      setTicketSubmitStatus('error');
    } finally {
      setIsTicketSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('contact.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.contact_form')}</h2>
              
              <form id="contact-form" onSubmit={handleSubmit} data-readdy-form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.name')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.email')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.subject')} *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="visit">Visit Information</option>
                    <option value="education">Educational Programs</option>
                    <option value="research">Research Request</option>
                    <option value="media">Media Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.message')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    maxLength={500}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm resize-none"
                    placeholder="Please limit your message to 500 characters"
                  />
                  <div className="text-right text-xs text-gray-500 mt-1">
                    {formData.message.length}/500 characters
                  </div>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting || formData.message.length > 500}
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line mr-2 animate-spin"></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line mr-2"></i>
                      {t('contact.send_message')}
                    </>
                  )}
                </Button>

                {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <i className="ri-check-circle-line text-green-600 mr-2"></i>
                      <span className="text-green-800">Message sent successfully! We'll get back to you soon.</span>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <i className="ri-error-warning-line text-red-600 mr-2"></i>
                      <span className="text-red-800">Failed to send message. Please try again.</span>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Visitor Information */}
            <div className="space-y-8">
              <div className="bg-gray-50 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.visit_info')}</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-map-pin-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{t('contact.address')}</h3>
                      <p className="text-gray-600">Corniche Ouest, near the Grand Theatre<br />Dakar, Senegal</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-phone-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{t('contact.phone')}</h3>
                      <p className="text-gray-600">+221 33 123 45 67</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-mail-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{t('contact.email_label')}</h3>
                      <p className="text-gray-600">info@museumblackcivilizations.org</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full flex-shrink-0">
                      <i className="ri-time-line text-amber-600"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{t('contact.hours')}</h3>
                      <div className="text-gray-600">
                        <p>Tuesday - Sunday: 9:00 AM - 6:00 PM</p>
                        <p>Monday: Closed</p>
                        <p className="text-sm mt-1">Last entry at 5:30 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Admission Prices */}
              <div className="bg-amber-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">{t('contact.admission_prices')}</h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>{t('adult')}</span>
                    <span className="font-medium">{t('currency.adult_price')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{t('student')}</span>
                    <span className="font-medium">{t('currency.student_price')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{t('child')}</span>
                    <span className="font-medium">{t('currency.child_price')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{t('senior')}</span>
                    <span className="font-medium">{t('currency.senior_price')}</span>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button 
                    onClick={openTicketModal}
                    className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-base rounded-lg w-full"
                  >
                    <i className="ri-ticket-line mr-2"></i>Book Tickets Online
                  </button>
                </div>
              </div>

              {/* Map */}
              <div className="bg-gray-100 rounded-xl overflow-hidden h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.8267!2d-17.4677!3d14.6928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQxJzM0LjEiTiAxN8KwMjgnMDMuNyJX!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Museum Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket Booking Modal */}
      {isTicketModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-black bg-opacity-75" onClick={closeTicketModal}></div>
            
            <div className="inline-block w-full max-w-3xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full mr-4">
                    <i className="ri-ticket-line text-2xl text-amber-600"></i>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Book Museum Tickets</h2>
                    <p className="text-gray-600">Musée des Civilisations Noires</p>
                  </div>
                </div>
                <button
                  onClick={closeTicketModal}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {ticketSubmitStatus === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-6">
                      <i className="ri-check-line text-4xl text-green-600"></i>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4">Booking Confirmed!</h3>
                    <p className="text-gray-600 mb-6">
                      Your tickets have been successfully booked. You will receive a confirmation email with your tickets and visit details shortly.
                    </p>
                    <div className="bg-amber-50 rounded-lg p-4 mb-6">
                      <p className="text-sm text-amber-800">
                        <i className="ri-information-line mr-2"></i>
                        Please arrive 15 minutes before your scheduled time and bring a valid ID.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form id="ticket-booking-form" onSubmit={handleTicketSubmit} data-readdy-form>
                    {/* Ticket Selection */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Tickets</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-900">Adult</span>
                            <span className="text-lg font-bold text-amber-600">$15</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">Ages 18-64</p>
                          <div className="flex items-center">
                            <label htmlFor="adultTickets" className="block text-sm font-medium text-gray-700 mr-3">
                              Quantity:
                            </label>
                            <select
                              id="adultTickets"
                              name="adultTickets"
                              className="px-3 py-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                            >
                              {[...Array(11)].map((_, i) => (
                                <option key={i} value={i}>{i}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-900">Student</span>
                            <span className="text-lg font-bold text-amber-600">$10</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">With valid student ID</p>
                          <div className="flex items-center">
                            <label htmlFor="studentTickets" className="block text-sm font-medium text-gray-700 mr-3">
                              Quantity:
                            </label>
                            <select
                              id="studentTickets"
                              name="studentTickets"
                              className="px-3 py-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                            >
                              {[...Array(11)].map((_, i) => (
                                <option key={i} value={i}>{i}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-900">Senior</span>
                            <span className="text-lg font-bold text-amber-600">$12</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">Ages 65+</p>
                          <div className="flex items-center">
                            <label htmlFor="seniorTickets" className="block text-sm font-medium text-gray-700 mr-3">
                              Quantity:
                            </label>
                            <select
                              id="seniorTickets"
                              name="seniorTickets"
                              className="px-3 py-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                            >
                              {[...Array(11)].map((_, i) => (
                                <option key={i} value={i}>{i}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-900">Child</span>
                            <span className="text-lg font-bold text-green-600">Free</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">Under 18</p>
                          <div className="flex items-center">
                            <label htmlFor="childTickets" className="block text-sm font-medium text-gray-700 mr-3">
                              Quantity:
                            </label>
                            <select
                              id="childTickets"
                              name="childTickets"
                              className="px-3 py-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                            >
                              {[...Array(11)].map((_, i) => (
                                <option key={i} value={i}>{i}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Visit Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="visitDate" className="block text-sm font-medium text-gray-700 mb-2">
                          Visit Date *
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
                          Preferred Time *
                        </label>
                        <select
                          id="visitTime"
                          name="visitTime"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm pr-8"
                        >
                          <option value="">Select time</option>
                          <option value="9:00 AM">9:00 AM</option>
                          <option value="10:00 AM">10:00 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="12:00 PM">12:00 PM</option>
                          <option value="1:00 PM">1:00 PM</option>
                          <option value="2:00 PM">2:00 PM</option>
                          <option value="3:00 PM">3:00 PM</option>
                          <option value="4:00 PM">4:00 PM</option>
                          <option value="5:00 PM">5:00 PM</option>
                        </select>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Enter your first name"
                        />
                      </div>

                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Enter your last name"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>

                    {/* Additional Options */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Additional Services (Optional)
                      </label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="audioGuide"
                            value="Audio Guide (+$5)"
                            className="mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                          />
                          <span className="text-sm text-gray-700">Audio Guide (+$5 per person)</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="guidedTour"
                            value="Guided Tour (+$10)"
                            className="mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                          />
                          <span className="text-sm text-gray-700">Guided Tour (+$10 per person)</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="wheelchairAccess"
                            value="Wheelchair Access"
                            className="mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                          />
                          <span className="text-sm text-gray-700">Wheelchair accessibility assistance</span>
                        </label>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div className="mb-6">
                      <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
                        Special Requests or Notes
                      </label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        rows={3}
                        maxLength={500}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm resize-none"
                        placeholder="Any special requests, dietary requirements, or accessibility needs..."
                      ></textarea>
                      <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
                    </div>

                    {/* Terms and Conditions */}
                    <div className="mb-6">
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="agreeTerms"
                          required
                          className="mt-1 mr-3 h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">
                          I agree to the museum's terms and conditions, cancellation policy, and understand that tickets are non-refundable but can be rescheduled up to 24 hours before the visit date. *
                        </span>
                      </label>
                    </div>

                    {/* Submit Status */}
                    {ticketSubmitStatus === 'error' && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-600">
                          There was an error processing your booking. Please try again or contact us directly.
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={isTicketSubmitting}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-md flex-1"
                      >
                        {isTicketSubmitting ? (
                          <>
                            <i className="ri-loader-4-line mr-2 animate-spin"></i>
                            Processing Booking...
                          </>
                        ) : (
                          <>
                            <i className="ri-ticket-check-line mr-2"></i>
                            Complete Booking
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={closeTicketModal}
                        className="inline-flex items-center justify-center font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-md"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

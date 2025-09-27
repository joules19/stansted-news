'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: '',
    message: ''
  });
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSuccessModalOpen(true);

    // Reset form after successful submission
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      projectType: '',
      message: ''
    });
  };

  const closeSuccessModal = () => {
    setIsSuccessModalOpen(false);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stansted-blue-500 to-stansted-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-hero mb-6 max-w-4xl mx-auto text-white">
              Let&apos;s Start Your Publishing Project
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Our friendly team is ready to discuss your publishing needs. With 40 years of expertise,
              we&apos;ll help you find the perfect solution for your project, large or small.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-section mb-8">Send Us a Message</h2>
              <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-aviation-silver-800 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-aviation-silver-300 rounded-lg focus:ring-2 focus:ring-stansted-blue-500 focus:border-stansted-blue-500 outline-none transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-aviation-silver-800 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-aviation-silver-300 rounded-lg focus:ring-2 focus:ring-stansted-blue-500 focus:border-stansted-blue-500 outline-none transition-colors"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-aviation-silver-800 mb-2">
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-aviation-silver-300 rounded-lg focus:ring-2 focus:ring-stansted-blue-500 focus:border-stansted-blue-500 outline-none transition-colors"
                        placeholder="Enter company name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-aviation-silver-800 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-aviation-silver-300 rounded-lg focus:ring-2 focus:ring-stansted-blue-500 focus:border-stansted-blue-500 outline-none transition-colors"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sm font-semibold text-aviation-silver-800 mb-2">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-aviation-silver-300 rounded-lg focus:ring-2 focus:ring-stansted-blue-500 focus:border-stansted-blue-500 outline-none transition-colors"
                    >
                      <option value="">Select project type</option>
                      <option value="magazine">Magazine Publishing</option>
                      <option value="handbook">Handbook/Directory</option>
                      <option value="design">Design Services</option>
                      <option value="print">Print Management</option>
                      <option value="web">Web Integration</option>
                      <option value="other">Other/Multiple Services</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-aviation-silver-800 mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-aviation-silver-300 rounded-lg focus:ring-2 focus:ring-stansted-blue-500 focus:border-stansted-blue-500 outline-none transition-colors"
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                    />
                  </div>

                  <Button type="submit" variant="primary" size="large" className="w-full">
                    Send Message
                  </Button>

                  <p className="text-sm text-aviation-silver-600 text-center">
                    * Required fields. We typically respond within 24 hours.
                  </p>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-section mb-8">Get In Touch</h2>
                <p className="text-lead mb-8">
                  Ready to discuss your publishing project? Our experienced team is here to help
                  you achieve your goals with personalized service and competitive pricing.
                </p>
              </div>

              {/* Team Contacts */}
              <div className="space-y-6">
                <Card>
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src="https://www.stanstednews.com/images/davidWright.jpg"
                        alt="David Wright"
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">David Wright</h3>
                      <p className="text-aviation-silver-600 mb-3">Managing Director</p>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <svg className="w-4 h-4 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                          <a href="tel:+441279714502" className="hover:text-stansted-blue-600 transition-colors">
                            +44 (0)1279 714502
                          </a>
                        </div>
                        <p className="text-sm text-aviation-silver-600">
                          Strategic direction, client relationships, and project oversight
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src="https://www.stanstednews.com/images/kateWoods.jpg"
                        alt="Kate Woods"
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">Kate Woods</h3>
                      <p className="text-aviation-silver-600 mb-3">Production Manager</p>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <svg className="w-4 h-4 text-medical-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                          <a href="tel:+441279714504" className="hover:text-medical-green-600 transition-colors">
                            +44 (0)1279 714504
                          </a>
                        </div>
                        <p className="text-sm text-aviation-silver-600">
                          Production workflows, content accuracy, and quality control
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src="https://www.stanstednews.com/images/chriscarr.jpg"
                        alt="Chris Carr"
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">Chris Carr</h3>
                      <p className="text-aviation-silver-600 mb-3">Designer</p>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <svg className="w-4 h-4 text-publishing-gold-700" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                          </svg>
                          {/* <span className="text-aviation-silver-600">Via main office</span> */}
                        </div>
                        <p className="text-sm text-aviation-silver-600">
                          Creative design, branding, and visual solutions
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Office Information */}
              <Card className="bg-aviation-silver-50">
                <h3 className="text-lg font-semibold mb-4">Office Location</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <strong>Stansted News Limited</strong><br />
                      Bishop&apos;s Stortford<br />
                      Hertfordshire, United Kingdom
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                    </svg>
                    <span>Modern open-plan offices</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z" />
                    </svg>
                    <span>Dedicated parking available</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Close to town center and railway station</span>
                  </div>
                </div>
              </Card>

              {/* Business Information */}
              <Card className="bg-publishing-gold-50 border-publishing-gold-200">
                <h3 className="text-lg font-semibold mb-4 text-publishing-gold-800">Business Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Founded:</span>
                    <span>1984 (40 years)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Specialization:</span>
                    <span>Aerospace & Medical</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Services:</span>
                    <span>Full-service publishing</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Domain Services:</span>
                    <span>Nominet Tag Holder</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Why Choose Stansted News Limited?</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Four decades of experience delivering exceptional results for clients large and small.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-stansted-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Fast Response</h3>
              <p className="text-body">We work quickly and efficiently, typically responding to inquiries within 24 hours.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Competitive Pricing</h3>
              <p className="text-body">London-quality service without London prices - exceptional value for your investment.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-publishing-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-publishing-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Friendly Team</h3>
              <p className="text-body">Personal service from experienced professionals who care about your success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <Modal isOpen={isSuccessModalOpen} onClose={closeSuccessModal} className="max-w-lg">
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <h3 className="text-2xl font-semibold text-aviation-silver-800 mb-4">
            Thank You for Your Inquiry!
          </h3>

          <p className="text-aviation-silver-600 mb-6 leading-relaxed">
            We've received your message and our team will review it promptly.
            You can expect to hear back from us within <strong>24 hours</strong>.
          </p>

          <div className="bg-stansted-blue-50 border border-stansted-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-stansted-blue-800">
              <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              For urgent inquiries, please call us directly at +44 (0)1279 714502
            </p>
          </div>

          <Button
            onClick={closeSuccessModal}
            variant="primary"
            className="w-full bg-stansted-blue-600 hover:bg-stansted-blue-700 text-white"
          >
            Continue Browsing
          </Button>
        </div>
      </Modal>
    </>
  );
}
import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stansted-blue-500 to-stansted-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-hero mb-6 max-w-4xl mx-auto text-white">
              Complete Publishing & Design Solutions
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              From simple page layouts to full-service publishing, we provide comprehensive 
              solutions tailored to your needs. Specializing in aerospace and medical sectors 
              with 40 years of proven expertise.
            </p>
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Discuss Your Project
            </Button>
          </div>
        </div>
      </section>

      {/* Publishing Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4 text-stansted-blue-800">Publishing Services</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Complete publishing solutions from concept to distribution, backed by four decades 
              of industry expertise and specialized knowledge in aerospace and medical sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Editorial & Journalism</h3>
              <p className="text-body">Professional editorial services including content creation, copywriting, and journalistic research for industry publications.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Feature Planning</h3>
              <p className="text-body">Strategic content planning and editorial calendars to ensure your publication delivers consistent, engaging content to your audience.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Advertising Sales</h3>
              <p className="text-body">Comprehensive advertising sales support including campaign development, client relations, and revenue optimization strategies.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Subscription Marketing</h3>
              <p className="text-body">Targeted subscription campaigns and reader acquisition strategies to grow and maintain your publication&apos;s circulation.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Mailing List Management</h3>
              <p className="text-body">Professional database management, list segmentation, and targeted communication to maximize reader engagement.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Web Integration</h3>
              <p className="text-body">Digital publishing solutions including interactive page-turners, searchable archives, and seamless web-to-print workflows.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Design Services */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4 text-medical-green-700">Design Services</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Creative design solutions that combine aesthetic excellence with functional design, 
              specializing in aerospace promotional materials and medical sector publications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <div className="w-12 h-12 bg-medical-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Branding & Identity</h3>
              <p className="text-body">Complete brand development including logo design, visual identity systems, and brand guidelines for consistent application.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-medical-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Page Layout</h3>
              <p className="text-body">Professional layout design for magazines, handbooks, and reports with focus on readability and visual hierarchy.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-medical-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Illustration</h3>
              <p className="text-body">Custom illustrations, infographics, and technical drawings tailored to your industry and communication needs.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-medical-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Photography</h3>
              <p className="text-body">Professional photography services including corporate, product, and editorial photography for publications and marketing materials.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-medical-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Promotional Materials</h3>
              <p className="text-body">Eye-catching promotional materials including brochures, flyers, advertisements, and marketing collateral for aerospace and medical sectors.</p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-medical-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Exhibition Graphics</h3>
              <p className="text-body">Complete exhibition solutions including pop-up stands, banners, signage, and full exhibition concept development.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Print Management */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4 text-publishing-gold-700">Print Management & Production</h2>
            <p className="text-lead max-w-3xl mx-auto">
              End-to-end production oversight ensuring quality, timelines, and cost-effectiveness 
              from digital file to finished publication.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-publishing-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-publishing-gold-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Complete Production Oversight</h3>
                    <p className="text-body">From pre-press to delivery, we manage every aspect of the production process to ensure quality and timely delivery.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-publishing-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-publishing-gold-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Quality Control</h3>
                    <p className="text-body">Rigorous quality checks at every stage ensure your publications meet the highest standards before distribution.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-publishing-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-publishing-gold-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Cost Optimization</h3>
                    <p className="text-body">Leveraging our industry relationships and expertise to deliver cost-effective solutions without compromising quality.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-publishing-gold-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-publishing-gold-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Distribution Coordination</h3>
                    <p className="text-body">Comprehensive distribution management including mailing, subscription fulfillment, and logistics coordination.</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-gradient-to-br from-publishing-gold-50 to-publishing-gold-100 border-publishing-gold-200">
              <h3 className="text-xl font-semibold mb-6 text-publishing-gold-800">Production Capabilities</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-publishing-gold-200">
                  <span className="font-medium">Magazines & Journals</span>
                  <span className="text-publishing-gold-700">✓</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-publishing-gold-200">
                  <span className="font-medium">Handbooks & Directories</span>
                  <span className="text-publishing-gold-700">✓</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-publishing-gold-200">
                  <span className="font-medium">Corporate Publications</span>
                  <span className="text-publishing-gold-700">✓</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-publishing-gold-200">
                  <span className="font-medium">Marketing Materials</span>
                  <span className="text-publishing-gold-700">✓</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-publishing-gold-200">
                  <span className="font-medium">Digital Publications</span>
                  <span className="text-publishing-gold-700">✓</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Web-to-Print Solutions</span>
                  <span className="text-publishing-gold-700">✓</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Specialized Sectors */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Industry Specializations</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Four decades of specialized expertise serving the unique needs of aerospace and medical sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-stansted-blue-50 to-stansted-blue-100 border-stansted-blue-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-stansted-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-stansted-blue-800">Aerospace Sector</h3>
              </div>
              <div className="space-y-4">
                <p className="text-body">Comprehensive publishing and design services for the business aviation industry, including:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-stansted-blue-500 rounded-full"></span>
                    <span>Industry magazines and journals</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-stansted-blue-500 rounded-full"></span>
                    <span>Technical handbooks and directories</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-stansted-blue-500 rounded-full"></span>
                    <span>Promotional materials for aviation companies</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-stansted-blue-500 rounded-full"></span>
                    <span>Exhibition graphics and trade show materials</span>
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-medical-green-50 to-medical-green-100 border-medical-green-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-medical-green-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-medical-green-800">Medical Sector</h3>
              </div>
              <div className="space-y-4">
                <p className="text-body">Specialized publishing services for healthcare and medical professionals, including:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-medical-green-500 rounded-full"></span>
                    <span>Medical journals and publications</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-medical-green-500 rounded-full"></span>
                    <span>Radiography and radiology materials</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-medical-green-500 rounded-full"></span>
                    <span>Neonatal and pediatric publications</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-medical-green-500 rounded-full"></span>
                    <span>Medical device advertising and promotion</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-stansted-blue-600 to-stansted-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section mb-6 text-white">Ready to Discuss Your Project?</h2>
          <p className="text-xl mb-8 opacity-90">
            From simple page layouts to comprehensive publishing solutions, our friendly team 
            is ready to help you achieve your goals with 40 years of expertise behind every project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Get Your Quote
            </Button>
            <Button href="/portfolio" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
              See Our Work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
import React from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stansted-blue-500 to-stansted-blue-700 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6">
              <span className="inline-block bg-publishing-gold-500 text-aviation-silver-900 px-4 py-2 rounded-full text-sm font-semibold">
                Celebrating 40 Years of Excellence • 1984-2024
              </span>
            </div>
            <h1 className="text-hero mb-6 max-w-4xl mx-auto text-white">
              From Scalpel and Cow Gum to Fully Digital Editions
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Four decades of publishing expertise in aerospace and medical sectors. 
              We deliver London-quality service without London prices, building lasting partnerships 
              from simple page layouts to full-service publishing solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
                Start Your Project
              </Button>
              <Button href="/about" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
                Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Complete Publishing Solutions</h2>
            <p className="text-lead max-w-3xl mx-auto">
              From editorial and design to print management and web integration, 
              we provide comprehensive services for both small and large clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-16 h-16 bg-stansted-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-subsection mb-4">Publishing Services</h3>
              <p className="text-body">Editorial, journalism, feature planning, advertising sales, subscription marketing, and mailing list management.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <h3 className="text-subsection mb-4">Design Services</h3>
              <p className="text-body">Branding, page layout, illustration, photography, promotional materials, and exhibition graphics.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-publishing-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-publishing-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-subsection mb-4">Print Management</h3>
              <p className="text-body">Complete production oversight, web integration, and efficient solutions for both short-term and long-term projects.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Publications Showcase */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Our Publications</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Specialized expertise in aerospace and medical sectors with flagship titles 
              serving professional communities worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <h3 className="font-semibold text-lg mb-2 text-stansted-blue-600">European Business Air News</h3>
              <p className="text-sm text-aviation-silver-600 mb-4">Flagship aerospace title • 12 issues/year</p>
              <p className="text-body">Leading publication for the business aviation industry across Europe, Russia, Middle East and Africa.</p>
            </Card>

            <Card>
              <h3 className="font-semibold text-lg mb-2 text-medical-green-600">RAD Magazine</h3>
              <p className="text-sm text-aviation-silver-600 mb-4">Medical sector • Monthly UK publication</p>
              <p className="text-body">Professional journal for radiography and radiology professionals with 20-year partnership.</p>
            </Card>

            <Card>
              <h3 className="font-semibold text-lg mb-2 text-stansted-blue-600">Business Aviation Handbooks</h3>
              <p className="text-sm text-aviation-silver-600 mb-4">Reference guides • Annual editions</p>
              <p className="text-body">Comprehensive directories including Global Business Jet Yearbook and regional handbooks.</p>
            </Card>

            <Card>
              <h3 className="font-semibold text-lg mb-2 text-medical-green-600">Infant Journal</h3>
              <p className="text-sm text-aviation-silver-600 mb-4">Specialized medical • Neonatal focus</p>
              <p className="text-body">Professional journal serving the neonatal and pediatric medical community.</p>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button href="/publications" variant="primary">
              View All Publications
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-stansted-blue-600 to-stansted-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section mb-6 text-white">Ready to Start Your Publishing Project?</h2>
          <p className="text-xl mb-8 opacity-90">
            Call our friendly team to discuss how our 40 years of expertise can help bring your publication to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Get In Touch
            </Button>
            <Button href="/portfolio" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
              View Our Work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

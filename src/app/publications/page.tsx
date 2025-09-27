'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Publication {
  id: number;
  title: string;
  category: string;
  type: string;
  frequency: string;
  description: string;
  longDescription: string;
  audience: string;
  circulation: string;
  established: string;
  features: string[];
  coverImage: string;
  samplePages: string[];
  testimonial: {
    quote: string;
    author: string;
    company: string;
  };
}

export default function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);

  const categories = [
    { id: 'all', name: 'All Publications' },
    { id: 'aerospace', name: 'Aerospace' },
    { id: 'medical', name: 'Medical' },
    { id: 'handbooks', name: 'Handbooks' }
  ];

  const publications = [
    {
      id: 1,
      title: 'European Business Air News',
      category: 'aerospace',
      type: 'Magazine',
      frequency: '12 issues/year',
      description: 'The leading publication for the business aviation industry across Europe, Russia, Middle East and Africa.',
      longDescription: 'For over two decades, European Business Air News has been the definitive source of industry intelligence for business aviation professionals. Our comprehensive coverage includes market analysis, regulatory updates, aircraft reviews, and industry insights that keep our readers ahead of the curve.',
      audience: 'Business aviation operators, manufacturers, suppliers, and service providers',
      circulation: '15,000+ industry professionals',
      established: '2001',
      features: [
        'Exclusive industry interviews',
        'Market analysis and trends',
        'Aircraft specifications and reviews',
        'Regulatory and compliance updates',
        'Event coverage and networking'
      ],
      coverImage: '/publications/european-business-air-news.jpg',
      samplePages: ['/samples/eban-page1.jpg', '/samples/eban-page2.jpg'],
      testimonial: {
        quote: "Essential reading for anyone serious about European business aviation.",
        author: "Industry Executive",
        company: "Leading Aviation Company"
      }
    },
    {
      id: 2,
      title: 'RAD Magazine',
      category: 'medical',
      type: 'Magazine',
      frequency: 'Monthly',
      description: 'UK monthly publication for radiography and radiology professionals with 20-year trusted partnership.',
      longDescription: 'RAD Magazine has been serving the UK radiography and radiology community for over two decades. Our publication provides cutting-edge clinical information, professional development resources, and industry news that helps healthcare professionals deliver exceptional patient care.',
      audience: 'Radiographers, radiologists, medical imaging professionals',
      circulation: '12,000+ healthcare professionals',
      established: '2003',
      features: [
        'Clinical case studies',
        'Equipment reviews and innovations',
        'Professional development articles',
        'Continuing education resources',
        'Industry news and regulatory updates'
      ],
      coverImage: '/publications/rad-magazine.jpg',
      samplePages: ['/samples/rad-page1.jpg', '/samples/rad-page2.jpg'],
      testimonial: {
        quote: "RAD Magazine is invaluable for staying current with imaging technology and best practices.",
        author: "Senior Radiographer",
        company: "NHS Trust"
      }
    },
    {
      id: 3,
      title: 'Charter Broker',
      category: 'aerospace',
      type: 'Magazine',
      frequency: 'Bi-monthly',
      description: 'Latest addition to our aerospace portfolio, focusing on charter operations and brokerage.',
      longDescription: 'Charter Broker addresses the specific needs of aircraft charter operators, brokers, and related service providers. This specialized publication covers market dynamics, operational best practices, and regulatory developments in the charter industry.',
      audience: 'Charter operators, brokers, aircraft management companies',
      circulation: '8,000+ charter professionals',
      established: '2020',
      features: [
        'Charter market analysis',
        'Operational efficiency guides',
        'Regulatory compliance updates',
        'Technology and digital solutions',
        'Fleet management insights'
      ],
      coverImage: '/publications/charter-broker.jpg',
      samplePages: ['/samples/cb-page1.jpg', '/samples/cb-page2.jpg'],
      testimonial: {
        quote: "Charter Broker provides the market intelligence we need to make informed business decisions.",
        author: "Charter Operations Manager",
        company: "International Charter Company"
      }
    },
    {
      id: 4,
      title: 'Handbook of Business Aviation',
      category: 'handbooks',
      type: 'Annual Directory',
      frequency: 'Annual',
      description: 'Comprehensive directory covering Europe, Russia, Middle East and Africa.',
      longDescription: 'The definitive reference guide for business aviation across EMEA regions. This comprehensive handbook provides detailed information on airports, operators, service providers, and regulatory frameworks essential for business aviation operations.',
      audience: 'Flight departments, operators, service providers',
      circulation: '5,000+ industry professionals',
      established: '1995',
      features: [
        'Airport and FBO directory',
        'Operator and service provider listings',
        'Regulatory and customs information',
        'Contact details and specifications',
        'Regional market overviews'
      ],
      coverImage: '/publications/business-aviation-handbook.jpg',
      samplePages: ['/samples/bah-page1.jpg', '/samples/bah-page2.jpg'],
      testimonial: {
        quote: "An indispensable resource for planning business aviation operations across Europe and beyond.",
        author: "Flight Operations Manager",
        company: "Corporate Flight Department"
      }
    },
    {
      id: 5,
      title: 'Global Business Jet Yearbook',
      category: 'handbooks',
      type: 'Annual Reference',
      frequency: 'Annual',
      description: 'Comprehensive global reference for business jet specifications and market data.',
      longDescription: 'The most comprehensive annual reference guide for business jets worldwide. Contains detailed specifications, performance data, and market analysis for the global business jet fleet.',
      audience: 'Aircraft buyers, brokers, analysts, operators',
      circulation: '3,000+ global professionals',
      established: '2000',
      features: [
        'Complete aircraft specifications',
        'Performance and range data',
        'Market values and trends',
        'Fleet analysis and statistics',
        'Manufacturer profiles'
      ],
      coverImage: '/publications/global-business-jet-yearbook.jpg',
      samplePages: ['/samples/gbjy-page1.jpg', '/samples/gbjy-page2.jpg'],
      testimonial: {
        quote: "The most reliable source for business jet data and market intelligence.",
        author: "Aircraft Broker",
        company: "International Aircraft Sales"
      }
    },
    {
      id: 6,
      title: 'Infant Journal',
      category: 'medical',
      type: 'Specialized Journal',
      frequency: 'Quarterly',
      description: 'Specialized medical publication focusing on neonatal and pediatric care.',
      longDescription: 'Infant Journal serves the specialized medical community focused on neonatal and pediatric healthcare. Our publication bridges the gap between research and clinical practice in this critical area of medicine.',
      audience: 'Neonatologists, pediatricians, specialized nurses',
      circulation: '4,000+ medical professionals',
      established: '2010',
      features: [
        'Peer-reviewed research articles',
        'Clinical practice guidelines',
        'Case studies and reviews',
        'Equipment and technology updates',
        'Professional development content'
      ],
      coverImage: '/publications/infant-journal.jpg',
      samplePages: ['/samples/ij-page1.jpg', '/samples/ij-page2.jpg'],
      testimonial: {
        quote: "Essential reading for anyone working in neonatal and pediatric medicine.",
        author: "Consultant Neonatologist",
        company: "Children's Hospital"
      }
    },
    {
      id: 7,
      title: 'Airframer',
      category: 'aerospace',
      type: 'Supply Chain Directory',
      frequency: 'Annual',
      description: 'Comprehensive aerospace supply chain directory and networking resource.',
      longDescription: 'Airframer is the definitive directory for the aerospace supply chain, connecting manufacturers, suppliers, and service providers across the industry. Essential for sourcing, procurement, and business development.',
      audience: 'Aerospace manufacturers, suppliers, procurement professionals',
      circulation: '6,000+ supply chain professionals',
      established: '2005',
      features: [
        'Supplier and manufacturer directories',
        'Product and service listings',
        'Capability assessments',
        'Quality certifications',
        'Contact and specification data'
      ],
      coverImage: '/publications/airframer.jpg',
      samplePages: ['/samples/af-page1.jpg', '/samples/af-page2.jpg'],
      testimonial: {
        quote: "Airframer is our go-to resource for finding qualified aerospace suppliers.",
        author: "Procurement Director",
        company: "Major Aircraft Manufacturer"
      }
    }
  ];

  const filteredPublications = selectedCategory === 'all' 
    ? publications 
    : publications.filter(pub => pub.category === selectedCategory);

  const PublicationModal = ({ publication, onClose }: { publication: Publication | null; onClose: () => void }) => {
    if (!publication) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">{publication.title}</h2>
                <div className="flex items-center space-x-4 text-sm text-aviation-silver-600">
                  <span>{publication.type}</span>
                  <span>•</span>
                  <span>{publication.frequency}</span>
                  <span>•</span>
                  <span>Est. {publication.established}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-aviation-silver-500 hover:text-aviation-silver-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="bg-aviation-silver-100 rounded-lg h-64 mb-4 flex items-center justify-center">
                  <span className="text-aviation-silver-500 text-sm">Cover Image</span>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Key Features</h3>
                  <ul className="space-y-1 text-sm">
                    {publication.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-stansted-blue-500 rounded-full"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">About This Publication</h3>
                    <p className="text-body">{publication.longDescription}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Target Audience</h3>
                    <p className="text-sm text-aviation-silver-700">{publication.audience}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Circulation</h3>
                    <p className="text-sm text-aviation-silver-700">{publication.circulation}</p>
                  </div>

                  {publication.testimonial && (
                    <div className="bg-aviation-silver-50 p-4 rounded-lg">
                      <h3 className="font-semibold mb-2">What Our Readers Say</h3>
                      <blockquote className="text-sm italic mb-2">
                        "{publication.testimonial.quote}"
                      </blockquote>
                      <div className="text-xs text-aviation-silver-600">
                        <strong>{publication.testimonial.author}</strong>
                        <br />
                        {publication.testimonial.company}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-3">
                    <Button variant="primary" size="small">
                      Request Media Kit
                    </Button>
                    <Button variant="secondary" size="small">
                      View Sample
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stansted-blue-500 to-stansted-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-hero mb-6 max-w-4xl mx-auto text-white">
              Our Publications Portfolio
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Specialized publications serving aerospace and medical professionals worldwide. 
              Four decades of editorial excellence, from flagship magazines to comprehensive 
              industry directories.
            </p>
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Discuss Your Publication
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-aviation-silver-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-stansted-blue-500 text-white shadow-lg'
                    : 'bg-white text-aviation-silver-700 hover:bg-stansted-blue-50 hover:text-stansted-blue-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPublications.map((publication) => (
              <Card 
                key={publication.id} 
                className="cursor-pointer group"
                onClick={() => setSelectedPublication(publication)}
              >
                <div className="space-y-4">
                  {/* Publication Cover */}
                  <div className="bg-aviation-silver-100 rounded-lg h-48 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full flex items-center justify-center text-aviation-silver-500">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4z" />
                        <path d="M4 8h12v2H4zM4 12h8v2H4z" />
                      </svg>
                    </div>
                  </div>

                  {/* Publication Info */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                        publication.category === 'aerospace' 
                          ? 'bg-stansted-blue-100 text-stansted-blue-800'
                          : publication.category === 'medical'
                          ? 'bg-medical-green-100 text-medical-green-800'
                          : 'bg-publishing-gold-100 text-publishing-gold-800'
                      }`}>
                        {publication.category.charAt(0).toUpperCase() + publication.category.slice(1)}
                      </span>
                      <span className="text-xs text-aviation-silver-500">{publication.frequency}</span>
                    </div>

                    <h3 className="text-xl font-semibold mb-2 group-hover:text-stansted-blue-600 transition-colors">
                      {publication.title}
                    </h3>
                    <p className="text-sm text-aviation-silver-600 mb-1">{publication.type}</p>
                    <p className="text-body text-sm leading-relaxed">{publication.description}</p>
                  </div>

                  {/* Quick Stats */}
                  <div className="flex items-center justify-between text-xs text-aviation-silver-500 pt-4 border-t">
                    <span>Est. {publication.established}</span>
                    <span className="text-stansted-blue-600 font-medium">View Details →</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Publication Success Stories</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Our publications have become essential resources for professionals 
              across aerospace and medical sectors worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center bg-stansted-blue-50 border-stansted-blue-200">
              <div className="w-16 h-16 bg-stansted-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">40+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-stansted-blue-800">Countries Reached</h3>
              <p className="text-body">Our publications reach professionals across Europe, Russia, Middle East, Africa, and beyond.</p>
            </Card>

            <Card className="text-center bg-medical-green-50 border-medical-green-200">
              <div className="w-16 h-16 bg-medical-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">50K+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-medical-green-800">Industry Professionals</h3>
              <p className="text-body">Combined readership across all our specialized publications and directories.</p>
            </Card>

            <Card className="text-center bg-publishing-gold-50 border-publishing-gold-200">
              <div className="w-16 h-16 bg-publishing-gold-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">20+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-publishing-gold-800">Years Average Partnership</h3>
              <p className="text-body">Long-term client relationships built on trust, quality, and consistent delivery.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Publishing Services for Clients</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Beyond our own publications, we offer comprehensive publishing services 
              to help you create and manage your own industry publications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Custom Publication Development</h3>
                  <p className="text-body">From concept to launch, we'll help you create a professional publication that serves your industry and audience.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Editorial & Content Services</h3>
                  <p className="text-body">Professional editorial services including content creation, copywriting, and editorial planning for your publication.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Distribution & Marketing</h3>
                  <p className="text-body">Complete distribution solutions including subscription management, marketing, and audience development.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Digital Integration</h3>
                  <p className="text-body">Modern digital solutions including interactive page-turners, searchable archives, and web integration.</p>
                </div>
              </div>
            </div>

            <Card className="bg-gradient-to-br from-stansted-blue-50 to-stansted-blue-100 border-stansted-blue-200">
              <h3 className="text-xl font-semibold mb-6 text-stansted-blue-800">Featured Client Success</h3>
              
              <div className="space-y-4 mb-6">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-stansted-blue-700 mb-2">RAD Magazine Partnership</h4>
                  <p className="text-sm text-aviation-silver-700 mb-2">
                    20+ year partnership delivering monthly publication to UK radiography professionals.
                  </p>
                  <div className="text-xs text-aviation-silver-600">
                    <span className="font-medium">Results:</span> Consistent quality, loyal readership, industry recognition
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-stansted-blue-700 mb-2">European Business Air News</h4>
                  <p className="text-sm text-aviation-silver-700 mb-2">
                    Flagship aerospace publication serving 15,000+ industry professionals across EMEA.
                  </p>
                  <div className="text-xs text-aviation-silver-600">
                    <span className="font-medium">Results:</span> Market leadership, strong advertiser base, global reach
                  </div>
                </div>
              </div>

              <Button variant="primary" className="w-full">
                Start Your Publication Project
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-stansted-blue-600 to-stansted-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section mb-6 text-white">Ready to Create Your Industry Publication?</h2>
          <p className="text-xl mb-8 opacity-90">
            Whether you need advertising space in our existing publications or want to create 
            your own industry publication, our team has the expertise to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Discuss Your Needs
            </Button>
            <Button href="/portfolio" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
              View Our Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* Publication Modal */}
      <PublicationModal 
        publication={selectedPublication} 
        onClose={() => setSelectedPublication(null)} 
      />
    </>
  );
}
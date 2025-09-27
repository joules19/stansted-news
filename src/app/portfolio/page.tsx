'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Project {
  id: number;
  title: string;
  category: string;
  client: string;
  year: string;
  type: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  services: string[];
  images: string[];
  testimonial: {
    quote: string;
    author: string;
    position?: string;
    company: string;
  };
}

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'aerospace', name: 'Aerospace' },
    { id: 'medical', name: 'Medical' },
    { id: 'retail', name: 'Retail & Exhibition' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Stansted Airport Corporate Communications',
      category: 'aerospace',
      client: 'Stansted Airport',
      year: '1990-Present',
      type: 'Corporate Publishing',
      description: 'Comprehensive corporate communications and promotional materials for our first major client.',
      challenge: 'Develop sophisticated corporate identity and communications materials that reflect Stansted Airport\'s position as a leading UK aviation hub.',
      solution: 'Created comprehensive brand guidelines, corporate publications, promotional materials, and ongoing communication support spanning over three decades.',
      results: [
        'Long-term partnership spanning 30+ years',
        'Consistent brand presentation across all materials',
        'Enhanced corporate reputation and stakeholder communication',
        'Successful support through major airport expansions'
      ],
      services: ['Brand Development', 'Corporate Publishing', 'Promotional Materials', 'Ongoing Design Support'],
      images: [
        '/portfolio/stansted-airport-1.jpg',
        '/portfolio/stansted-airport-2.jpg',
        '/portfolio/stansted-airport-3.jpg'
      ],
      testimonial: {
        quote: "Stansted News Limited has been an invaluable partner in developing and maintaining our corporate communications. Their understanding of the aviation industry and commitment to quality has supported our growth for over three decades.",
        author: "Communications Director",
        company: "Stansted Airport"
      }
    },
    {
      id: 2,
      title: 'RAD Magazine Complete Redesign',
      category: 'medical',
      client: 'Society of Radiographers',
      year: '2003-Present',
      type: 'Magazine Publishing',
      description: 'Complete redesign and ongoing production of the UK\'s leading radiography publication.',
      challenge: 'Modernize an established medical publication to better serve the evolving needs of radiography professionals while maintaining its authoritative voice.',
      solution: 'Comprehensive redesign including new visual identity, improved layout systems, enhanced content structure, and integrated digital solutions.',
      results: [
        '20+ year successful partnership',
        'Increased readership engagement',
        'Enhanced professional credibility',
        'Seamless print-to-digital transition',
        'Industry recognition for design excellence'
      ],
      services: ['Editorial Design', 'Brand Refresh', 'Production Management', 'Digital Integration'],
      images: [
        '/portfolio/rad-magazine-1.jpg',
        '/portfolio/rad-magazine-2.jpg',
        '/portfolio/rad-magazine-3.jpg'
      ],
      testimonial: {
        quote: "The partnership with Stansted News Limited has transformed RAD Magazine into a publication our members truly value. Their understanding of medical publishing and attention to detail is exceptional.",
        author: "Publication Director",
        company: "Society of Radiographers"
      }
    },
    {
      id: 3,
      title: 'Marimba World Chocolate Retail Campaign',
      category: 'retail',
      client: 'Marimba World Chocolate',
      year: '2015-2020',
      type: 'Retail & Packaging',
      description: 'Complete retail packaging and point-of-sale advertising campaign for premium chocolate brand.',
      challenge: 'Create compelling packaging and retail presence for a premium chocolate brand competing in a crowded marketplace.',
      solution: 'Developed sophisticated packaging design, comprehensive POS materials, web design, and integrated marketing campaigns that elevated brand perception.',
      results: [
        'Significant increase in retail visibility',
        'Enhanced brand perception and premium positioning',
        'Improved sales performance across retail channels',
        'Successful product line extensions',
        'Industry awards for packaging design'
      ],
      services: ['Packaging Design', 'POS Advertising', 'Web Design', 'Marketing Materials'],
      images: [
        '/portfolio/marimba-chocolate-1.jpg',
        '/portfolio/marimba-chocolate-2.jpg',
        '/portfolio/marimba-chocolate-3.jpg'
      ],
      testimonial: {
        quote: "Stansted News Limited transformed our brand presence in retail. Their creative approach and understanding of premium positioning helped us achieve remarkable growth.",
        author: "Brand Manager",
        company: "Marimba World Chocolate"
      }
    },
    {
      id: 4,
      title: 'Business Aviation Europe Exhibition',
      category: 'aerospace',
      client: 'Industry Trade Association',
      year: '2018-2019',
      type: 'Exhibition Graphics',
      description: 'Complete exhibition concept and graphics for major European business aviation trade show.',
      challenge: 'Create eye-catching exhibition presence that would stand out in a competitive trade show environment while effectively communicating complex industry messages.',
      solution: 'Developed comprehensive exhibition concept including stand design, graphics, promotional materials, and interactive elements optimized for the aerospace industry audience.',
      results: [
        'Significantly increased booth traffic',
        'Enhanced lead generation and quality',
        'Improved brand recognition at industry events',
        'Successful concept replicated at multiple shows',
        'Industry recognition for innovative design'
      ],
      services: ['Exhibition Design', 'Graphics Production', 'Stand Concepts', 'Promotional Materials'],
      images: [
        '/portfolio/aviation-exhibition-1.jpg',
        '/portfolio/aviation-exhibition-2.jpg',
        '/portfolio/aviation-exhibition-3.jpg'
      ],
      testimonial: {
        quote: "The exhibition stand designed by Stansted News Limited was the talk of the show. Their understanding of our industry and creative execution exceeded all expectations.",
        author: "Marketing Director",
        company: "Industry Trade Association"
      }
    },
    {
      id: 5,
      title: 'Medical Device Marketing Campaign',
      category: 'medical',
      client: 'Advanced Medical Imaging Ltd',
      year: '2020-2022',
      type: 'Medical Marketing',
      description: 'Comprehensive marketing campaign for advanced medical imaging equipment targeting radiology departments.',
      challenge: 'Communicate complex technical benefits of advanced medical imaging equipment to sophisticated healthcare professional audience.',
      solution: 'Created targeted marketing materials including technical brochures, case studies, digital presentations, and trade publication advertising tailored to radiology professionals.',
      results: [
        'Increased awareness among target healthcare professionals',
        'Improved lead quality and conversion rates',
        'Successful product launch across multiple markets',
        'Enhanced sales team effectiveness',
        'Strengthened relationships with key opinion leaders'
      ],
      services: ['Technical Marketing', 'Content Creation', 'Digital Materials', 'Trade Advertising'],
      images: [
        '/portfolio/medical-device-1.jpg',
        '/portfolio/medical-device-2.jpg',
        '/portfolio/medical-device-3.jpg'
      ],
      testimonial: {
        quote: "Stansted News Limited\'s deep understanding of medical marketing helped us successfully launch our most complex product. Their materials resonated perfectly with our clinical audience.",
        author: "Marketing Manager",
        company: "Advanced Medical Imaging Ltd"
      }
    },
    {
      id: 6,
      title: 'Aviation Safety Handbook Series',
      category: 'aerospace',
      client: 'European Aviation Safety Agency',
      year: '2016-2018',
      type: 'Technical Publishing',
      description: 'Comprehensive design and production of aviation safety handbook series for European operators.',
      challenge: 'Transform complex regulatory and safety information into accessible, professionally designed handbooks for diverse aviation professional audience.',
      solution: 'Developed comprehensive design system for handbook series including clear information hierarchy, technical illustrations, and user-friendly navigation systems.',
      results: [
        'Enhanced accessibility of critical safety information',
        'Improved compliance among aviation operators',
        'Positive feedback from industry professionals',
        'Successful distribution across multiple countries',
        'Model for future regulatory publications'
      ],
      services: ['Technical Publishing', 'Information Design', 'Illustration', 'Production Management'],
      images: [
        '/portfolio/safety-handbook-1.jpg',
        '/portfolio/safety-handbook-2.jpg',
        '/portfolio/safety-handbook-3.jpg'
      ],
      testimonial: {
        quote: "The aviation safety handbooks produced by Stansted News Limited set a new standard for regulatory publications. Their design made complex information truly accessible.",
        author: "Publications Manager",
        company: "European Aviation Safety Agency"
      }
    },
    {
      id: 7,
      title: 'Neonatal Care Journal Launch',
      category: 'medical',
      client: 'International Neonatal Association',
      year: '2019-Present',
      type: 'Journal Publishing',
      description: 'Complete journal launch including design, editorial systems, and ongoing production for specialized medical publication.',
      challenge: 'Launch a new medical journal in the competitive neonatal care sector, establishing credibility and attracting high-quality submissions.',
      solution: 'Developed comprehensive journal identity, editorial workflow systems, peer review processes, and production standards that meet international medical publishing requirements.',
      results: [
        'Successful journal launch with strong initial adoption',
        'Rapid establishment of editorial credibility',
        'Growing submission rate from leading researchers',
        'International recognition and indexing',
        'Sustainable production workflow established'
      ],
      services: ['Journal Design', 'Editorial Systems', 'Production Management', 'Digital Publishing'],
      images: [
        '/portfolio/neonatal-journal-1.jpg',
        '/portfolio/neonatal-journal-2.jpg',
        '/portfolio/neonatal-journal-3.jpg'
      ],
      testimonial: {
        quote: "Stansted News Limited made our journal launch seamless. Their expertise in medical publishing and attention to academic standards was invaluable.",
        author: "Editor-in-Chief",
        company: "International Neonatal Association"
      }
    },
    {
      id: 8,
      title: 'Pop-up Exhibition Stand Solutions',
      category: 'retail',
      client: 'Multiple Aerospace Clients',
      year: '2017-Present',
      type: 'Exhibition Systems',
      description: 'Flexible pop-up stand solutions for aerospace companies attending multiple trade shows worldwide.',
      challenge: 'Create cost-effective, portable exhibition solutions that maintain professional appearance across different venues and show requirements.',
      solution: 'Developed modular pop-up stand systems with interchangeable graphics, easy setup procedures, and professional finish suitable for international trade shows.',
      results: [
        'Significant cost savings vs. custom stands',
        'Improved setup efficiency and reliability',
        'Consistent professional brand presentation',
        'Easy adaptation for different show requirements',
        'High client satisfaction and repeat orders'
      ],
      services: ['Stand Design', 'Portable Solutions', 'Graphics Production', 'Setup Support'],
      images: [
        '/portfolio/popup-stands-1.jpg',
        '/portfolio/popup-stands-2.jpg',
        '/portfolio/popup-stands-3.jpg'
      ],
      testimonial: {
        quote: "The pop-up stand solutions from Stansted News Limited transformed our trade show presence. Professional results at a fraction of the cost of custom stands.",
        author: "Sales Director",
        company: "Aerospace Equipment Manufacturer"
      }
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
    if (!project) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
                <div className="flex items-center space-x-4 text-sm text-aviation-silver-600">
                  <span className="font-medium">{project.client}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                  <span>•</span>
                  <span>{project.type}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-aviation-silver-500 hover:text-aviation-silver-700 transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                {/* Project Images */}
                <div className="space-y-4 mb-8">
                  <div className="bg-aviation-silver-100 rounded-lg h-64 flex items-center justify-center">
                    <span className="text-aviation-silver-500">Project Image 1</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-aviation-silver-100 rounded-lg h-32 flex items-center justify-center">
                      <span className="text-aviation-silver-500 text-sm">Image 2</span>
                    </div>
                    <div className="bg-aviation-silver-100 rounded-lg h-32 flex items-center justify-center">
                      <span className="text-aviation-silver-500 text-sm">Image 3</span>
                    </div>
                  </div>
                </div>

                {/* Services Provided */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">Services Provided</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service: string, index: number) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-stansted-blue-100 text-stansted-blue-800 rounded-full text-sm font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                {/* Project Overview */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Project Overview</h3>
                  <p className="text-body">{project.description}</p>
                </div>

                {/* Challenge */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">The Challenge</h3>
                  <p className="text-body">{project.challenge}</p>
                </div>

                {/* Solution */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Our Solution</h3>
                  <p className="text-body">{project.solution}</p>
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Results Achieved</h3>
                  <ul className="space-y-2">
                    {project.results.map((result: string, index: number) => (
                      <li key={index} className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-stansted-blue-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-body">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Client Testimonial */}
                {project.testimonial && (
                  <div className="bg-aviation-silver-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Client Testimonial</h3>
                    <blockquote className="text-body italic mb-4">
                      "{project.testimonial.quote}"
                    </blockquote>
                    <div className="text-sm text-aviation-silver-700">
                      <strong>{project.testimonial.author}</strong>
                      <br />
                      {project.testimonial.company}
                    </div>
                  </div>
                )}

                <div className="flex space-x-4">
                  <Button variant="primary">
                    Start Similar Project
                  </Button>
                  <Button variant="secondary">
                    View More Work
                  </Button>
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
              Our Portfolio
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Four decades of exceptional work across aerospace, medical, and retail sectors. 
              From our first major client Stansted Airport to cutting-edge medical publications, 
              discover how we help clients achieve their goals.
            </p>
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Discuss Your Project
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

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="cursor-pointer group overflow-hidden"
                onClick={() => setSelectedProject(project)}
              >
                <div className="space-y-4">
                  {/* Project Image */}
                  <div className="bg-aviation-silver-100 rounded-lg h-48 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full flex items-center justify-center text-aviation-silver-500">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4z" />
                        <path d="M4 8h12v2H4zM4 12h8v2H4z" />
                      </svg>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                        project.category === 'aerospace' 
                          ? 'bg-stansted-blue-100 text-stansted-blue-800'
                          : project.category === 'medical'
                          ? 'bg-medical-green-100 text-medical-green-800'
                          : 'bg-publishing-gold-100 text-publishing-gold-800'
                      }`}>
                        {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                      </span>
                      <span className="text-xs text-aviation-silver-500">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-semibold mb-2 group-hover:text-stansted-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-aviation-silver-600 mb-2 font-medium">{project.client}</p>
                    <p className="text-body text-sm leading-relaxed">{project.description}</p>
                  </div>

                  {/* Project Type and CTA */}
                  <div className="flex items-center justify-between text-xs text-aviation-silver-500 pt-4 border-t">
                    <span>{project.type}</span>
                    <span className="text-stansted-blue-600 font-medium">View Case Study →</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Portfolio Success Metrics</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Our work delivers measurable results for clients across industries, 
              building long-term partnerships based on proven success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center bg-stansted-blue-50 border-stansted-blue-200">
              <div className="w-16 h-16 bg-stansted-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">30+</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-stansted-blue-800">Years with Stansted Airport</h3>
              <p className="text-sm text-aviation-silver-700">Our longest-running client relationship, demonstrating sustained value delivery.</p>
            </Card>

            <Card className="text-center bg-medical-green-50 border-medical-green-200">
              <div className="w-16 h-16 bg-medical-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">20+</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-medical-green-800">Years RAD Partnership</h3>
              <p className="text-sm text-aviation-silver-700">Continuous publication production showcasing editorial excellence and reliability.</p>
            </Card>

            <Card className="text-center bg-publishing-gold-50 border-publishing-gold-200">
              <div className="w-16 h-16 bg-publishing-gold-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">95%</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-publishing-gold-800">Client Retention Rate</h3>
              <p className="text-sm text-aviation-silver-700">Exceptional client satisfaction leading to long-term partnerships and repeat business.</p>
            </Card>

            <Card className="text-center bg-aviation-silver-100 border-aviation-silver-300">
              <div className="w-16 h-16 bg-aviation-silver-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">100+</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-aviation-silver-800">Successful Projects</h3>
              <p className="text-sm text-aviation-silver-700">Diverse portfolio spanning aerospace, medical, retail, and exhibition projects.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Clients We Serve</h2>
            <p className="text-lead max-w-3xl mx-auto">
              From major international airports to specialized medical associations, 
              we work with organizations that demand excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-stansted-blue-50 to-stansted-blue-100 border-stansted-blue-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-stansted-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-stansted-blue-800">Aerospace Sector</h3>
              </div>
              <ul className="space-y-2 text-sm text-aviation-silver-700">
                <li>• International airports and aviation authorities</li>
                <li>• Aircraft manufacturers and suppliers</li>
                <li>• Business aviation operators and brokers</li>
                <li>• Industry associations and trade organizations</li>
                <li>• Aviation safety and regulatory bodies</li>
              </ul>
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
              <ul className="space-y-2 text-sm text-aviation-silver-700">
                <li>• Medical professional societies</li>
                <li>• Healthcare equipment manufacturers</li>
                <li>• Research institutions and universities</li>
                <li>• Medical device companies</li>
                <li>• International medical associations</li>
              </ul>
            </Card>

            <Card className="bg-gradient-to-br from-publishing-gold-50 to-publishing-gold-100 border-publishing-gold-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-publishing-gold-600 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-publishing-gold-800">Retail & Corporate</h3>
              </div>
              <ul className="space-y-2 text-sm text-aviation-silver-700">
                <li>• Premium retail brands and manufacturers</li>
                <li>• Corporate communications departments</li>
                <li>• Trade show organizers and exhibitors</li>
                <li>• Marketing agencies and consultancies</li>
                <li>• International business organizations</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-stansted-blue-600 to-stansted-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section mb-6 text-white">Ready to Join Our Success Stories?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let us help you achieve your goals with the same dedication and expertise 
            that has built these long-lasting partnerships. Every great project starts with a conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Start Your Project
            </Button>
            <Button href="/services" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
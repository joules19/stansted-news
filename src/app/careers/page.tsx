'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Job {
  id: number;
  title: string;
  department: string;
  type: string;
  location: string;
  salary: string;
  posted: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applicationData, setApplicationData] = useState({
    jobId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    coverLetter: '',
    experience: '',
    portfolio: '',
    startDate: ''
  });

  const currentOpenings = [
    {
      id: 1,
      title: 'Advertising Sales Executive',
      department: 'Sales & Marketing',
      type: 'Full-time',
      location: 'Bishop\'s Stortford, UK',
      salary: '£25,000 - £35,000 + Commission',
      posted: '2024-01-15',
      description: 'Join our dynamic sales team focusing on aerospace and medical sector advertising sales.',
      responsibilities: [
        'Develop and maintain relationships with aerospace and medical industry clients',
        'Sell advertising space across our portfolio of specialized publications',
        'Meet and exceed monthly and quarterly sales targets',
        'Attend industry trade shows and networking events',
        'Prepare client proposals and presentations',
        'Maintain accurate sales records and forecasting'
      ],
      requirements: [
        '2+ years of B2B sales experience, preferably in publishing or advertising',
        'Strong communication and negotiation skills',
        'Understanding of aerospace or medical industries preferred',
        'Ability to work independently and as part of a team',
        'Full UK driving license for client visits',
        'Proficiency in Microsoft Office and CRM systems'
      ],
      benefits: [
        'Competitive base salary plus uncapped commission',
        'Company car or car allowance',
        'Comprehensive health insurance',
        '25 days holiday plus bank holidays',
        'Pension scheme with company contribution',
        'Professional development opportunities'
      ]
    },
    {
      id: 2,
      title: 'Database Research Specialist',
      department: 'Editorial & Research',
      type: 'Full-time',
      location: 'Bishop\'s Stortford, UK',
      salary: '£22,000 - £28,000',
      posted: '2024-01-10',
      description: 'Support our publication teams with comprehensive database research and data management.',
      responsibilities: [
        'Conduct detailed research for aerospace and medical publications',
        'Maintain and update contact databases for industry professionals',
        'Verify and fact-check information for publication accuracy',
        'Support editorial teams with content research and sources',
        'Manage subscription and circulation databases',
        'Assist with market research and industry analysis'
      ],
      requirements: [
        'Strong research and analytical skills',
        'Excellent attention to detail and accuracy',
        'Experience with database management systems',
        'Good written and verbal communication skills',
        'Interest in aerospace or medical industries',
        'Proficiency in Microsoft Excel and database software'
      ],
      benefits: [
        'Competitive salary with annual reviews',
        'Flexible working arrangements',
        'Comprehensive training program',
        '25 days holiday plus bank holidays',
        'Pension scheme with company contribution',
        'Opportunities to learn about specialized industries'
      ]
    },
    {
      id: 3,
      title: 'Graphic Designer',
      department: 'Creative & Design',
      type: 'Full-time',
      location: 'Bishop\'s Stortford, UK',
      salary: '£24,000 - £32,000',
      posted: '2024-01-05',
      description: 'Creative design role working on prestigious aerospace and medical publications and marketing materials.',
      responsibilities: [
        'Design layouts for magazines, handbooks, and marketing materials',
        'Create compelling visual content for aerospace and medical sectors',
        'Work with editorial teams to enhance publication design',
        'Develop promotional materials and exhibition graphics',
        'Maintain brand consistency across all client materials',
        'Support web design and digital publishing initiatives'
      ],
      requirements: [
        'Degree in Graphic Design or equivalent experience',
        'Proficiency in Adobe Creative Suite (InDesign, Photoshop, Illustrator)',
        'Strong portfolio demonstrating publication and marketing design',
        'Understanding of print production processes',
        'Excellent eye for typography and layout',
        'Ability to work under pressure and meet tight deadlines'
      ],
      benefits: [
        'Competitive salary with performance reviews',
        'Creative and collaborative work environment',
        'Opportunity to work on prestigious industry publications',
        '25 days holiday plus bank holidays',
        'Pension scheme with company contribution',
        'Professional development and training opportunities'
      ]
    }
  ];

  const companyValues = [
    {
      title: 'Quality Excellence',
      description: 'Uncompromising standards in everything we produce, from initial concept to final delivery.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Industry Expertise',
      description: 'Deep specialization in aerospace and medical sectors, providing valuable context and insight.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: 'Team Collaboration',
      description: 'Friendly, supportive environment where every team member\'s contribution is valued.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Continuous Learning',
      description: 'Commitment to professional development and staying ahead of industry trends.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    }
  ];

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle application submission
    console.log('Application submitted:', applicationData);
    alert('Thank you for your application! We will review it and get back to you within 5 business days.');
    setSelectedJob(null);
    setApplicationData({
      jobId: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      coverLetter: '',
      experience: '',
      portfolio: '',
      startDate: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setApplicationData({
      ...applicationData,
      [e.target.name]: e.target.value
    });
  };

  const JobModal = ({ job, onClose }: { job: Job | null; onClose: () => void }) => {
    if (!job) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">{job.title}</h2>
                <div className="flex items-center space-x-4 text-sm text-aviation-silver-600">
                  <span className="font-medium">{job.department}</span>
                  <span>•</span>
                  <span>{job.type}</span>
                  <span>•</span>
                  <span>{job.location}</span>
                </div>
                <div className="mt-2">
                  <span className="inline-block bg-stansted-blue-100 text-stansted-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {job.salary}
                  </span>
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
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Job Description</h3>
                  <p className="text-body">{job.description}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Key Responsibilities</h3>
                  <ul className="space-y-2">
                    {job.responsibilities.map((responsibility: string, index: number) => (
                      <li key={index} className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-stansted-blue-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-body text-sm">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Requirements</h3>
                  <ul className="space-y-2">
                    {job.requirements.map((requirement: string, index: number) => (
                      <li key={index} className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-medical-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-body text-sm">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Benefits & Perks</h3>
                  <ul className="space-y-2">
                    {job.benefits.map((benefit: string, index: number) => (
                      <li key={index} className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-publishing-gold-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-body text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Card className="bg-aviation-silver-50">
                  <h3 className="text-lg font-semibold mb-4">Application Process</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 bg-stansted-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                      <span>Submit your application with CV and cover letter</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 bg-stansted-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                      <span>Initial phone or video screening (1-2 days)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 bg-stansted-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                      <span>In-person interview at our Bishop's Stortford office</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 bg-stansted-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                      <span>Decision and offer (typically within 1 week)</span>
                    </div>
                  </div>
                </Card>

                <Button 
                  variant="primary" 
                  size="large" 
                  className="w-full"
                  onClick={() => {
                    setApplicationData({...applicationData, jobId: job.id.toString()});
                    // In real app, would show application form
                    alert('Application form would open here. For demo purposes, please use the contact form.');
                  }}
                >
                  Apply for This Position
                </Button>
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
              Join Our Team
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Build your career with a company that's been at the forefront of publishing 
              excellence for 40 years. We're looking for talented individuals to join our 
              friendly team in Bishop's Stortford.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="#current-openings" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
                View Open Positions
              </Button>
              <Button href="/contact" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
                Ask About Opportunities
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Why Choose Stansted News Limited?</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Join a company where experience meets innovation, and where your contribution 
              makes a real difference to clients across aerospace and medical industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <Card key={index} className="text-center">
                <div className="w-16 h-16 bg-stansted-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-stansted-blue-600">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                <p className="text-body text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-section mb-6">Our Company Culture</h2>
              <div className="space-y-6">
                <p className="text-body">
                  At Stansted News Limited, we've built a culture that balances professional 
                  excellence with a genuinely friendly working environment. Our team members 
                  describe us as a place where expertise is valued, creativity is encouraged, 
                  and long-term career development is supported.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">Flexible working arrangements</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">Professional development support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">Collaborative team environment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">Industry expertise development</span>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-gradient-to-br from-stansted-blue-50 to-stansted-blue-100 border-stansted-blue-200">
              <h3 className="text-xl font-semibold mb-6 text-stansted-blue-800">What Our Team Says</h3>
              <div className="space-y-6">
                <blockquote className="border-l-4 border-stansted-blue-300 pl-4">
                  <p className="text-body italic mb-2">
                    "Working here has given me incredible exposure to specialized industries 
                    I never would have experienced elsewhere. The variety of projects keeps 
                    every day interesting."
                  </p>
                  <footer className="text-sm text-aviation-silver-600">
                    — Design Team Member
                  </footer>
                </blockquote>

                <blockquote className="border-l-4 border-medical-green-300 pl-4">
                  <p className="text-body italic mb-2">
                    "The company really invests in your development. I've grown my skills 
                    significantly and taken on responsibilities I wouldn't have had 
                    elsewhere so quickly."
                  </p>
                  <footer className="text-sm text-aviation-silver-600">
                    — Sales Team Member
                  </footer>
                </blockquote>

                <blockquote className="border-l-4 border-publishing-gold-300 pl-4">
                  <p className="text-body italic mb-2">
                    "It's a genuinely friendly place to work. The team is supportive, 
                    management is approachable, and you feel like your contribution matters."
                  </p>
                  <footer className="text-sm text-aviation-silver-600">
                    — Editorial Team Member
                  </footer>
                </blockquote>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section id="current-openings" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Current Openings</h2>
            <p className="text-lead max-w-3xl mx-auto">
              We're actively seeking talented individuals to join our team. 
              Each role offers the opportunity to work with industry-leading clients 
              and develop specialized expertise.
            </p>
          </div>

          <div className="space-y-6">
            {currentOpenings.map((job) => (
              <Card 
                key={job.id} 
                className="cursor-pointer hover:border-stansted-blue-300 transition-colors"
                onClick={() => setSelectedJob(job)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-semibold mb-2 text-stansted-blue-800">{job.title}</h3>
                    <p className="text-aviation-silver-600 mb-2">{job.department} • {job.type}</p>
                    <p className="text-body text-sm leading-relaxed">{job.description}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <svg className="w-4 h-4 text-aviation-silver-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <svg className="w-4 h-4 text-aviation-silver-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium text-stansted-blue-600">{job.salary}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-aviation-silver-500">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span>Posted {new Date(job.posted).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <Button variant="primary">
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Overview */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Employee Benefits</h2>
            <p className="text-lead max-w-3xl mx-auto">
              We believe in taking care of our team with comprehensive benefits 
              and opportunities for professional growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-16 h-16 bg-stansted-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Competitive Compensation</h3>
              <p className="text-body text-sm">Market-competitive salaries with performance reviews and commission opportunities for sales roles.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Health & Wellbeing</h3>
              <p className="text-body text-sm">Comprehensive health insurance, pension scheme, and support for work-life balance.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-publishing-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-publishing-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Professional Development</h3>
              <p className="text-body text-sm">Training opportunities, conference attendance, and support for industry certification.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-stansted-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4h-8z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V9a2 2 0 012-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Job Security</h3>
              <p className="text-body text-sm">Stable employment with a company that's been successful for 40 years and continues to grow.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Great Location</h3>
              <p className="text-body text-sm">Modern offices in Bishop's Stortford with dedicated parking and excellent transport links.</p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-publishing-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-publishing-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Flexible Working</h3>
              <p className="text-body text-sm">Flexible arrangements where possible, supporting work-life balance and productivity.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-stansted-blue-600 to-stansted-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section mb-6 text-white">Ready to Join Our Team?</h2>
          <p className="text-xl mb-8 opacity-90">
            Don't see the perfect role listed? We're always interested in hearing from 
            talented individuals who share our passion for publishing excellence. 
            Get in touch to discuss potential opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Submit Your CV
            </Button>
            <Button href="/contact" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
              Ask About Opportunities
            </Button>
          </div>
        </div>
      </section>

      {/* Job Details Modal */}
      <JobModal 
        job={selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />
    </>
  );
}
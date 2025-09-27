import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-aviation-silver-100 to-aviation-silver-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6">
              <span className="inline-block bg-publishing-gold-500 text-aviation-silver-900 px-4 py-2 rounded-full text-sm font-semibold">
                Founded 1984 • Celebrating 40 Years
              </span>
            </div>
            <h1 className="text-hero mb-6 max-w-4xl mx-auto">
              Four Decades of Publishing Excellence
            </h1>
            <p className="text-lead max-w-3xl mx-auto">
              From traditional scalpel and cow gum techniques to cutting-edge digital publishing,
              Stansted News Limited has evolved alongside the industry while maintaining our
              commitment to quality and client relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-section mb-6">Our Journey</h2>
              <div className="space-y-6">
                <p className="text-body">
                  Established in 1984, Stansted News Limited began as a specialized publishing house
                  with a vision to serve the aerospace and medical sectors with unparalleled expertise
                  and attention to detail.
                </p>
                <p className="text-body">
                  Over four decades, we&apos;ve witnessed and adapted to the dramatic transformation
                  of the publishing industry. From traditional paste-up techniques using scalpel
                  and cow gum to today&apos;s fully digital workflows, we&apos;ve embraced every
                  technological advancement while preserving the quality and craftsmanship that
                  defines our work.
                </p>
                <p className="text-body">
                  Our location in Bishop&apos;s Stortford, close to the town center and railway station,
                  provides excellent accessibility while maintaining competitive operating costs.
                  This allows us to deliver London-quality service without London prices.
                </p>
              </div>
            </div>
            <div className="bg-stansted-blue-50 rounded-lg p-8">
              <h3 className="text-subsection mb-6 text-stansted-blue-800">Key Milestones</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-stansted-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-stansted-blue-800">1984</div>
                    <div className="text-sm text-aviation-silver-700">Company founded with focus on specialized publishing</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-stansted-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-stansted-blue-800">1990s</div>
                    <div className="text-sm text-aviation-silver-700">Secured Stansted Airport as first major client</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-stansted-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-stansted-blue-800">2000s</div>
                    <div className="text-sm text-aviation-silver-700">Expanded into medical publishing with RAD Magazine partnership</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-stansted-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-stansted-blue-800">2010s</div>
                    <div className="text-sm text-aviation-silver-700">Transitioned to fully digital workflows and web integration</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-publishing-gold-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-publishing-gold-700">2024</div>
                    <div className="text-sm text-aviation-silver-700">Celebrating 40 years of publishing excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Meet Our Team</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Our experienced team combines decades of industry knowledge with
              a friendly, approachable service that puts clients at ease.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* David Wright */}
            <Card className="text-center">
              <div className="w-32 h-32 bg-stansted-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="text-4xl font-bold text-stansted-blue-600">DW</div>
              </div>
              <h3 className="text-subsection mb-2">David Wright</h3>
              <p className="text-aviation-silver-600 mb-4 font-medium">Managing Director</p>
              <p className="text-body mb-6">
                Leading the company with four decades of publishing expertise, David oversees
                strategic direction and maintains our commitment to quality and client relationships.
              </p>
              <div className="text-sm text-aviation-silver-600">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span>+44 (0)1279 714502</span>
                </div>
              </div>
            </Card>

            {/* Kate Woods */}
            <Card className="text-center">
              <div className="w-32 h-32 bg-medical-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="text-4xl font-bold text-medical-green-600">KW</div>
              </div>
              <h3 className="text-subsection mb-2">Kate Woods</h3>
              <p className="text-aviation-silver-600 mb-4 font-medium">Production Manager</p>
              <p className="text-body mb-6">
                Ensuring seamless production workflows and content accuracy, Kate manages
                our publishing operations with precision and attention to detail.
              </p>
              <div className="text-sm text-aviation-silver-600">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span>+44 (0)1279 714504</span>
                </div>
              </div>
            </Card>

            {/* Chris Carr */}
            <Card className="text-center">
              <div className="w-32 h-32 bg-publishing-gold-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="text-4xl font-bold text-publishing-gold-700">CC</div>
              </div>
              <h3 className="text-subsection mb-2">Chris Carr</h3>
              <p className="text-aviation-silver-600 mb-4 font-medium">Designer</p>
              <p className="text-body mb-6">
                Bringing creative vision to life, Chris combines artistic talent with
                technical expertise to deliver compelling visual solutions for our clients.
              </p>
              <div className="text-sm text-aviation-silver-600">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  {/* <span>Via main office</span> */}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-section mb-4">Our Values</h2>
            <p className="text-lead max-w-3xl mx-auto">
              Four decades of success built on unwavering principles and
              a commitment to excellence in everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-stansted-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Quality First</h3>
              <p className="text-body">Uncompromising standards in every project, from concept to completion.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Client Relationships</h3>
              <p className="text-body">Building lasting partnerships through trust, reliability, and exceptional service.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-publishing-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-publishing-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Innovation</h3>
              <p className="text-body">Embracing new technologies while preserving the craftsmanship of traditional publishing.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-aviation-silver-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-aviation-silver-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Value</h3>
              <p className="text-body">London-quality service at competitive prices, delivering exceptional value to our clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Facilities */}
      <section className="py-16 bg-aviation-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-section mb-6">Our Location</h2>
              <p className="text-body mb-6">
                Strategically located in Bishop&apos;s Stortford, Hertfordshire, our modern
                open-plan offices provide an ideal working environment close to the town
                center and railway station.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-body">Close to town center and railway station</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z" />
                  </svg>
                  <span className="text-body">Dedicated parking available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-stansted-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                  <span className="text-body">Modern open-plan office environment</span>
                </div>
              </div>
            </div>
            <Card>
              <h3 className="text-subsection mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="text-body">
                  <strong>Stansted News Limited</strong><br />
                  Bishop&apos;s Stortford<br />
                  Hertfordshire, UK
                </div>
                <div className="border-t pt-3">
                  <p className="text-sm text-aviation-silver-600 mb-2">Currently hiring:</p>
                  <ul className="text-sm text-body space-y-1">
                    <li>• Advertising sales positions</li>
                    <li>• Database research positions</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-stansted-blue-600 to-stansted-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section mb-6 text-white">Ready to Work with Us?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join the clients who have trusted us for decades. Experience the difference
            that 40 years of expertise can make for your publishing project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="large" className="bg-white text-stansted-blue-600 hover:bg-aviation-silver-50">
              Start a Conversation
            </Button>
            <Button href="/services" variant="secondary" size="large" className="border-white text-white hover:bg-white hover:text-stansted-blue-600">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
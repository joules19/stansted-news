import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ExternalLink from '@/components/ui/ExternalLink';

export default function Privacy() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-aviation-silver-100 to-aviation-silver-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6">
              <span className="inline-block bg-stansted-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Legal Information
              </span>
            </div>
            <h1 className="text-hero mb-6 max-w-4xl mx-auto">
              Privacy and Cookies Policy
            </h1>
            <p className="text-lead max-w-3xl mx-auto">
              Your privacy matters to us. This policy explains how we collect, use, and protect 
              your personal information across all Stansted News Limited websites and services.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <Card className="mb-8">
            <h2 className="text-section mb-6">About This Policy</h2>
            <p className="text-body mb-6">
              This privacy policy explains how any personal information collected when you use our web sites will be used by Stansted News Limited, the site owner. The policy is applicable to the following sites:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-body">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-stansted-blue-500 rounded-full"></div>
                  <span>Stansted News Limited (<ExternalLink href="https://www.stanstednews.com">www.stanstednews.com</ExternalLink>)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-stansted-blue-500 rounded-full"></div>
                  <span>Airframer (<ExternalLink href="https://www.airframer.com">www.airframer.com</ExternalLink>)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-stansted-blue-500 rounded-full"></div>
                  <span>Business Air News (<ExternalLink href="https://www.businessairnews.com">www.businessairnews.com</ExternalLink>)</span>
                </li>
              </ul>
              <ul className="space-y-2 text-body">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-stansted-blue-500 rounded-full"></div>
                  <span>Air Charter Expo (<ExternalLink href="https://www.aircharterexpo.com">www.aircharterexpo.com</ExternalLink>)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-stansted-blue-500 rounded-full"></div>
                  <span>Charter Broker (<ExternalLink href="https://www.charterbroker.aero">www.charterbroker.aero</ExternalLink>)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-stansted-blue-500 rounded-full"></div>
                  <span>Infant (<ExternalLink href="https://www.infantjournal.co.uk">www.infantjournal.co.uk</ExternalLink>)</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* Information Collection */}
          <Card className="mb-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h2 className="text-subsection mb-4">Information We Collect</h2>
                <p className="text-body mb-4">
                  The web sites collect information from you directly from your input and automatically from your use. This includes:
                </p>
                <div className="space-y-3">
                  <div className="bg-aviation-silver-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-aviation-silver-800 mb-2">Direct Information</h4>
                    <p className="text-sm text-aviation-silver-700">Email and postal contact details, order information, and site passwords</p>
                  </div>
                  <div className="bg-aviation-silver-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-aviation-silver-800 mb-2">Automatic Information</h4>
                    <p className="text-sm text-aviation-silver-700">IP address and browsing history within our sites</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Information Usage */}
          <Card className="mb-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-medical-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-medical-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <h2 className="text-subsection mb-4">How We Use Your Information</h2>
                <p className="text-body mb-4">
                  Your information may be used to enable us to contact you by email, telephone or post for the following purposes:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-medical-green-500 rounded-full"></div>
                    <span className="text-sm">Respond to your enquiries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-medical-green-500 rounded-full"></div>
                    <span className="text-sm">Offer customised content</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-medical-green-500 rounded-full"></div>
                    <span className="text-sm">Provide customised news by email</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-medical-green-500 rounded-full"></div>
                    <span className="text-sm">Promote our products and services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-medical-green-500 rounded-full"></div>
                    <span className="text-sm">Notify about changes or special offers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-medical-green-500 rounded-full"></div>
                    <span className="text-sm">Comply with legal obligations</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Information Sharing */}
          <Card className="mb-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-publishing-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-publishing-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-subsection mb-4">Sharing Your Information</h2>
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold text-green-800">Commitment to Privacy</span>
                  </div>
                  <p className="text-body">
                    Your information will not be shared with any third-party, except for those directly providing IT or postal mailing services to us.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Data Security & Cookies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Card>
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-10 h-10 bg-aviation-silver-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-aviation-silver-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3">Data Security</h3>
                  <p className="text-body">
                    We use a variety of physical and technical measures intended to safeguard personal information.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-10 h-10 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3">Cookies</h3>
                  <p className="text-body">
                    Cookies help us tailor your user experience and track shopping basket contents. Disabling cookies may affect site functionality.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="bg-gradient-to-br from-stansted-blue-50 to-stansted-blue-100 border-stansted-blue-200">
            <div className="text-center">
              <h2 className="text-subsection mb-4 text-stansted-blue-800">Questions About Your Privacy?</h2>
              <p className="text-body mb-6 text-stansted-blue-700">
                For further information or requests regarding your personal information and privacy, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/contact" variant="primary" className="bg-stansted-blue-600 hover:bg-stansted-blue-700">
                  Contact Us
                </Button>
                <Button href="/about" variant="secondary" className="border-stansted-blue-600 text-stansted-blue-600 hover:bg-stansted-blue-600 hover:text-white">
                  About Our Company
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
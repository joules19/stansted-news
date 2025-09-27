import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-aviation-silver-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold mb-4" style={{fontFamily: 'var(--font-serif)'}}>
              Stansted News Limited
            </div>
            <p className="text-aviation-silver-300 mb-4 max-w-md">
              Celebrating 40 years of publishing excellence. From aerospace to medical publications, 
              we deliver quality publishing services with London expertise at competitive prices.
            </p>
            <div className="flex space-x-4">
              <div className="bg-publishing-gold-500 text-aviation-silver-900 px-3 py-1 rounded-full text-sm font-semibold">
                40 Years of Excellence
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-aviation-silver-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-aviation-silver-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/publications" className="text-aviation-silver-300 hover:text-white transition-colors">Publications</Link></li>
              <li><Link href="/portfolio" className="text-aviation-silver-300 hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/careers" className="text-aviation-silver-300 hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-aviation-silver-300">
              <p>Bishop's Stortford</p>
              <p>Hertfordshire, UK</p>
              <p className="mt-4">
                <strong className="text-white">David Wright</strong><br />
                Managing Director<br />
                <a href="tel:+441279714502" className="hover:text-white transition-colors">
                  +44 (0)1279 714502
                </a>
              </p>
              <p>
                <strong className="text-white">Kate Woods</strong><br />
                Production Manager<br />
                <a href="tel:+441279714504" className="hover:text-white transition-colors">
                  +44 (0)1279 714504
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-aviation-silver-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-aviation-silver-400 text-sm">
            © {currentYear} Stansted News Limited. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-aviation-silver-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <span className="text-aviation-silver-600">|</span>
            <span className="text-aviation-silver-400 text-sm">
              Nominet Tag Holder
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
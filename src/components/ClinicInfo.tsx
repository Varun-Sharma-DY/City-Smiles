/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation, CheckCircle, Smartphone } from 'lucide-react';

export default function ClinicInfo() {
  const workingHours = [
    { days: 'Monday - Saturday', timing: '10:00 AM Onwards', status: 'Open' },
    { days: 'Sunday', timing: 'Closed / Only on Emergency Booking', status: 'Special Appointment' },
  ];

  return (
    <section id="clinic-info" className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent via-blue-50/10 to-transparent">
      {/* Visual background blobs */}
      <div className="absolute top-[20%] left-[-120px] w-80 h-80 bg-medical-blue/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-[20%] right-[-125px] w-96 h-96 bg-teal-150/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="location-header">
          <span className="text-xs font-bold text-medical-blue uppercase tracking-widest bg-medical-blue/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Visit Our Center
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-950 tracking-tight">
            Visit City Smiles Dental
          </h2>
          <div className="h-1 bg-gradient-to-r from-medical-blue to-medical-teal mx-auto mt-4 rounded-full w-16"></div>
          <p className="text-gray-600 mt-4 text-sm sm:text-base">
            सिटी स्माइल्स डेंटल (City Smiles Dental) is located on Sahastradhara Road - a premium, highly accessible, and central hub in Dehradun.
          </p>
        </div>

        {/* Master Bento Layout: Info Cards vs Map Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Address, Call Buttons and Working Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="clinic-detail-cards">
            
            {/* Primary Address panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/60 shadow-md space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-medical-blue/10 rounded-xl flex items-center justify-center text-medical-blue">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 font-serif">Physical Address</h3>
                  <p className="text-[10px] text-gray-600 font-semibold uppercase tracking-widest">Sahastradhara Road, Dehradun</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-lg font-serif font-semibold text-gray-900 leading-snug">
                  City Smiles Dental
                </p>
                <p className="text-xs font-bold text-medical-teal font-sans">
                  सिटी स्माइल्स डेंटल
                </p>
                <p className="text-sm text-gray-650 leading-relaxed font-medium">
                  Ground Floor, Delight Tower, Lane Number 5,<br />
                  Sahastradhara Road, Opp. Krishna Wedding Point,<br />
                  Vikas Lok, Dehradun, Uttarakhand 248013
                </p>
              </div>

              <div className="pt-4 border-t border-gray-150 flex items-center justify-between">
                <a
                  href="https://maps.google.com/?q=City+Smiles+Dental+Delight+Tower+Sahastradhara+Road+Dehradun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold text-medical-blue hover:text-medical-teal transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 mr-1.5" />
                  Get Navigation Directions
                </a>
              </div>
            </motion.div>

            {/* Timings Glass panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/60 shadow-md space-y-4"
              id="working-hours-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-medical-teal/10 rounded-xl flex items-center justify-center text-medical-teal">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 font-serif">Working Hours</h3>
                  <p className="text-[10px] text-gray-600 font-semibold uppercase tracking-widest">Appointment Guidelines</p>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {workingHours.map((row, i) => (
                  <div key={i} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-gray-500">{row.days}</span>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{row.timing}</p>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wide inline-block ${
                        row.status === 'Open' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick-Dial Urgent Contact Panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-dark p-6 rounded-2xl text-white shadow-xl flex items-center justify-between"
            >
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Direct Assistance</p>
                <p className="text-lg font-serif font-bold tracking-wide">+91 85349 90506</p>
                <p className="text-xs text-medical-light/80 font-medium">Click to dial / Message on WhatsApp</p>
              </div>
              <a
                href="tel:+918534990506"
                className="w-12 h-12 rounded-xl bg-medical-blue text-white flex items-center justify-center hover:bg-white hover:text-medical-blue transition-all"
              >
                <Smartphone className="w-5 h-5" />
              </a>
            </motion.div>

          </div>

          {/* Right Column: Google Maps Location frame built with clean overlays */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative group rounded-3xl overflow-hidden border-4 border-white shadow-2xl min-h-[380px] lg:min-h-full"
            id="map-visual-column"
          >
            {/* The real, embedded interactive Google Maps Iframe */}
            <iframe
              title="Google Map showing City Smiles Dental Dehradun"
              src="https://maps.google.com/maps?q=Ground+Floor%2C+Delight+Tower%2C+Lane+Number+5%2C+Sahastradhara+Road%2C+Opp.+Krishna+Wedding+Point%2C+Vikas+Lok%2C+Dehradun%2C+Uttarakhand+248013&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700 select-none"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Subtle glass dark float banner to give an elite curated designer hospital identity */}
            <div className="absolute top-4 left-4 right-4 pointer-events-none">
              <div className="glass-card px-4 py-3 rounded-xl border border-white/40 shadow-md inline-flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs font-bold text-gray-900 tracking-tight">Verified Google Location • Dehradun</span>
              </div>
            </div>

            {/* Accent gradient framing */}
            <div className="absolute inset-0 border-2 border-medical-blue/15 rounded-3xl pointer-events-none group-hover:border-medical-blue/30 transition-all"></div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

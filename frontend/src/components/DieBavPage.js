import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { ArrowRight, CheckCircle, Users, Shield, Clock, TrendingUp, Building, Briefcase, Globe } from "lucide-react";

const DieBavPage = () => {
  const benefits = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Rechtssicherheit",
      description: "100% konforme Umsetzung aller gesetzlichen Vorgaben"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Zeitersparnis",
      description: "Bis zu 90% weniger Verwaltungsaufwand für HR-Teams"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Skalierbarkeit", 
      description: "Wächst automatisch mit Ihrem Unternehmen mit"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Mitarbeiterzufriedenheit",
      description: "Attraktive Zusatzleistung zur Mitarbeiterbindung"
    }
  ];

  const features = [
    "Automatisierte Beitragsverwaltung",
    "Digitale Mitarbeiterkommunikation", 
    "Compliance-Management",
    "Reporting & Analytics",
    "Mobile App für Mitarbeiter",
    "24/7 Online-Portal"
  ];

  return (
    <div className="min-h-screen bg-acencia">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-acencia py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Content - Hero Text */}
              <div className="lg:col-span-7">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-heading font-semibold text-white mb-6 leading-tight tracking-tight text-left">
                  Wir machen <span className="text-orange-important">bAV</span><br />
                  <span className="text-orange-important">einfach!</span>
                </h1>

                <p className="text-xl text-acencia-blue-light mb-8 max-w-2xl leading-relaxed">
                  Entlasten Sie Ihr HR-Team mit unserer vollautomatisierten, digitalen All-in-One-Plattform für die betriebliche Altersvorsorge.
                </p>

                {/* Clean Benefits List */}
                <div className="space-y-4 mb-10">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-acencia-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white font-medium">
                      100% digitale Verwaltung
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-acencia-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white font-medium">
                      Vollautomatisierte Prozesse
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-acencia-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white font-medium">
                      DSGVO-konform & rechtssicher
                    </span>
                  </div>
                </div>

                {/* Professional CTA Button */}
                <div>
                  <button 
                    onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                    className="bg-acencia-orange hover:bg-acencia-orange-light text-white px-6 py-3 rounded-lg font-medium text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
                  >
                    <span>Jetzt starten</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Content - Video & Features */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* Video Placeholder Space */}
                <div className="bg-white border border-gray-200 rounded-lg h-48 flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 hover:border-acencia-orange group">
                  <div className="text-center">
                    <svg className="w-12 h-12 mx-auto mb-2 text-blue-readable group-hover:text-acencia-orange transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm text-blue-readable font-medium group-hover:text-acencia-orange transition-colors duration-300">Video ansehen</span>
                  </div>
                </div>
                
                {/* Professional Onboarding Card - Softer Green Theme */}
                <div style={{background: 'linear-gradient(to right, #22c55e, #16a34a)', border: '1px solid #15803d', borderRadius: '8px', padding: '16px', boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)'}} className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      
                      <div>
                        <h3 className="text-base font-heading font-semibold text-white">
                          <span className="text-white">0,00 €</span> Onboarding
                        </h3>
                        <p className="text-sm text-green-50">
                          Bis zum <span className="font-medium">01.01.2027</span>
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-xs text-green-50 uppercase tracking-wide font-medium">
                        Kostenfrei
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Warum digitale bAV?
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Die Vorteile einer modernen, automatisierten betrieblichen Altersvorsorge
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-acencia to-acencia-blue rounded-lg flex items-center justify-center group-hover:from-acencia-orange group-hover:to-acencia-orange-light transition-all duration-300">
                    <div className="text-white">
                      {benefit.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-blue-readable text-lg font-heading font-semibold mb-2 group-hover:text-acencia-orange transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-blue-readable leading-relaxed text-sm group-hover:text-acencia-blue transition-colors duration-300">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-heading font-semibold text-white mb-6 tracking-tight">
                Alles aus einer Hand
              </h2>
              <p className="text-acencia-blue-light mb-8 leading-relaxed">
                Von der rechtlichen Prüfung bis zur täglichen Verwaltung - wir übernehmen alle Aspekte 
                Ihrer betrieblichen Altersvorsorge und machen sie vollständig digital.
              </p>
              
              <div className="space-y-3 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-acencia-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-white font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                className="bg-acencia-orange hover:bg-acencia-orange-light text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 flex items-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Kostenlose Beratung buchen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Content - Stats */}
            <div className="bg-white rounded-lg p-8 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform">
              <h3 className="text-blue-readable text-2xl font-heading font-semibold mb-6 tracking-tight">
                Unsere Erfolgszahlen
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Building className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-2xl font-bold">500+</div>
                    <div className="text-blue-readable text-sm opacity-70">Betreute Unternehmen</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Users className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-2xl font-bold">25.000+</div>
                    <div className="text-blue-readable text-sm opacity-70">Verwaltete Verträge</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Briefcase className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-2xl font-bold">30+</div>
                    <div className="text-blue-readable text-sm opacity-70">Jahre Erfahrung</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Globe className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-2xl font-bold">100%</div>
                    <div className="text-blue-readable text-sm opacity-70">Digital & automatisiert</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="bg-white rounded-lg p-8 text-center border border-gray-200 hover:border-acencia-orange hover:shadow-xl transition-all duration-300">
            <h2 className="text-blue-readable text-3xl font-heading font-semibold mb-4 tracking-tight">
              Bereit für die digitale bAV?
            </h2>
            <p className="text-blue-readable mb-8 max-w-2xl mx-auto leading-relaxed">
              Lassen Sie uns gemeinsam Ihre betriebliche Altersvorsorge modernisieren. 
              Kostenlose Beratung und unverbindliche Erstanalyse.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                className="bg-acencia-orange hover:bg-acencia-orange-light text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Jetzt Termin vereinbaren</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <Link 
                to="/kontakt"
                className="border border-acencia-orange text-acencia-orange hover:bg-acencia-orange hover:text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Kontakt aufnehmen</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DieBavPage;
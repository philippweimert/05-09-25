import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { ArrowRight, CheckCircle, Heart, Shield, Clock, Users, Building, TrendingUp, Star } from "lucide-react";

const BkvPage = () => {
  const benefits = [
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Gesundheitsvorsorge",
      description: "Umfassende Krankenversicherungsleistungen für Ihre Mitarbeiter"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Rechtssicherheit",
      description: "100% konforme Umsetzung aller gesetzlichen Bestimmungen"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Schnelle Abwicklung",
      description: "Digitale Prozesse für maximale Effizienz"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Mitarbeiterbindung",
      description: "Attraktive Zusatzleistung zur Personalgewinnung"
    }
  ];

  const features = [
    "Digitale Antragstellung",
    "Automatische Beitragsverwaltung",
    "Online-Portal für Mitarbeiter",
    "Umfassende Beratung",
    "Individuelle Tarifgestaltung",
    "24/7 Kundenservice"
  ];

  const coverageOptions = [
    {
      title: "Basis-Schutz",
      features: ["Ambulante Behandlung", "Zahnvorsorge", "Sehhilfen", "Heilpraktiker"]
    },
    {
      title: "Komfort-Schutz", 
      features: ["Basis-Schutz +", "Stationäre Behandlung", "Chefarztbehandlung", "Einzelzimmer"]
    },
    {
      title: "Premium-Schutz",
      features: ["Komfort-Schutz +", "Auslandsschutz", "Vorsorgeuntersuchungen", "Alternative Heilmethoden"]
    }
  ];

  return (
    <div className="min-h-screen bg-acencia">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-acencia py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div style={{background: '#00ff00', padding: '10px', textAlign: 'center', margin: '10px 0'}}>
            <strong style={{color: '#000000'}}>✅ BkvPage NEUE VERSION GELADEN ✅</strong>
          </div>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-semibold text-white mb-6 leading-tight tracking-tight">
              Die <span className="text-orange-important">bKV</span>
            </h1>
            <p className="text-xl text-acencia-blue-light mb-4 leading-relaxed">
              Betriebliche Krankenversicherung - Gesundheit als Benefit
            </p>
            <p className="text-base text-white max-w-3xl mx-auto leading-relaxed">
              Bieten Sie Ihren Mitarbeitern erstklassige Gesundheitsleistungen und stärken Sie 
              gleichzeitig Ihre Arbeitgeberattraktivität. Unsere bKV-Lösungen sind flexibel und digital.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Warum betriebliche Krankenversicherung?
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Die Vorteile einer modernen bKV für Unternehmen und Mitarbeiter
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

      {/* Coverage Options */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Unsere bKV-Pakete
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Wählen Sie das passende Leistungspaket für Ihr Unternehmen
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coverageOptions.map((option, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group"
              >
                <div className="text-center mb-6">
                  <h3 className="text-blue-readable text-xl font-heading font-semibold mb-2 group-hover:text-acencia-orange transition-colors duration-300">
                    {option.title}
                  </h3>
                </div>
                
                <ul className="space-y-3">
                  {option.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-acencia-orange flex-shrink-0" />
                      <span className="text-blue-readable text-sm group-hover:text-acencia-blue transition-colors duration-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button 
                    onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                    className="w-full bg-acencia-orange hover:bg-acencia-orange-light text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 transform"
                  >
                    Beratung vereinbaren
                  </button>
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
                Digitale bKV-Verwaltung
              </h2>
              <p className="text-acencia-blue-light mb-8 leading-relaxed">
                Unsere digitale Plattform macht die Verwaltung Ihrer betrieblichen Krankenversicherung 
                so einfach wie nie zuvor. Alles online, alles automatisiert.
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
                <span>Kostenlose Demo buchen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Content - Stats */}
            <div className="bg-white rounded-lg p-8 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform">
              <h3 className="text-blue-readable text-2xl font-heading font-semibold mb-6 tracking-tight">
                bKV Vorteile im Überblick
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <TrendingUp className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-lg font-semibold">Steuervorteile</div>
                    <div className="text-blue-readable text-sm opacity-70">Bis zu 600€ pro Mitarbeiter steuerfrei</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Users className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-lg font-semibold">Mitarbeiterbindung</div>
                    <div className="text-blue-readable text-sm opacity-70">Deutlich höhere Zufriedenheit</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Building className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-lg font-semibold">Arbeitgeberimage</div>
                    <div className="text-blue-readable text-sm opacity-70">Attraktiverer Arbeitgeber</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Star className="w-8 h-8 text-acencia-orange" />
                  <div>
                    <div className="text-blue-readable text-lg font-semibold">Qualität</div>
                    <div className="text-blue-readable text-sm opacity-70">Premium Gesundheitsleistungen</div>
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
              Starten Sie mit der bKV
            </h2>
            <p className="text-blue-readable mb-8 max-w-2xl mx-auto leading-relaxed">
              Verbessern Sie die Gesundheitsversorgung Ihrer Mitarbeiter und stärken Sie gleichzeitig 
              Ihre Position als attraktiver Arbeitgeber.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                className="bg-acencia-orange hover:bg-acencia-orange-light text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Jetzt Beratung buchen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <Link 
                to="/kontakt"
                className="border border-acencia-orange text-acencia-orange hover:bg-acencia-orange hover:text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Mehr Informationen</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BkvPage;
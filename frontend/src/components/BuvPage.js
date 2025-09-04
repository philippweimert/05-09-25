import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { ArrowRight, CheckCircle, Umbrella, Shield, Clock, Users, Building, TrendingUp, Heart, AlertTriangle } from "lucide-react";

const BuvPage = () => {
  const benefits = [
    {
      icon: <Umbrella className="w-5 h-5" />,
      title: "Umfassender Schutz",
      description: "Vollständige Absicherung bei Berufsunfähigkeit für alle Mitarbeiter"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Rechtssicherheit",
      description: "100% konforme Umsetzung aller gesetzlichen Bestimmungen"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Schnelle Abwicklung",
      description: "Digitale Prozesse für maximale Effizienz und schnelle Leistung"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Mitarbeitervorsorge",
      description: "Wichtige Zusatzleistung für die finanzielle Sicherheit"
    }
  ];

  const features = [
    "Digitale Risikoprüfung",
    "Automatische Beitragsverwaltung",
    "Online-Portal für Mitarbeiter",
    "Professionelle Schadenabwicklung",
    "Individuelle Leistungsgestaltung",
    "24/7 Notfall-Hotline"
  ];

  const riskFactors = [
    {
      title: "Psychische Erkrankungen",
      percentage: "43%",
      description: "Häufigste Ursache für Berufsunfähigkeit"
    },
    {
      title: "Erkrankungen des Skeletts",
      percentage: "21%", 
      description: "Rücken- und Gelenkprobleme"
    },
    {
      title: "Krebs",
      percentage: "15%",
      description: "Verschiedene Krebserkrankungen"
    },
    {
      title: "Herz-Kreislauf",
      percentage: "9%",
      description: "Herzinfarkt, Schlaganfall etc."
    }
  ];

  return (
    <div className="min-h-screen bg-acencia">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-acencia py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-semibold text-white mb-6 leading-tight tracking-tight">
              Die <span className="text-orange-important">bUV</span>
            </h1>
            <p className="text-xl text-acencia-blue-light mb-4 leading-relaxed">
              Betriebliche Berufsunfähigkeitsversicherung - Schutz für Ihre wertvollste Ressource
            </p>
            <p className="text-base text-white max-w-3xl mx-auto leading-relaxed">
              Jeder vierte Arbeitnehmer wird berufsunfähig. Bieten Sie Ihren Mitarbeitern finanzielle Sicherheit 
              und stärken Sie gleichzeitig Ihre Arbeitgeberattraktivität mit unserer digitalen bUV-Lösung.
            </p>
          </div>
        </div>
      </section>

      {/* Risk Statistics */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Warum Berufsunfähigkeitsschutz wichtig ist
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Die häufigsten Ursachen für Berufsunfähigkeit in Deutschland
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {riskFactors.map((risk, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group text-center"
              >
                <div className="text-blue-readable text-3xl font-bold mb-2 group-hover:text-acencia-orange transition-colors duration-300">
                  {risk.percentage}
                </div>
                <h3 className="text-blue-readable text-lg font-heading font-semibold mb-2 group-hover:text-acencia-orange transition-colors duration-300">
                  {risk.title}
                </h3>
                <p className="text-blue-readable text-sm leading-relaxed group-hover:text-acencia-blue transition-colors duration-300">
                  {risk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Vorteile der betrieblichen BU-Versicherung
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Warum eine bUV für Unternehmen und Mitarbeiter sinnvoll ist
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
                Digitale bUV-Verwaltung
              </h2>
              <p className="text-acencia-blue-light mb-8 leading-relaxed">
                Unsere digitale Plattform macht die Verwaltung Ihrer betrieblichen Berufsunfähigkeitsversicherung 
                transparent und effizient. Von der Antragstellung bis zur Leistungsabwicklung.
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

            {/* Right Content - Important Info */}
            <div className="bg-white rounded-lg p-8 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform">
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-acencia-orange mr-3" />
                <h3 className="text-blue-readable text-2xl font-heading font-semibold tracking-tight">
                  Wichtige Fakten
                </h3>
              </div>
              
              <div className="space-y-6">
                <div className="border-l-4 border-acencia-orange pl-4">
                  <div className="text-blue-readable text-lg font-semibold">25% Risiko</div>
                  <div className="text-blue-readable text-sm opacity-70">Jeder 4. Arbeitnehmer wird berufsunfähig</div>
                </div>
                
                <div className="border-l-4 border-acencia-orange pl-4">
                  <div className="text-blue-readable text-lg font-semibold">43 Jahre</div>
                  <div className="text-blue-readable text-sm opacity-70">Durchschnittsalter bei Berufsunfähigkeit</div>
                </div>
                
                <div className="border-l-4 border-acencia-orange pl-4">
                  <div className="text-blue-readable text-lg font-semibold">30% Ersatz</div>
                  <div className="text-blue-readable text-sm opacity-70">Nur 30% Einkommensersatz durch gesetzliche Rente</div>
                </div>
                
                <div className="border-l-4 border-acencia-orange pl-4">
                  <div className="text-blue-readable text-lg font-semibold">Steuervorteile</div>
                  <div className="text-blue-readable text-sm opacity-70">Beiträge können steuerlich optimiert werden</div>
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
              Schützen Sie Ihre Mitarbeiter vor Berufsunfähigkeit
            </h2>
            <p className="text-blue-readable mb-8 max-w-2xl mx-auto leading-relaxed">
              Eine betriebliche Berufsunfähigkeitsversicherung ist eine der wichtigsten Vorsorgelösungen. 
              Lassen Sie uns gemeinsam eine passende Lösung für Ihr Unternehmen entwickeln.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                className="bg-acencia-orange hover:bg-acencia-orange-light text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Jetzt Risikoanalyse buchen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <Link 
                to="/kontakt"
                className="border border-acencia-orange text-acencia-orange hover:bg-acencia-orange hover:text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Weitere Informationen</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BuvPage;
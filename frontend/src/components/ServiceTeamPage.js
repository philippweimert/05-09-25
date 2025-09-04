import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { ArrowRight, Mail, Phone, Award, Users, Clock, Star, MessageCircle, CheckCircle } from "lucide-react";

const ServiceTeamPage = () => {
  const teamMembers = [
    {
      name: "Uwe Weimert",
      role: "Geschäftsführer & bAV-Experte",
      specialties: ["Strategische Beratung", "Komplexe Unternehmensstrukturen", "Compliance"],
      experience: "30+ Jahre",
      email: "uwe.weimert@acencia.de"
    },
    {
      name: "Sarah Müller",
      role: "Senior bAV-Beraterin",
      specialties: ["Mittelstandslösungen", "Digitale Implementierung", "Change Management"],
      experience: "12+ Jahre", 
      email: "sarah.mueller@acencia.de"
    },
    {
      name: "Thomas Schmidt", 
      role: "Technical Consultant",
      specialties: ["IT-Integration", "Datenmigrationen", "Systemoptimierung"],
      experience: "8+ Jahre",
      email: "thomas.schmidt@acencia.de"
    },
    {
      name: "Lisa Wagner",
      role: "Customer Success Manager", 
      specialties: ["Kundenbetreuung", "Prozessoptimierung", "Training & Support"],
      experience: "6+ Jahre",
      email: "lisa.wagner@acencia.de"
    }
  ];

  const serviceAreas = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Strategische Beratung",
      description: "Entwicklung individueller bAV-Strategien für Ihr Unternehmen"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Implementierung",
      description: "Vollständige Umsetzung und Integration in Ihre HR-Prozesse"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Ongoing Support",
      description: "Kontinuierliche Betreuung und Optimierung Ihrer bAV-Lösung"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Mitarbeiterkommunikation",
      description: "Professionelle Kommunikation und Schulung Ihrer Mitarbeiter"
    }
  ];

  const supportStats = [
    { number: "< 2h", label: "Durchschnittliche Antwortzeit" },
    { number: "98%", label: "Kundenzufriedenheit" }, 
    { number: "24/7", label: "Online-Portal Verfügbarkeit" },
    { number: "500+", label: "Betreute Unternehmen" }
  ];

  return (
    <div className="min-h-screen bg-acencia">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-acencia py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-semibold text-white mb-6 leading-tight tracking-tight">
              Unser <span className="text-orange-important">Service-Team</span>
            </h1>
            <p className="text-xl text-acencia-blue-light mb-4 leading-relaxed">
              Erfahrene Experten für Ihre betriebliche Altersvorsorge
            </p>
            <p className="text-base text-white max-w-3xl mx-auto leading-relaxed">
              Unser Team vereint jahrzehntelange Branchenerfahrung mit moderner Technologie-Expertise. 
              Wir begleiten Sie von der Strategieentwicklung bis zur täglichen Verwaltung.
            </p>
          </div>
        </div>
      </section>

      {/* Support Stats */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {supportStats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 text-center border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform"
              >
                <div className="text-blue-readable text-3xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-readable text-sm opacity-70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Lernen Sie unser Team kennen
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Unsere Experten verfügen über umfassende Erfahrung in allen Bereichen der betrieblichen Altersvorsorge
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-8 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-blue-readable text-xl font-heading font-semibold mb-1 group-hover:text-acencia-orange transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-blue-readable text-sm opacity-70 mb-2">
                      {member.role}
                    </p>
                    <p className="text-acencia-orange text-sm font-medium">
                      {member.experience}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-acencia to-acencia-blue rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-blue-readable text-sm font-semibold mb-3">Spezialgebiete:</h4>
                  <div className="space-y-2">
                    {member.specialties.map((specialty, specialtyIndex) => (
                      <div key={specialtyIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-acencia-orange flex-shrink-0" />
                        <span className="text-blue-readable text-sm">
                          {specialty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                  <Mail className="w-4 h-4 text-acencia-orange" />
                  <a 
                    href={`mailto:${member.email}`}
                    className="text-blue-readable text-sm hover:text-acencia-orange transition-colors duration-300"
                  >
                    {member.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-semibold text-white mb-4 tracking-tight">
              Unsere Service-Bereiche
            </h2>
            <p className="text-acencia-blue-light max-w-2xl mx-auto">
              Comprehensive Betreuung in allen Phasen Ihrer bAV-Journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serviceAreas.map((area, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 border border-gray-200 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-acencia to-acencia-blue rounded-lg flex items-center justify-center group-hover:from-acencia-orange group-hover:to-acencia-orange-light transition-all duration-300">
                    <div className="text-white">
                      {area.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-blue-readable text-lg font-heading font-semibold mb-2 group-hover:text-acencia-orange transition-colors duration-300">
                      {area.title}
                    </h3>
                    <p className="text-blue-readable leading-relaxed text-sm group-hover:text-acencia-blue transition-colors duration-300">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-acencia py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8">
          <div className="bg-white rounded-lg p-8 text-center border border-gray-200 hover:border-acencia-orange hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-center mb-6">
              <Phone className="w-8 h-8 text-acencia-orange mr-3" />
              <h2 className="text-blue-readable text-3xl font-heading font-semibold tracking-tight">
                Direkte Beratung gewünscht?
              </h2>
            </div>
            
            <p className="text-blue-readable mb-8 max-w-2xl mx-auto leading-relaxed">
              Unser Service-Team steht Ihnen für alle Fragen rund um die betriebliche Altersvorsorge zur Verfügung. 
              Vereinbaren Sie einen unverbindlichen Beratungstermin.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
                className="bg-acencia-orange hover:bg-acencia-orange-light text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Termin vereinbaren</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <Link 
                to="/kontakt"
                className="border border-acencia-orange text-acencia-orange hover:bg-acencia-orange hover:text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-lg hover:-translate-y-0.5 transform"
              >
                <span>Kontakt aufnehmen</span>
              </Link>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-acencia-orange" />
                  <span className="text-blue-readable text-sm">+49 (0) 6703 80611-80</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-acencia-orange" />
                  <span className="text-blue-readable text-sm">info@acencia.de</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceTeamPage;
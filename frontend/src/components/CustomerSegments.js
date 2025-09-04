import React from "react";
import { Rocket, Building, Building2, ArrowRight } from "lucide-react";

const CustomerSegments = () => {
  const segments = [
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Start-up",
      subtitle: "5-50 Mitarbeiter",
      description: "Flexible und skalierbare bAV-Lösungen für junge Unternehmen mit schnellem Wachstum"
    },
    {
      icon: <Building className="w-6 h-6" />,
      title: "Mittelstand",
      subtitle: "50-1000 Mitarbeiter",
      description: "Bewährte Konzepte für etablierte mittelständische Betriebe mit komplexeren Anforderungen"
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Konzern",
      subtitle: "1000+ Mitarbeiter",
      description: "Komplexe Enterprise-Lösungen für große Unternehmensstrukturen mit höchsten Anforderungen"
    }
  ];

  return (
    <section className="bg-acencia py-16 md:py-20">
      {/* ACENCIA Container: Max-width 1200px with proper padding */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        {/* ACENCIA Header with proper typography hierarchy */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-white mb-6 tracking-tight leading-tight">
            Für jede Unternehmensgröße
          </h2>
          <p className="text-lg text-acencia-blue-light max-w-2xl mx-auto leading-relaxed font-normal">
            Maßgeschneiderte bAV-Lösungen, die mit Ihrem Unternehmen wachsen
          </p>
        </div>

        {/* ACENCIA 12-column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {segments.map((segment, index) => (
            <div 
              key={index} 
              className="md:col-span-4 bg-white border border-gray-200 rounded-lg p-8 hover:border-acencia-orange hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-out group transform"
            >
              {/* ACENCIA Icon Design */}
              <div className="w-14 h-14 bg-gradient-to-br from-acencia to-acencia-blue rounded-xl flex items-center justify-center mb-6 group-hover:from-acencia-orange group-hover:to-acencia-orange-light transition-all duration-300 shadow-md group-hover:scale-110 transform">
                <div className="text-white group-hover:text-white transition-colors duration-300">
                  {segment.icon}
                </div>
              </div>
              
              {/* ACENCIA Content Typography */}
              <div className="mb-8">
                <h3 style={{color: '#001f3c', fontWeight: '600'}} className="text-2xl font-heading tracking-tight group-hover:text-acencia-orange transition-colors duration-300">
                  {segment.title}
                </h3>
                <p style={{color: '#88a9c3', fontSize: '14px'}} className="font-medium mb-4 tracking-wide uppercase group-hover:text-acencia transition-colors duration-300">
                  {segment.subtitle}
                </p>
                <p style={{color: '#001f3c', lineHeight: '1.6'}} className="font-normal text-base group-hover:text-acencia-blue transition-colors duration-300">
                  {segment.description}
                </p>
              </div>

              {/* ACENCIA Button */}
              <button 
                className="w-full bg-acencia-orange border border-acencia-orange hover:bg-acencia-orange-light hover:border-acencia-orange-light text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 ease-out flex items-center justify-center space-x-2 hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-acencia-orange focus:ring-offset-2 group"
                onClick={() => window.open('https://outlook.office365.com/owa/calendar/ACENCIAde@acencia.de/bookings/', '_blank')}
              >
                <span>Beratung vereinbaren</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerSegments;
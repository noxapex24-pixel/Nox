import React from 'react';
import { Code2, Layout, Cpu, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  services: Service[];
  onSelectService?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-8 h-8 text-blue-600" />;
      case 'Layout':
        return <Layout className="w-8 h-8 text-blue-600" />;
      case 'Cpu':
      default:
        return <Cpu className="w-8 h-8 text-blue-600" />;
    }
  };

  return (
    <section id="services" className="relative py-24 bg-[#f0f0ee] overflow-hidden border-t border-gray-200/80">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal variant="fade-up" duration={800}>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>WHAT I DO</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              From idea to <span className="text-blue-600">interface.</span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg font-light max-w-xl mx-auto">
              Specialized engineering and design services tailored for high-impact digital experiences.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Premium Service Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ScrollReveal key={service.number} variant="card-stagger" delay={120 + idx * 140} duration={800}>
              <div
                onClick={() => onSelectService && onSelectService(service.title)}
                className="group relative bg-[#EDEDED] p-8 sm:p-10 rounded-2xl border border-gray-300/60 shadow-sm flex flex-col justify-between cursor-pointer transition-all duration-300 hover:bg-white hover:border-blue-400 hover:-translate-y-1.5 hover:shadow-lg h-full"
              >
                <div>
                  {/* Header line with number & icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-3xl font-bold text-gray-400 group-hover:text-blue-600 transition-colors">
                      {service.number}
                    </span>
                    <div className="p-3 rounded-xl bg-white border border-gray-200/80 group-hover:border-blue-300 shadow-sm transition-all">
                      {getIcon(service.iconName)}
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="mt-8 text-2xl font-bold italic text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-gray-600 text-base leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer action indicator */}
                <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between text-xs font-mono text-gray-500 group-hover:text-blue-600 transition-colors">
                  <span>EXPLORE CAPABILITIES</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

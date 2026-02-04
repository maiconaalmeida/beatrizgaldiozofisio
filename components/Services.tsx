
import React from 'react';
import { services } from '../constants';
import { Icon } from './icons';

const ServiceCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center">
        <div className="bg-brand-teal-light p-4 rounded-full mb-6">
            <Icon name={icon} className="w-10 h-10 text-brand-teal" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-brand-teal-dark">{title}</h3>
        <p className="text-brand-text leading-relaxed">{description}</p>
    </div>
);

const Services: React.FC = () => {
    return (
        <section id="services" className="py-20 bg-brand-gray-light">
            <div className="container mx-auto px-6 max-w-screen-xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-brand-teal-dark">Nossos Serviços</h2>
                    <p className="text-lg text-brand-text mt-4 max-w-3xl mx-auto">
                        Oferecemos um atendimento completo e humanizado para atender às suas necessidades específicas.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

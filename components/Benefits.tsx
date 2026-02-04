
import React from 'react';
import { benefits } from '../constants';
import { Icon } from './icons';

const BenefitCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 bg-brand-teal-light p-3 rounded-full">
            <Icon name={icon} className="w-8 h-8 text-brand-teal" />
        </div>
        <div>
            <h3 className="text-xl font-semibold mb-1 text-brand-teal-dark">{title}</h3>
            <p className="text-brand-text">{description}</p>
        </div>
    </div>
);


const Benefits: React.FC = () => {
    return (
        <section id="benefits" className="py-20 bg-brand-gray-light">
            <div className="container mx-auto px-6 max-w-screen-xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-brand-teal-dark">Vantagens do Atendimento Domiciliar</h2>
                    <p className="text-lg text-brand-text mt-4 max-w-3xl mx-auto">
                        Descubra por que a fisioterapia em casa é a melhor escolha para sua recuperação.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                    {benefits.map((benefit, index) => (
                        <BenefitCard key={index} {...benefit} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;

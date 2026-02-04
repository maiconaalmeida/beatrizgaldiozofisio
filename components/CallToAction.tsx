
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const CallToAction: React.FC = () => {
    return (
        <section className="bg-brand-teal text-white py-20">
            <div className="container mx-auto px-6 text-center max-w-screen-md">
                <h2 className="text-4xl font-bold mb-4">Pronto para Iniciar sua Jornada de Recuperação?</h2>
                <p className="text-xl mb-8 font-light">
                    Dê o primeiro passo para uma vida com mais saúde, movimento e sem dor. A Dra. Beatriz está pronta para ajudar você.
                </p>
                <a 
                    href={WHATSAPP_LINK}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block bg-white text-brand-teal font-bold py-4 px-10 rounded-lg text-lg hover:bg-brand-gray-light transition-transform duration-300 ease-in-out hover:scale-105"
                >
                    Fale Conosco Pelo WhatsApp
                </a>
            </div>
        </section>
    );
};

export default CallToAction;

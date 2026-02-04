
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-brand-teal-dark text-white py-8">
            <div className="container mx-auto px-6 text-center max-w-screen-xl">
                <p>&copy; {currentYear} Dra. Beatriz Galdiozo - Fisioterapia Domiciliar.</p>
                <p className="text-sm text-brand-gray-dark mt-2">Todos os direitos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;

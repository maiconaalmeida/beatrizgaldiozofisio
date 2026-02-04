
import React, { useState } from 'react';
import { WHATSAPP_LINK } from '../constants';

const Logo: React.FC = () => (
    <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
        <svg className="w-10 h-10 text-brand-teal" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" fill="#eaf6f8" stroke="#2d8b9e" strokeWidth="4"/><path d="M31 18L24 22L17 18" stroke="#2d8b9e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="M24 22V34" stroke="#2d8b9e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="M31 18C31 15.7909 29.2091 14 27 14H21C18.7909 14 17 15.7909 17 18" stroke="#2d8b9e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div className='flex flex-col'>
            <span className="self-center text-xl font-semibold whitespace-nowrap text-brand-teal">Dra. Beatriz Galdiozo</span>
            <span className="text-xs font-light tracking-widest text-brand-text">FISIOTERAPIA DOMICILIAR</span>
        </div>
    </a>
);

const NavLinks: React.FC<{className?: string}> = ({className}) => (
    <ul className={`font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 ${className}`}>
        <li><a href="#services" className="block py-2 px-3 text-brand-text rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-brand-teal md:p-0">Serviços</a></li>
        <li><a href="#about" className="block py-2 px-3 text-brand-text rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-brand-teal md:p-0">Sobre Mim</a></li>
        <li><a href="#faq" className="block py-2 px-3 text-brand-text rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-brand-teal md:p-0">Dúvidas</a></li>
    </ul>
);

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <nav className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Logo />
                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-white bg-brand-teal hover:bg-brand-teal-dark focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors duration-300">
                        Agendar Consulta
                    </a>
                    <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200" aria-controls="navbar-sticky" aria-expanded={isOpen}>
                        <span className="sr-only">Abrir menu</span>
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/></svg>
                    </button>
                </div>
                <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`} id="navbar-sticky">
                    <NavLinks />
                </div>
            </nav>
        </header>
    );
};

export default Header;

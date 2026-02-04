
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const WhatsappButton: React.FC = () => {
    return (
        <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 z-50 flex items-center justify-center group"
            aria-label="Fale conosco no WhatsApp"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.456l-6.354 1.688zM9.426 6.362c.202-.452.887-.452 1.09.001l.004.009.435 1.013c.189.442.02.96-.355 1.194l-.69.46c-.44.293-.572.937-.282 1.378.375.58 1.417 2.128 2.544 3.255s2.675 2.169 3.255 2.544c.44.29.1.157 1.378-.282l.46-.69c.234-.375.752-.544 1.194-.355l1.013.435.009.004c.452.202.452.887 0 1.09l-1.013.435c-.442.189-.96.02-1.194-.355l-.46-.69c-.293-.44-.937-.572-1.378-.282-.58.375-2.128 1.417-3.255 2.544s-2.169 2.675-2.544 3.255c-.29.44.157.1 1.282-1.378l-.69-.46c-.375-.234-.544-.752-.355-1.194l.435-1.013.004-.009z"/>
            </svg>
            <span className="absolute right-full mr-4 px-3 py-2 bg-gray-700 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Agende sua Consulta
            </span>
        </a>
    );
};

export default WhatsappButton;

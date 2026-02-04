
import React, { useState } from 'react';
import { faqs } from '../constants';

const FaqItem: React.FC<{ faq: { question: string; answer: string }; isOpen: boolean; onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-brand-gray-dark">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-6"
            >
                <h3 className="text-lg font-medium text-brand-text">{faq.question}</h3>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <p className="pb-6 text-brand-text leading-relaxed">
                    {faq.answer}
                </p>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-screen-lg">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-brand-teal-dark">Dúvidas Frequentes</h2>
                    <p className="text-lg text-brand-text mt-4">
                        Respostas para as perguntas mais comuns sobre o atendimento.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    {faqs.map((faq, index) => (
                        <FaqItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;

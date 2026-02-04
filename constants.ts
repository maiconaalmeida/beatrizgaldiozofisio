
export const WHATSAPP_NUMBER = "5517992198649";
export const WHATSAPP_MESSAGE = "Olá! Gostaria de agendar uma consulta de fisioterapia domiciliar com a Dra. Beatriz Galdiozo.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const services = [
    {
        icon: 'HeartIcon',
        title: "Reabilitação Funcional e Geriatria",
        description: "Foco na manutenção da autonomia e prevenção de quedas, com treinos de marcha, equilíbrio e atividades de vida diária (AVDs).",
    },
    {
        icon: 'HandRaisedIcon',
        title: "Tratamento de Dores Agudas e Crônicas",
        description: "Abordagem com foco osteopático para tratar a causa da dor, utilizando manipulação articular e liberação miofascial.",
    },
    {
        icon: 'ShieldCheckIcon',
        title: "Fisioterapia Pós-Operatória",
        description: "Atendimento especializado para pacientes em recuperação de cirurgias, incluindo drenagem linfática e reabilitação ortopédica.",
    },
    {
        icon: 'UserGroupIcon',
        title: "Reabilitação Neurológica",
        description: "Atendimento neurofuncional para pacientes pós-AVC, com Parkinson ou Alzheimer, focando na plasticidade neural e mobilidade.",
    },
    {
        icon: 'ComputerDesktopIcon',
        title: "Ergonomia Domiciliar (Consultoria)",
        description: "Consultoria para ajuste do posto de trabalho em home office, com correção postural e orientação para prevenir lesões.",
    },
];

export const benefits = [
    {
        icon: 'HomeIcon',
        title: 'Conforto do seu Lar',
        description: 'Receba atendimento de alta qualidade sem sair de casa, em um ambiente familiar e seguro.'
    },
    {
        icon: 'ClockIcon',
        title: 'Flexibilidade de Horários',
        description: 'Agende suas sessões nos horários mais convenientes para a sua rotina, sem se preocupar com deslocamento.'
    },
    {
        icon: 'SparklesIcon',
        title: 'Atendimento Personalizado',
        description: 'Um plano de tratamento exclusivo, 100% focado nas suas necessidades e objetivos individuais.'
    },
    {
        icon: 'ShieldExclamationIcon',
        title: 'Segurança e Prevenção',
        description: 'Minimizamos os riscos de quedas e adaptamos os exercícios ao seu ambiente doméstico.'
    }
];

export const faqs = [
    {
        question: "Como posso agendar uma consulta?",
        answer: "É muito simples! Basta clicar em qualquer um dos botões 'Agendar Consulta' nesta página. Você será redirecionado para o nosso WhatsApp para conversarmos e marcarmos o melhor horário para você."
    },
    {
        question: "Quais são as vantagens do atendimento domiciliar?",
        answer: "O atendimento domiciliar oferece conforto, conveniência, segurança e um tratamento totalmente personalizado e focado nas suas necessidades e no seu ambiente, otimizando a sua recuperação."
    },
    {
        question: "O atendimento é apenas para idosos?",
        answer: "Não. Embora tenhamos grande experiência com geriatria, atendemos pacientes de diversas idades, incluindo casos pós-operatórios, dores crônicas, reabilitação neurológica e consultoria ergonômica."
    },
    {
        question: "Preciso ter algum equipamento em casa?",
        answer: "Não se preocupe. A Dra. Beatriz leva todos os materiais e equipamentos portáteis necessários para a realização da sua sessão de fisioterapia com total qualidade e segurança."
    }
];

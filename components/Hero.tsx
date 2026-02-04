const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex items-center min-h-[60vh] bg-cover bg-center"
      style={{ backgroundImage: "url('/assets/banner.png')" }}
    >
      <div className="absolute inset-0 bg-brand-teal/80"></div>

      <div className="relative container mx-auto px-6 text-left text-white max-w-screen-xl">
        <div className="w-full md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Fisioterapia Domiciliar com Qualidade e Conforto
          </h1>

          <p className="text-lg mb-8">
            Atendimento especializado pela Dra. Beatriz Galdiozo no conforto do seu lar.
          </p>

          <a
            href="https://wa.me/5517992198649"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-brand-teal font-bold py-4 px-10 rounded-lg hover:scale-105 transition"
          >
            Agende sua Avaliação
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

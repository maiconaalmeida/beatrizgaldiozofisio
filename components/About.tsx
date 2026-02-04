const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="/assets/beatriz.png"
          alt="Dra. Beatriz Galdiozo"
          className="rounded-2xl shadow-lg w-full max-w-sm mx-auto"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">
            Sobre a Dra. Beatriz Galdiozo
          </h2>

          <p className="text-lg leading-relaxed">
            Fisioterapeuta especializada em atendimento domiciliar, oferecendo cuidado
            humanizado, seguro e focado na recuperação funcional do paciente.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

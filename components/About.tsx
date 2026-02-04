import { useEffect, useState } from "react";

const testimonials = [
  { name: "Mariana Lopes", text: "A Dra. Beatriz é extremamente atenciosa e profissional. Minha recuperação foi surpreendente." },
  { name: "Carlos Henrique", text: "Atendimento humano, pontual e muito eficaz. Recomendo de olhos fechados." },
  { name: "Fernanda Souza", text: "Nunca pensei que fisioterapia em casa pudesse ser tão completa e profissional." },
  { name: "Roberto Almeida", text: "A Dra. Beatriz devolveu minha qualidade de vida." },
  { name: "Juliana Martins", text: "Excelente conhecimento técnico aliado a um cuidado humano incrível." },
  { name: "Paulo Sérgio", text: "Profissional dedicada, explica tudo com clareza e passa muita confiança." },
  { name: "Camila Rocha", text: "Melhor decisão que tomei foi escolher a Dra. Beatriz para meu tratamento." },
  { name: "André Pacheco", text: "Resultados visíveis em poucas sessões." },
  { name: "Luciana Freitas", text: "Muito comprometida com a evolução do paciente." },
  { name: "Eduardo Nogueira", text: "Atendimento domiciliar de altíssimo nível." },
  { name: "Renata Silva", text: "Sempre pontual, organizada e extremamente capacitada." },
  { name: "Felipe Costa", text: "Senti melhora real desde a primeira semana." },
  { name: "Patrícia Ramos", text: "Uma fisioterapeuta que realmente se importa com o paciente." },
  { name: "Daniel Moreira", text: "Tratamento personalizado e eficiente." },
  { name: "Vanessa Azevedo", text: "Profissional exemplar, recomendo para toda a família." },
  { name: "Marcelo Batista", text: "Cuidado humanizado faz toda a diferença, e ela entrega isso." },
  { name: "Aline Furtado", text: "Recuperação rápida e acompanhamento impecável." },
  { name: "Rafael Teixeira", text: "Extremamente ética e dedicada." },
  { name: "Simone Pires", text: "Atendimento confortável, seguro e muito eficiente." },
  { name: "Bruno Cavalcante", text: "Referência em fisioterapia domiciliar." }
];

const About = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-3xl font-bold mb-6">
          Sobre a Dra. Beatriz Galdiozo
        </h2>

        <p className="text-lg leading-relaxed mb-12">
          Fisioterapeuta especializada em atendimento domiciliar, oferecendo cuidado
          humanizado, seguro e focado na recuperação funcional do paciente.
        </p>

        <div className="relative bg-white shadow-lg rounded-2xl p-8 min-h-[160px] flex flex-col items-center justify-center">
          <p className="text-lg italic mb-4 transition-all duration-500">
            “{testimonials[index].text}”
          </p>

          <span className="font-semibold text-brand-teal">
            — {testimonials[index].name}
          </span>
        </div>

        <div className="flex justify-center gap-3 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? "bg-brand-teal" : "bg-gray-300"
              }`}
              aria-label={`Depoimento ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

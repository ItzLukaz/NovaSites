import { CheckCircle2 } from "lucide-react";

const About = () => {
  const differentials = [
    "Design moderno e responsivo",
    "Otimização para motores de busca (SEO)",
    "Suporte técnico dedicado",
    "Prazos de entrega garantidos",
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Sobre a{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NovaSites
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Somos uma agência digital especializada em criar experiências
                web excepcionais. Nossa missão é transformar ideias em soluções
                digitais que impulsionam o sucesso dos nossos clientes.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Com uma equipe de profissionais experientes e apaixonados por
                tecnologia, desenvolvemos projetos que combinam design
                inovador, funcionalidade e performance.
              </p>
            </div>

            <div className="gradient-card p-8 rounded-2xl shadow-card">
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Nossos Diferenciais
              </h3>
              <ul className="space-y-4">
                {differentials.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/90 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

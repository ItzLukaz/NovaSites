import { Globe, Layout, Target, Share2 } from "lucide-react";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Criação de Páginas Web",
      description:
        "Desenvolvimento de páginas web modernas, responsivas e otimizadas para todos os dispositivos.",
    },
    {
      icon: Layout,
      title: "Sites Completos",
      description:
        "Soluções completas para sua presença online, desde o design até a implementação final.",
    },
    {
      icon: Target,
      title: "Landing Pages",
      description:
        "Páginas de conversão otimizadas para maximizar seus resultados e gerar mais leads.",
    },
    {
      icon: Share2,
      title: "Gestão de Redes Sociais",
      description:
        "Gerenciamento profissional das suas redes sociais para aumentar seu alcance e engajamento.",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Nossos{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Serviços
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos soluções completas para transformar sua presença digital
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div key={index} className="animate-fade-in">
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

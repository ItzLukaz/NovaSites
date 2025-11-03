import ProjectCard from "./ProjectCard";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

const Portfolio = () => {
  const projects = [
    {
      image: portfolio1,
      title: "E-commerce Moderno",
      description:
        "Plataforma completa de vendas online com integração de pagamentos e gestão de estoque.",
    },
    {
      image: portfolio2,
      title: "Landing Page de Conversão",
      description:
        "Página otimizada para captação de leads com design focado em conversão.",
    },
    {
      image: portfolio3,
      title: "Site Corporativo",
      description:
        "Website institucional responsivo com área administrativa e blog integrado.",
    },
  ];

  return (
    <section id="portfolio" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Nosso{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Portfólio
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Conheça alguns dos projetos que desenvolvemos com excelência
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div key={index} className="animate-fade-in">
              <ProjectCard
                image={project.image}
                title={project.title}
                description={project.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

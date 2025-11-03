import { LucideIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServiceCard = ({ icon: Icon, title, description }: ServiceCardProps) => {
  return (
    <Card className="gradient-card shadow-card hover:shadow-card-hover transition-smooth group cursor-pointer border-border/50">
      <CardHeader className="text-center p-6 md:p-8">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-bounce">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-xl md:text-2xl mb-3 text-foreground group-hover:text-primary transition-smooth">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground text-base">
          {description}
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default ServiceCard;

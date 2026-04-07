import { Construction, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PortalPlaceholderProps {
  title: string;
  description?: string;
}

export default function PortalPlaceholder({ title, description }: PortalPlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-primary/8 flex items-center justify-center">
          <Construction className="w-9 h-9 text-primary/60" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-warning animate-pulse" />
      </div>
      <h2 className="text-2xl font-bold font-display mb-2">{title}</h2>
      <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
        {description || "This section is being built. Full functionality coming soon."}
      </p>
      <Button variant="outline" size="sm" className="mt-6 gap-2 text-muted-foreground hover:text-foreground">
        Notify me when ready <ArrowRight className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}

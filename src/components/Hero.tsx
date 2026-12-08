import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/main-home-hero-new.webp";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

export const Hero = () => {
  const productCount = useCounterAnimation({ end: 500, duration: 2000, suffix: '+' });
  const responseTime = useCounterAnimation({ end: 24, duration: 1800, suffix: 'hrs' });
  const ecoFriendly = useCounterAnimation({ end: 100, duration: 2000, suffix: '%' });
  const stats = [
    { label: "Product Options", ...productCount },
    { label: "Quick Response", ...responseTime },
    { label: "Eco-Friendly", ...ecoFriendly },
  ];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-background pb-[clamp(0.75rem,3svh,2rem)] pt-[calc(106px+clamp(0.625rem,2.3svh,1.5rem))] md:pb-[clamp(1rem,4svh,3.5rem)] md:pt-[calc(147px+clamp(0.75rem,4svh,3.5rem))]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10 opacity-30" />

      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-7xl gap-y-3 text-center md:grid-cols-2 md:grid-rows-[auto_auto_auto] md:items-center md:gap-x-8 md:gap-y-[clamp(1rem,3svh,2rem)] md:text-left lg:gap-x-10 xl:gap-x-16">
          <div className="space-y-2 md:col-start-1 md:row-start-1 md:space-y-3 lg:space-y-[clamp(0.75rem,2svh,1.5rem)]">
            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-1.5 sm:py-2">
              <Star className="h-3.5 w-3.5 shrink-0 text-primary fill-primary" />
              <span className="text-[11px] font-medium text-foreground sm:text-sm">Trusted by 5,000+ Businesses Worldwide</span>
            </div>
            <h1 className="text-[clamp(1.5rem,6.5vw,2.5rem)] font-bold leading-[1.1] tracking-tight text-foreground md:text-[clamp(2rem,4.5vw,3.75rem)] lg:text-[clamp(2.5rem,7svh,3.75rem)]">
              Premium Custom
              <br />
              <span className="text-primary">Packaging Solutions</span>
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-snug text-muted-foreground sm:text-base md:mx-0 lg:text-lg">
              Custom boxes for retail, shipping, and gifts. Choose your size, material, and finish.
            </p>
          </div>

          <img
            src={heroImage}
            alt="Custom packaging boxes in a range of shapes and finishes"
            width={1024}
            height={682}
            fetchPriority="high"
            className="mx-auto h-auto w-auto max-h-[min(24svh,20rem)] max-w-full rounded-lg border border-border/50 object-contain min-[375px]:max-h-[min(29svh,20rem)] md:col-start-2 md:row-span-3 md:row-start-1 md:max-h-[52svh]"
          />

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 md:col-start-1 md:row-start-2 md:justify-start">
            <Button asChild size="lg" className="gradient-primary group h-10 px-2.5 text-xs sm:h-11 sm:px-4 sm:text-sm lg:px-6 lg:text-base">
              <a href="#quote">
                Request a Quote
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-10 border-border px-2.5 text-xs hover:bg-accent sm:h-11 sm:px-4 sm:text-sm lg:px-6 lg:text-base">
              <a href="#products">View Solutions</a>
            </Button>
          </div>

          <div className="mx-auto grid w-full max-w-xl grid-cols-3 gap-2 border-t border-border/60 pt-3 md:col-start-1 md:row-start-3 md:mx-0 md:max-w-none md:gap-4 lg:pt-[clamp(0.75rem,3svh,1.5rem)]">
            {stats.map(({ label, ref, count }) => (
              <div key={label} ref={ref} className="space-y-1">
                <div className="text-xl font-bold text-foreground sm:text-2xl lg:text-3xl">{count}</div>
                <div className="text-[11px] font-medium text-muted-foreground sm:text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

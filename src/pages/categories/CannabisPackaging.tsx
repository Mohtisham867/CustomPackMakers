import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { InstantQuoteFormCompact } from "@/components/InstantQuoteFormCompact";
import { BrandRating } from "@/components/BrandRating";
import { Card, CardContent } from "@/components/ui/card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from "react-router-dom";
import heroImage from "@/assets/industry/cannabis-packaging/hero.webp";
import cannabisTinctureBoxes from "@/assets/industry/cannabis-packaging/tincture-boxes.webp";
import cannabisVapePackaging from "@/assets/industry/cannabis-packaging/vape-packaging.webp";
import cannabisSeedPackaging from "@/assets/industry/cannabis-packaging/seed-packaging.webp";
import cannabisCigaretteBoxes from "@/assets/industry/cannabis-packaging/Cannabis Cigarette Boxes.webp";
import cannabisMylarBags from "@/assets/industry/cannabis-packaging/mylar-bags.webp";
import cannabisFlowerPackaging from "@/assets/industry/cannabis-packaging/flower-packaging.webp";
import cannabisCartridgePackaging from "@/assets/industry/marijuana-packaging/cartridge-packaging.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Cannabis Tincture Boxes", image: cannabisTinctureBoxes, description: "Custom tincture packaging with certified child-resistant features and compliant regulatory labeling.", link: "/industries/cannabis-packaging/cannabis-tincture-boxes" },
  { name: "Cannabis Vape Packaging", image: cannabisVapePackaging, description: "Premium vape pen boxes designed for secure product display and high-impact retail brand visibility.", link: "/industries/cannabis-packaging/cannabis-vape-packaging" },
  { name: "Cannabis Seed Packaging", image: cannabisSeedPackaging, description: "Moisture-proof seed containers with custom high-definition printing and detailed strain information.", link: "/industries/cannabis-packaging/cannabis-seed-packaging" },
  { name: "Cannabis Cigarette Boxes", image: cannabisCigaretteBoxes, description: "Pre-roll cigarette packaging with secure child-resistant closures and professional custom branding.", link: "/industries/cannabis-packaging/cannabis-cigarette-boxes" },
  { name: "Cannabis Mylar Bags", image: cannabisMylarBags, description: "Smell-proof mylar bags with custom graphics, resealable zippers, and high-barrier protection features.", link: "/industries/cannabis-packaging/cannabis-mylar-bags" },
  { name: "Cannabis Flower Packaging", image: cannabisFlowerPackaging, description: "Airtight flower containers designed to preserve freshness, aroma, and potency for a premium experience.", link: "/industries/cannabis-packaging/cannabis-flower-packaging" },
  { name: "Cannabis Cartridge Packaging", image: cannabisCartridgePackaging, description: "Secure cartridge boxes with custom inserts for maximum protection and professional display during shipping.", link: "/industries/cannabis-packaging/cannabis-cartridge-packaging" },
];

const CannabisPackaging = () => {
  return (
    <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[120px] md:mt-[160px]">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/industries">All Industries</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Cannabis Packaging</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Split Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 items-start">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Cannabis Packaging
              </h1>
              <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                Elevate your cannabis brand with our compliant, child-resistant packaging solutions.
                From vape cartridges to flower containers, we deliver premium custom boxes that meet
                regulatory requirements while showcasing your brand identity with professional printing
                and secure, tamper-evident closures.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={heroImage}
                    alt="Cannabis Packaging"
                    className="w-full h-full object-cover" loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="flex justify-end">
              <InstantQuoteFormCompact customProducts={relatedProducts.map(p => p.name)} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      <section className="py-16 bg-accent/20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Prove The Quality Experience Of Cannabis Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Discover our range of compliant cannabis packaging solutions designed for safety, freshness, and brand impact.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {relatedProducts.map((product, index) => (
              <Link key={index} to={product.link} className="block">
                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
                  <CardContent className="p-0">
                    <div className="h-48 lg:h-72 w-full bg-gray-50 rounded-t-lg overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy"
                      />
                    </div>
                    <div className="p-4 border-t border-border">
                      <h3 className="font-semibold text-foreground text-sm mb-2">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Rating */}

      <BrandRating />

      <QuoteForm />

      <SEOContent>
        <Helmet>
          <title>Cannabis Packaging | CustomPackMakers</title>
          <meta name="description" content="Share the retail container dimensions and the placement required for branding, warnings and batch information." />
        </Helmet>
        <h2>Choosing Cannabis Packaging</h2>
        <p>Share the retail container dimensions and the placement required for branding, warnings and batch information. Ask about the packaging requirements for your market before approving the final structure and artwork.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default CannabisPackaging;

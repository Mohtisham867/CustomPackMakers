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

import heroImage from "@/assets/industry/cigarette-boxes/hero.webp";
import eCigaretteBoxes from "@/assets/industry/cigarette-boxes/e-cigarette-boxes.webp";
import hempCigaretteBoxes from "@/assets/industry/cigarette-boxes/hemp-cigarette-boxes.webp";
import paperCigaretteBoxes from "@/assets/industry/cigarette-boxes/paper-cigarette-boxes.webp";
import cardboardCigaretteBoxes from "@/assets/industry/cigarette-boxes/cardboard-cigarette-boxes.webp";
import blankCigaretteBoxes from "@/assets/industry/cigarette-boxes/blank-cigarette-boxes.webp";
import disposableCigaretteBoxes from "@/assets/industry/cigarette-boxes/disposable-cigarette-boxes.webp";
import lighterBoxes from "@/assets/industry/cigarette-boxes/lighter-boxes.webp";
import emptyCigaretteBoxes from "@/assets/industry/cigarette-boxes/empty-cigarette-boxes.webp";
import cigaretteDisplayBoxes from "@/assets/industry/cigarette-boxes/cigarette-display-boxes.webp";
import cardboardCigarBoxes from "@/assets/industry/cigarette-boxes/cardboard-cigar-boxes.webp";
import cigaretteCartons from "@/assets/industry/cigarette-boxes/cigarette-cartons.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Custom E-Cigarette Boxes", image: eCigaretteBoxes, link: "/industries/cigarette-boxes/custom-e-cigarette-boxes", description: "Modern packaging for electronic cigarettes featuring sleek designs and high-quality protective finishes" },
  { name: "Custom Hemp Cigarette Boxes", image: hempCigaretteBoxes, link: "/industries/cigarette-boxes/custom-hemp-cigarette-boxes", description: "Eco-friendly hemp cigarette packaging offering natural appeal and sustainable material construction" },
  { name: "Paper Cigarette Boxes", image: paperCigaretteBoxes, link: "/industries/cigarette-boxes/paper-cigarette-boxes", description: "Classic paper cigarette packaging featuring elegant finishes and professional retail presentation" },
  { name: "Cardboard Cigarette Boxes", image: cardboardCigaretteBoxes, link: "/industries/cigarette-boxes/cardboard-cigarette-boxes", description: "Sturdy cardboard packaging with premium print quality designed for durability and shelf impact" },
  { name: "Blank Cigarette Boxes", image: blankCigaretteBoxes, link: "/industries/cigarette-boxes/blank-cigarette-boxes", description: "Plain white cigarette boxes ready for your fully custom branding and artistic graphic designs" },
  { name: "Disposable Cigarette Boxes", image: disposableCigaretteBoxes, link: "/industries/cigarette-boxes/disposable-cigarette-boxes", description: "Single-use packaging solutions for convenience, portability, and high-impact branding possibilities" },
  { name: "Lighter Boxes", image: lighterBoxes, link: "/industries/cigarette-boxes/lighter-boxes", description: "Custom lighter packaging with clear window display options and professional retail-ready branding" },
  { name: "Empty Cigarette Boxes", image: emptyCigaretteBoxes, link: "/industries/cigarette-boxes/empty-cigarette-boxes", description: "Empty boxes ready for efficient product filling, featuring durable board and secure closure designs" },
  { name: "Cigarette Display Boxes", image: cigaretteDisplayBoxes, link: "/industries/cigarette-boxes/cigarette-display-boxes", description: "Retail display stands designed for maximum brand visibility and organized product merchandising" },
  { name: "Cardboard Cigar Boxes", image: cardboardCigarBoxes, link: "/industries/cigarette-boxes/cardboard-cigar-boxes", description: "Premium cigar packaging featuring luxury finishes and robust materials for high-end retail presentation" },
  { name: "Cigarette Cartons", image: cigaretteCartons, link: "/industries/cigarette-boxes/cigarette-cartons", description: "Bulk cigarette carton packaging designed for secure wholesale distribution and prominent branding" },
];

const CigaretteBoxes = () => {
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
                  <Link to="/industries">Industries</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Cigarette Boxes</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Section with Split Layout */}
      <section className="py-12 bg-background border-b border-slate-100">
        <div className="container mx-auto px-4">
          {/* Split Layout */}
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Content */}
            <div className="flex-1 space-y-6 lg:space-y-0">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Cigarette Boxes
              </h1>
              <p className="text-[16px] text-muted-foreground mb-8 leading-relaxed max-w-2xl">
                Elevate your tobacco brand with our premium custom cigarette boxes. Our durable packaging solutions offer exceptional protection while showcasing your brand identity with high-quality printing and finishes. From sleek flip-top designs to classic soft packs, we deliver packaging that stands out on retail shelves and reinforces brand recognition.
              </p>
              <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                <img
                  src={heroImage}
                  alt="Custom Cigarette Boxes Collection"
                  className="w-full h-full object-cover" loading="lazy"
                />
              </div>
            </div>

            {/* Right Form */}
            <div className="flex-shrink-0">
              <InstantQuoteFormCompact customProducts={relatedProducts.map(p => p.name)} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Prove The Quality Experience Of Cigarette Products
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            Explore our comprehensive range of cigarette packaging solutions designed for durability, compliance, and brand impact.
          </p>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {relatedProducts.map((product, index) => (
              <Link key={index} to={product.link}>
                <Card
                  className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                >
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="w-full aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                      />
                    </div>
                    <div className="p-4 border-t border-border flex-grow">
                      <h3 className="font-semibold text-foreground text-sm mb-2">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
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

      {/* Quote Form */}
      {/* Brand Rating */}
      <BrandRating />
      <QuoteForm />
      <SEOContent>
        <Helmet>
          <title>Cigarette Boxes | CustomPackMakers</title>
          <meta name="description" content="Begin with the pack count and layout of each unit." />
        </Helmet>
        <h2>Choosing Cigarette Boxes</h2>
        <p>Begin with the pack count and layout of each unit. Reserve uninterrupted space for required information and barcode placement before finalizing the graphics and closure.</p>
      </SEOContent>

      <Footer />
    </div>
  );
};

export default CigaretteBoxes;

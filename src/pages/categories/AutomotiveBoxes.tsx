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
import automotiveBoxesHero from "@/assets/industry/automotive-boxes/Automotive Boxes hero.webp";

// Import professional product images
import carAccessoriesBoxes from "@/assets/industry/automotive-boxes/car-accessories-boxes.webp";
import sparePartsBoxes from "@/assets/industry/automotive-boxes/spare-parts-boxes.webp";
import lubricantPackaging from "@/assets/industry/automotive-boxes/lubricant-packaging.webp";
import electronicComponentBoxes from "@/assets/industry/automotive-boxes/electronic-component-boxes.webp";
import brakePadsPackaging from "@/assets/industry/automotive-boxes/brake-pads-packaging.webp";
import airFilterBoxes from "@/assets/industry/automotive-boxes/air-filter-boxes.webp";
import toolKitBoxes from "@/assets/industry/automotive-boxes/tool-kit-boxes.webp";
import tireAccessoriesPackaging from "@/assets/industry/automotive-boxes/tire-accessories-packaging.webp";
import headlightBoxes from "@/assets/industry/automotive-boxes/headlight-boxes.webp";
import carCleaningKitsBoxes from "@/assets/industry/automotive-boxes/car-cleaning-kits-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Car Accessories Boxes", image: carAccessoriesBoxes, description: "Premium packaging for automotive accessories ensuring protection and professional retail presentation", link: "/industries/automotive-boxes/car-accessories-boxes" },
  { name: "Spare Parts Boxes", image: sparePartsBoxes, description: "Durable boxes designed to protect spare parts during storage and shipping with reinforced construction", link: "/industries/automotive-boxes/spare-parts-boxes" },
  { name: "Lubricant Packaging Boxes", image: lubricantPackaging, description: "Leak-proof and sturdy packaging solutions for oils, lubricants, and automotive fluids", link: "/industries/automotive-boxes/lubricant-packaging-boxes" },
  { name: "Electronic Component Boxes", image: electronicComponentBoxes, description: "Anti-static and shock-resistant packaging for sensitive automotive electronic components", link: "/industries/automotive-boxes/electronic-component-boxes" },
  { name: "Brake Pads Packaging", image: brakePadsPackaging, description: "Heavy-duty packaging designed to handle the weight and abrasive nature of brake pads", link: "/industries/automotive-boxes/brake-pads-packaging" },
  { name: "Air Filter Boxes", image: airFilterBoxes, description: "Custom sized boxes to maintain the shape and integrity of air filters during transport", link: "/industries/automotive-boxes/air-filter-boxes" },
  { name: "Tool Kit Boxes", image: toolKitBoxes, description: "Organized and rugged packaging solutions for automotive tool sets and emergency kits", link: "/industries/automotive-boxes/tool-kit-boxes" },
  { name: "Tire Accessories Packaging", image: tireAccessoriesPackaging, description: "Versatile packaging for tire accessories, from valve caps to repair kits", link: "/industries/automotive-boxes/tire-accessories-packaging" },
  { name: "Headlight Boxes", image: headlightBoxes, description: "Protective packaging with cushioning for fragile headlights and automotive lighting", link: "/industries/automotive-boxes/headlight-boxes" },
  { name: "Car Cleaning Kits Boxes", image: carCleaningKitsBoxes, description: "Water-resistant and attractive packaging for car care and detailing kits", link: "/industries/automotive-boxes/car-cleaning-kits-boxes" },
];

const AutomotiveBoxes = () => {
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
                <BreadcrumbPage>Automotive Boxes</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Top Split Section */}
      <main className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 mb-12 items-start">
            {/* Left Side */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Automotive Boxes
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Protect your automotive parts and accessories with our custom-designed packaging solutions.
                Built with durable, industrial-grade materials, our automotive boxes ensure safe storage and
                shipping of car parts, tools, and accessories.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={automotiveBoxesHero}
                    alt="Custom Automotive Boxes Collection"
                    className="w-full h-full object-cover" loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Instant Quote Form */}
            <div className="flex justify-end">
              <InstantQuoteFormCompact customProducts={relatedProducts.map(p => p.name)} />
            </div>
          </div>

          {/* Related Products Section */}
          <section className="mt-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Prove The Quality Experience Of Automotive Products
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Explore our comprehensive range of custom automotive packaging solutions designed to
              protect your parts, elevate your brand, and provide exceptional durability for your products.
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <Link key={index} to={product.link} className="block h-full">
                  <Card
                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                  >
                    <CardContent className="p-0">
                      <div className="w-full aspect-square overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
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
          </section>
        </div>
      </main>

      {/* Main Quote Form at Bottom */}
      {/* Brand Rating */}
      <BrandRating />
      <QuoteForm />
      <SEOContent>
        <Helmet>
          <title>Automotive Boxes | CustomPackMakers</title>
          <meta name="description" content="List the part dimensions, weight and attachment points before choosing an automotive box." />
        </Helmet>
        <h2>Choosing Automotive Boxes</h2>
        <p>List the part dimensions, weight and attachment points before choosing an automotive box. A fitted insert keeps metal components from shifting, and a clear part number on the outside makes stock easier to identify.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default AutomotiveBoxes;

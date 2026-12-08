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

// Import hero image
import beverageHeroImage from "@/assets/industry/beverage-boxes/hero.webp";

// Import beverage product images
import coffeePackaging from "@/assets/industry/beverage-boxes/Coffee packaging.webp";
import teaBoxes from "@/assets/industry/beverage-boxes/tea-boxes.webp";
import wineBoxes from "@/assets/industry/beverage-boxes/Wine boxes.webp";
import beerPackaging from "@/assets/industry/beverage-boxes/beer-packaging.webp";
import juiceBoxes from "@/assets/industry/beverage-boxes/juice-boxes.webp";
import sodaPackaging from "@/assets/industry/beverage-boxes/soda-packaging.webp";
import energyDrinkBoxes from "@/assets/industry/beverage-boxes/energy-drink-boxes.webp";
import waterBottlePackaging from "@/assets/industry/beverage-boxes/water-bottle-packaging.webp";
import milkPackaging from "@/assets/industry/beverage-boxes/milk-packaging.webp";
import smoothiePackaging from "@/assets/industry/beverage-boxes/smoothie-packaging.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Coffee Packaging", image: coffeePackaging, description: "Premium coffee boxes and bags designed to preserve freshness with airtight seals and elegant branding", link: "/industries/beverage-boxes/coffee-packaging" },
  { name: "Tea Boxes", image: teaBoxes, description: "Elegant tea gift packaging featuring compartments for tea varieties and sophisticated presentation design", link: "/industries/beverage-boxes/tea-boxes" },
  { name: "Wine Boxes", image: wineBoxes, description: "Luxury wine bottle packaging with protective inserts and premium finishes for gifting and retail display", link: "/industries/beverage-boxes/wine-boxes" },
  { name: "Beer Packaging", image: beerPackaging, description: "Craft beer carriers and boxes designed for multi-pack presentation with sturdy handle construction", link: "/industries/beverage-boxes/beer-packaging" },
  { name: "Juice Boxes", image: juiceBoxes, description: "Colorful juice carton packaging with vibrant graphics and moisture-resistant coating for freshness", link: "/industries/beverage-boxes/juice-boxes" },
  { name: "Soda Packaging", image: sodaPackaging, description: "Multi-pack soda carriers featuring convenient handles and reinforced construction for heavy loads", link: "/industries/beverage-boxes/soda-packaging" },
  { name: "Energy Drink Boxes", image: energyDrinkBoxes, description: "Dynamic energy drink packaging with bold designs and protective features for can or bottle formats", link: "/industries/beverage-boxes/energy-drink-boxes" },
  { name: "Water Bottle Packaging", image: waterBottlePackaging, description: "Water bottle carriers and boxes offering eco-friendly materials and convenient multi-pack configurations", link: "/industries/beverage-boxes/water-bottle-packaging" },
  { name: "Milk Packaging", image: milkPackaging, description: "Dairy product packaging solutions with food-safe materials and refrigeration-friendly design features", link: "/industries/beverage-boxes/milk-packaging" },
  { name: "Smoothie Packaging", image: smoothiePackaging, description: "Fresh smoothie bottle carriers with insulated options and attractive branding for health-conscious consumers", link: "/industries/beverage-boxes/smoothie-packaging" },
];

const BeverageBoxes = () => {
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
                <BreadcrumbPage>Beverage Boxes</BreadcrumbPage>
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
                Beverage Boxes
              </h1>
              <p className="text-muted-foreground leading-relaxed text-[16px]">
                Elevate your beverage brand with premium custom packaging designed for freshness and appeal.
                Our food-safe boxes protect coffee, tea, wine, and soft drinks while showcasing your brand.
                From elegant wine gift boxes to practical multi-pack carriers, customize packaging.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={beverageHeroImage}
                    alt="Custom Beverage Boxes Collection"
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
              Prove The Quality Experience Of Beverage Products
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Explore our comprehensive range of custom beverage packaging solutions designed to
              protect your drinks, elevate your brand, and provide exceptional presentation.
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <Link key={index} to={product.link}>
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
          <title>Beverage Boxes | CustomPackMakers</title>
          <meta name="description" content="Choose a box around the bottle or cup shape and the number of units per order." />
        </Helmet>
        <h2>Choosing Beverage Boxes</h2>
        <p>Choose a box around the bottle or cup shape and the number of units per order. For glass bottles, specify individual compartments so the containers cannot touch in transit.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default BeverageBoxes;

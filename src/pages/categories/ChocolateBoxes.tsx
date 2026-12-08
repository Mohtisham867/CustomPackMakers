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
import heroImage from "@/assets/industry/chocolate-boxes/chocolate-boxes-hero.webp";
import artisanChocolateBox from "@/assets/industry/chocolate-boxes/Artisan Chocolate Box.webp";
import chocolateMilkBoxes from "@/assets/industry/chocolate-boxes/chocolate-milk-boxes.webp";
import chocolateCandyBoxes from "@/assets/industry/chocolate-boxes/chocolate-candy-boxes.webp";
import luxuryChocolateBoxes from "@/assets/industry/chocolate-boxes/luxury-chocolate-boxes.webp";
import chocolateBombBoxes from "@/assets/industry/chocolate-boxes/chocolate-bomb-boxes.webp";
import chocolateGiftBoxes from "@/assets/industry/chocolate-boxes/chocolate-gift-boxes.webp";
import christmasChocolateBoxes from "@/assets/industry/chocolate-boxes/christmas-chocolate-boxes.webp";
import mushroomChocolateBarPackaging from "@/assets/industry/chocolate-boxes/Mushroom Chocolate Bar Packaging.webp";
import chocolateBarPackaging from "@/assets/industry/chocolate-boxes/Chocolate Bar Packaging.webp";
import chocolateSubscriptionBox from "@/assets/industry/chocolate-boxes/chocolate-subscription-box.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Artisan Chocolate Box", image: artisanChocolateBox, description: "Handcrafted boxes for premium artisan chocolates featuring delicate compartmentalized inserts for protection", link: "/industries/chocolate-boxes/artisan-chocolate-box" },
  { name: "Chocolate Milk Boxes", image: chocolateMilkBoxes, description: "Custom packaging for chocolate milk products designed with moisture-resistant materials and vibrant graphics", link: "/industries/chocolate-boxes/chocolate-milk-boxes" },
  { name: "Chocolate Candy Boxes", image: chocolateCandyBoxes, description: "Vibrant boxes for chocolate candies and treats offering clear window displays and colorful brand storytelling", link: "/industries/chocolate-boxes/chocolate-candy-boxes" },
  { name: "Luxury Chocolate Boxes", image: luxuryChocolateBoxes, description: "Premium packaging for high-end chocolate brands utilizing rigid board and elegant foil-stamping finishes", link: "/industries/chocolate-boxes/luxury-chocolate-boxes" },
  { name: "Chocolate Bomb Boxes", image: chocolateBombBoxes, description: "Specialized packaging for hot chocolate bombs with secure internal cradles to prevent breakage during transit", link: "/industries/chocolate-boxes/chocolate-bomb-boxes" },
  { name: "Chocolate Gift Boxes", image: chocolateGiftBoxes, description: "Elegant gift-ready chocolate packaging with sophisticated ribbon closures and luxury unboxing experiences", link: "/industries/chocolate-boxes/chocolate-gift-boxes" },
  { name: "Christmas Chocolate Boxes", image: christmasChocolateBoxes, description: "Festive holiday-themed chocolate packaging featuring seasonal colors and protective festive-themed inserts", link: "/industries/chocolate-boxes/christmas-chocolate-boxes" },
  { name: "Mushroom Chocolate Bar Packaging", image: mushroomChocolateBarPackaging, description: "Trendy packaging for mushroom-infused chocolates with specialized safety seals and unique brand aesthetics", link: "/industries/chocolate-boxes/mushroom-chocolate-bar-packaging" },
  { name: "Chocolate Bar Packaging", image: chocolateBarPackaging, description: "Sleek wrapping and boxes for chocolate bars providing airtight protection and high-fidelity offset printing", link: "/industries/chocolate-boxes/chocolate-bar-packaging" },
  { name: "Chocolate Subscription Box", image: chocolateSubscriptionBox, description: "Monthly subscription box packaging solutions designed for secure shipping and delightful recurring unboxings", link: "/industries/chocolate-boxes/chocolate-subscription-box" },
];

const ChocolateBoxes = () => {
  return (
    <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
      <Header />

      {/* Main Content */}
      <main className="mt-[120px] md:mt-[160px]">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
                  <BreadcrumbPage>Chocolate Boxes</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        {/* Hero Split Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left Content */}
              <div className="flex flex-col-reverse lg:block">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Chocolate Boxes
                </h1>
                <p className="text-[16px] text-muted-foreground mb-8 leading-relaxed" style={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  Elevate your chocolate brand with our premium custom packaging solutions. From artisan truffles to luxury gift sets, our food-safe boxes combine elegant design with superior protection, ensuring your chocolates arrive in perfect condition while creating an unforgettable unboxing experience for your customers.
                </p>
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={heroImage}
                    alt="Custom Chocolate Boxes"
                    className="w-full h-full object-cover" loading="lazy"
                  />
                </div>
              </div>

              {/* Right Content - Quote Form */}
              <div className="flex justify-center lg:justify-end">
                <InstantQuoteFormCompact customProducts={relatedProducts.map(p => p.name)} />
              </div>
            </div>
          </div>
        </section>

        {/* Related Products Section */}
        <section className="py-16 bg-accent/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Prove The Quality Experience Of Chocolate Products
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
              Explore our range of premium chocolate packaging solutions designed to showcase your confections beautifully while maintaining freshness and food safety.
            </p>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <Link to={product.link} key={index} className="block">
                  <Card
                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                  >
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
            <title>Chocolate Boxes | CustomPackMakers</title>
            <meta name="description" content="Plan the insert around the width and height of each piece so chocolates stay separated." />
          </Helmet>
          <h2>Choosing Chocolate Boxes</h2>
          <p>Plan the insert around the width and height of each piece so chocolates stay separated. For assorted flavors, allow room for a flavor card or a printed guide inside the lid.</p>
        </SEOContent>
      </main>

      <Footer />
    </div>
  );
};

export default ChocolateBoxes;

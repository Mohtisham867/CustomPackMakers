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

import heroImage from "@/assets/industry/candy-boxes/Custom Candy Boxes hero.webp";
import gummyBoxes from "@/assets/industry/candy-boxes/custom-gummy-boxes.webp";
import lollipopBoxes from "@/assets/industry/candy-boxes/custom-lollipop-boxes.webp";
import hardCandyBoxes from "@/assets/industry/candy-boxes/custom-hard-candy-boxes.webp";
import chocolateBoxes from "@/assets/industry/candy-boxes/chocolate-boxes.webp";
import candyAppleBoxes from "@/assets/industry/candy-boxes/candy-apple-boxes.webp";
import candyBoxesWindow from "@/assets/industry/candy-boxes/candy-boxes-window.webp";
import christmasCandyBoxes from "@/assets/industry/candy-boxes/christmas-candy-boxes.webp";
import mylarBagsCandies from "@/assets/industry/candy-boxes/mylar-bags-candies.webp";
import candyDisplayBoxes from "@/assets/industry/candy-boxes/candy-display-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Custom Gummy Boxes", image: gummyBoxes, description: "Vibrant packaging for gummy candies featuring eye-catching designs and moisture-resistant materials" },
  { name: "Custom Lollipop Boxes", image: lollipopBoxes, description: "Fun and colorful packaging for lollipops and suckers with secure stick holders and playful graphics" },
  { name: "Custom Hard Candy Boxes", image: hardCandyBoxes, description: "Durable boxes for hard candies with elegant finishes and protective compartments for freshness" },
  { name: "Chocolate Boxes", image: chocolateBoxes, description: "Premium chocolate packaging with luxurious presentation and temperature-resistant construction" },
  { name: "Candy Apple Boxes", image: candyAppleBoxes, description: "Protective packaging for caramel and candy apples with secure bases preventing tipping and damage" },
  { name: "Candy Boxes With Window", image: candyBoxesWindow, description: "Display windows to showcase your colorful candies while maintaining freshness and product protection" },
  { name: "Custom Christmas Candy Boxes", image: christmasCandyBoxes, description: "Festive holiday candy packaging for seasonal treats featuring cheerful designs and gift-ready presentation" },
  { name: "Mylar Bags for Candies", image: mylarBagsCandies, description: "Resealable mylar pouches for candy freshness with barrier protection and attractive printed designs" },
  { name: "Custom Candy Display Boxes", image: candyDisplayBoxes, description: "Retail display boxes for candy merchandising with organized compartments and eye-level visibility" },
];

const CandyBoxes = () => {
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
                <BreadcrumbPage>Custom Candy Boxes</BreadcrumbPage>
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
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Custom Candy Boxes
              </h1>
              <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                Make your sweet treats irresistible with our custom candy packaging solutions.
                From colorful gummy boxes to elegant chocolate packaging, we create unique and attractive designs that protect your confections while captivating customers. Perfect for retail displays, gifts, and special occasions.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={heroImage}
                    alt="Custom Candy Boxes"
                    className="w-full h-full object-cover" loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="flex justify-end">
              <InstantQuoteFormCompact />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      <section className="py-16 bg-accent/20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Prove The Quality Experience Of Candy Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Discover our premium candy packaging solutions designed to make your confections stand out.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((product, index) => (
              <Link
                key={index}
                to={`/industries/custom-candy-boxes/${product.name.toLowerCase().replace(/ /g, "-")}`}
                className="contents"
              >
                <Card
                  className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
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
        </div>
      </section>

      {/* Brand Rating */}

      <BrandRating />

      <QuoteForm />

      <SEOContent>
        <Helmet>
          <title>Custom Candy Boxes | CustomPackMakers</title>
          <meta name="description" content="Choose individual compartments for assorted candies or a display window when color is a selling point." />
        </Helmet>
        <h2>Choosing Custom Candy Boxes</h2>
        <p>Choose individual compartments for assorted candies or a display window when color is a selling point. Leave a clear area for the flavor, pack weight and ingredient information on each design.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default CandyBoxes;

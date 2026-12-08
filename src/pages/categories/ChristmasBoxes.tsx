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
import christmasBoxesHero from "@/assets/industry/christmas-boxes/christmas-boxes-hero.webp";

// Import professional product images
import christmasChocolateBoxes from "@/assets/industry/christmas-boxes/christmas-chocolate-boxes.webp";
import christmasTags from "@/assets/industry/christmas-boxes/christmas-tags.webp";
import christmasGableBoxes from "@/assets/industry/christmas-boxes/christmas-gable-boxes.webp";
import christmasCupcakeBoxes from "@/assets/industry/christmas-boxes/christmas-cupcake-boxes.webp";
import christmasCandyBoxes from "@/assets/industry/christmas-boxes/christmas-candy-boxes.webp";
import christmasGiftBoxes from "@/assets/industry/christmas-boxes/christmas-gift-boxes.webp";
import christmasEveBoxes from "@/assets/industry/christmas-boxes/christmas-eve-boxes.webp";
import christmasTreatBoxes from "@/assets/industry/christmas-boxes/christmas-treat-boxes.webp";
import christmasPaperBags from "@/assets/industry/christmas-boxes/christmas-paper-bags.webp";
import christmasGiftBags from "@/assets/industry/christmas-boxes/christmas-gift-bags.webp";
import christmasFavorBoxes from "@/assets/industry/christmas-boxes/christmas-favor-boxes.webp";
import christmasStickers from "@/assets/industry/christmas-boxes/christmas-stickers.webp";
import adventCalendarBoxes from "@/assets/industry/christmas-boxes/advent-calendar-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Christmas Chocolate Boxes", image: christmasChocolateBoxes, description: "Festive chocolate packaging featuring holiday-themed designs and protective interior compartments", link: "/industries/christmas-boxes/christmas-chocolate-boxes" },
  { name: "Christmas Tags", image: christmasTags, description: "Custom holiday gift tags designed with seasonal graphics to add a personal touch to your presents", link: "/industries/christmas-boxes/christmas-tags" },
  { name: "Christmas Gable Boxes", image: christmasGableBoxes, description: "Festive carry boxes with built-in handles perfect for holiday treats and seasonal gift giving", link: "/industries/christmas-boxes/christmas-gable-boxes" },
  { name: "Christmas Cupcake Boxes", image: christmasCupcakeBoxes, description: "Holiday cupcake packaging with festive prints and secure inserts to keep your baked goods safe", link: "/industries/christmas-boxes/christmas-cupcake-boxes" },
  { name: "Custom Christmas Candy Boxes", image: christmasCandyBoxes, description: "Seasonal candy packaging featuring vibrant holiday colors and high-quality protective cardstock", link: "/industries/christmas-boxes/custom-christmas-candy-boxes" },
  { name: "Christmas Gift Boxes", image: christmasGiftBoxes, description: "Elegant holiday gift boxes crafted with premium finishes and festive designs for memorable unboxings", link: "/industries/christmas-boxes/christmas-gift-boxes" },
  { name: "Christmas Eve Boxes", image: christmasEveBoxes, description: "Special eve tradition boxes designed to hold festive treats and gifts for an enchanting night", link: "/industries/christmas-boxes/christmas-eve-boxes" },
  { name: "Christmas Treat Boxes", image: christmasTreatBoxes, description: "Festive treat packaging perfect for small holiday snacks and cookies with charming seasonal artwork", link: "/industries/christmas-boxes/christmas-treat-boxes" },
  { name: "Christmas Paper Bags", image: christmasPaperBags, description: "Holiday shopping bags with reinforced handles and festive graphics for a complete retail experience", link: "/industries/christmas-boxes/christmas-paper-bags" },
  { name: "Christmas Gift Bags", image: christmasGiftBags, description: "Premium gift bags featuring high-end holiday designs and durable materials for any festive gift", link: "/industries/christmas-boxes/christmas-gift-bags" },
  { name: "Christmas Favor Boxes", image: christmasFavorBoxes, description: "Party favor packaging designed with seasonal motifs to delight guests at any holiday celebration", link: "/industries/christmas-boxes/christmas-favor-boxes" },
  { name: "Christmas Stickers", image: christmasStickers, description: "Festive labels and stickers to brand your holiday packaging with charming and colorful graphics", link: "/industries/christmas-boxes/christmas-stickers" },
  { name: "Custom Advent Calendar Boxes", image: adventCalendarBoxes, description: "Countdown calendar packaging featuring 24 individual compartments for a magical daily surprise", link: "/industries/christmas-boxes/custom-advent-calendar-boxes" },
];


const ChristmasBoxes = () => {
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
                <BreadcrumbPage>Christmas Boxes</BreadcrumbPage>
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
                Christmas Boxes
              </h1>
              <p className="text-muted-foreground leading-relaxed text-base" style={{ fontSize: '16px' }}>
                Celebrate the festive season with our premium custom Christmas packaging solutions.
                Our holiday boxes combine durability with stunning designs, perfect for gifts, treats,
                and seasonal products. Featuring vibrant colors and elegant finishes, they create
                memorable unboxing experiences.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={christmasBoxesHero}
                    alt="Custom Christmas Boxes Collection"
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
              Prove The Quality Experience Of Christmas Products
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Explore our comprehensive range of custom Christmas packaging solutions designed to
              spread holiday cheer and make your products stand out during the festive season.
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <Link key={index} to={product.link} className="block">
                  <Card
                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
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
          </section>
        </div>
      </main>

      {/* Main Quote Form at Bottom */}
      {/* Brand Rating */}
      <BrandRating />
      <QuoteForm />
      <SEOContent>
        <Helmet>
          <title>Christmas Boxes | CustomPackMakers</title>
          <meta name="description" content="Decide how the box will be presented during the holiday season." />
        </Helmet>
        <h2>Choosing Christmas Boxes</h2>
        <p>Decide how the box will be presented during the holiday season. A carry handle suits gifts collected in store, while a flat lid gives you room for a seasonal illustration or a gift message.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default ChristmasBoxes;

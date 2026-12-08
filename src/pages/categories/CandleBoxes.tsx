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
import candleHeroImage from "@/assets/industry/candle-boxes/Candle Boxes hero.webp";

// Import candle product images
import candleDisplayBoxes from "@/assets/industry/candle-boxes/Custom Candle Display Boxes.webp";
import candleJarBoxes from "@/assets/industry/candle-boxes/Custom Candle Jar Boxes.webp";
import twoPieceCandleBoxes from "@/assets/industry/candle-boxes/Two Piece Candle Boxes.webp";
import candleShippingBoxes from "@/assets/industry/candle-boxes/Candle Shipping Boxes.webp";
import taperCandleBoxes from "@/assets/industry/candle-boxes/taper-candle-boxes.webp";
import candleBoxesInserts from "@/assets/industry/candle-boxes/candle-boxes-inserts.webp";
import candleLabels from "@/assets/industry/candle-boxes/candle-labels.webp";
import candleBoxesWindow from "@/assets/industry/candle-boxes/candle-boxes-window.webp";
import waxMeltPackaging from "@/assets/industry/candle-boxes/wax-melt-packaging.webp";
import candleSubscriptionBoxes from "@/assets/industry/candle-boxes/candle-subscription-boxes.webp";
import luxuryCandleBoxes from "@/assets/industry/candle-boxes/luxury-candle-boxes.webp";
import wishesCandleBoxes from "@/assets/industry/candle-boxes/16 Wishes Candle Boxes.webp";
import candleDustCovers from "@/assets/industry/candle-boxes/Candle Dust Covers.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Custom Candle Display Boxes", image: candleDisplayBoxes, description: "Showcase candles with elegant display boxes featuring window cutouts and premium presentation finishes", link: "/industries/candle-boxes/custom-candle-display-boxes" },
  { name: "Custom Candle Jar Boxes", image: candleJarBoxes, description: "Secure packaging for glass jar candles with protective inserts preventing breakage during shipping", link: "/industries/candle-boxes/custom-candle-jar-boxes" },
  { name: "Two Piece Candle Boxes", image: twoPieceCandleBoxes, description: "Premium lid and base packaging offering luxury presentation with magnetic or ribbon closure options", link: "/industries/candle-boxes/two-piece-candle-boxes" },
  { name: "Candle Shipping Boxes", image: candleShippingBoxes, description: "Safe transit packaging for fragile candles featuring cushioned interiors and reinforced construction", link: "/industries/candle-boxes/candle-shipping-boxes" },
  { name: "Taper Candle Boxes", image: taperCandleBoxes, description: "Slim packaging designed specifically for taper candles with protective sleeves and elegant branding", link: "/industries/candle-boxes/taper-candle-boxes" },
  { name: "Candle Boxes with Inserts", image: candleBoxesInserts, description: "Custom inserts for protection featuring foam or cardboard dividers securing candles in place safely", link: "/industries/candle-boxes/candle-boxes-with-inserts" },
  { name: "Candle Labels", image: candleLabels, description: "Brand your candles beautifully with custom labels featuring premium finishes and adhesive quality", link: "/industries/candle-boxes/candle-labels" },
  { name: "Candle Boxes With Window", image: candleBoxesWindow, description: "Display candles through clear windows allowing customers to see products while maintaining protection", link: "/industries/candle-boxes/candle-boxes-window" },
  { name: "Wax Melt Packaging", image: waxMeltPackaging, description: "Compartment boxes for wax melts with individual slots and attractive designs for retail presentation", link: "/industries/candle-boxes/wax-melt-packaging" },
  { name: "Candle Subscription Boxes", image: candleSubscriptionBoxes, description: "Monthly subscription packaging designed for recurring deliveries with branded unboxing experiences", link: "/industries/candle-boxes/candle-subscription-boxes" },
  { name: "Luxury Candle Boxes", image: luxuryCandleBoxes, description: "High-end rigid gift boxes featuring premium materials and sophisticated finishes for luxury candles", link: "/industries/candle-boxes/luxury-candle-boxes" },
  { name: "16 Wishes Candle Boxes", image: wishesCandleBoxes, description: "Celebratory birthday candle boxes with festive designs perfect for special occasion gift packaging", link: "/industries/candle-boxes/16-wishes-candle-boxes" },
  { name: "Candle Dust Covers", image: candleDustCovers, description: "Protective covers for candles preventing dust accumulation while maintaining elegant display presentation", link: "/industries/candle-boxes/candle-dust-covers" },
];

const CandleBoxes = () => {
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
                <BreadcrumbPage>Candle Boxes</BreadcrumbPage>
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
                Candle Boxes
              </h1>
              <p className="text-muted-foreground leading-relaxed text-[16px]">
                Elevate your candle brand with premium custom packaging designed for protection and luxury presentation.
                Our candle boxes feature sturdy construction to safeguard delicate wax products during shipping.
                From elegant window displays to gift-ready rigid boxes, customize every detail to reflect.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={candleHeroImage}
                    alt="Custom Candle Boxes Collection"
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
              Prove The Quality Experience Of Candle Products
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Explore our comprehensive range of custom candle packaging solutions designed to
              protect your products, elevate your brand, and create luxurious presentation.
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <Link key={index} to={product.link || "#"}>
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
          <title>Candle Boxes | CustomPackMakers</title>
          <meta name="description" content="Measure the jar with its lid fitted and include the total weight." />
        </Helmet>
        <h2>Choosing Candle Boxes</h2>
        <p>Measure the jar with its lid fitted and include the total weight. A close-fitting base insert helps stabilize glass, while a small outside label distinguishes fragrances that share the same box size.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default CandleBoxes;

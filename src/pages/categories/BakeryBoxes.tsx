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
import bakeryHeroImage from "@/assets/industry/bakery-boxes/Hero.webp";

// Import bakery product images
import customCakeBoxes from "@/assets/industry/bakery-boxes/custom-cake-boxes.webp";
import pastryBoxes from "@/assets/industry/bakery-boxes/pastry-boxes.webp";
import donutBoxes from "@/assets/industry/bakery-boxes/donut-boxes.webp";
import cookieBoxes from "@/assets/industry/bakery-boxes/cookie-boxes.webp";
import cupcakeBoxes from "@/assets/industry/bakery-boxes/cupcake-boxes.webp";
import pieBoxes from "@/assets/industry/bakery-boxes/Pie Boxes.webp";
import muffinBoxes from "@/assets/industry/bakery-boxes/muffin-boxes.webp";
import breadPackaging from "@/assets/industry/bakery-boxes/Bread Packaging.webp";
import macaronBoxes from "@/assets/industry/bakery-boxes/Macaron Boxes.webp";
import chocolateBoxes from "@/assets/industry/bakery-boxes/Chocolate Boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
  { name: "Custom Cake Boxes", image: customCakeBoxes, slug: "custom-cake-boxes", description: "Elegant boxes for cakes of all sizes featuring sturdy construction and beautiful presentation design" },
  { name: "Pastry Boxes", image: pastryBoxes, slug: "pastry-boxes", description: "Perfect packaging for delicate pastries with grease-resistant materials and secure closure mechanisms" },
  { name: "Donut Boxes", image: donutBoxes, slug: "donut-boxes", description: "Sturdy boxes designed for donuts and bagels with convenient carrying handles and viewing windows" },
  { name: "Cookie Boxes", image: cookieBoxes, slug: "cookie-boxes", description: "Gift-ready cookie packaging featuring attractive designs and protective inserts for freshness preservation" },
  { name: "Cupcake Boxes", image: cupcakeBoxes, slug: "cupcake-boxes", description: "Secure compartments for cupcakes preventing movement and damage with clear window display options" },
  { name: "Pie Boxes", image: pieBoxes, slug: "pie-boxes", description: "Window boxes for showcasing pies with ventilation features and sturdy base for safe transportation" },
  { name: "Muffin Boxes", image: muffinBoxes, slug: "muffin-boxes", description: "Multi-compartment muffin carriers with individual slots ensuring products stay fresh and presentable" },
  { name: "Bread Packaging", image: breadPackaging, slug: "bread-packaging", description: "Fresh-keeping bread bags and boxes with breathable materials maintaining optimal texture and quality" },
  { name: "Macaron Boxes", image: macaronBoxes, slug: "macaron-boxes", description: "Luxury packaging for macarons featuring elegant design and protective inserts for delicate confections" },
  { name: "Chocolate Boxes", image: chocolateBoxes, slug: "chocolate-boxes", description: "Premium chocolate gift boxes with sophisticated finishes and compartments for assorted selections" },
];

const BakeryBoxes = () => {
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
                <BreadcrumbPage>Bakery Boxes</BreadcrumbPage>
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
                Bakery Boxes
              </h1>
              <p className="text-muted-foreground leading-relaxed text-[16px]">
                Delight your customers with premium custom bakery boxes designed for freshness and presentation.
                Our food-safe packaging uses FDA-approved materials to protect cakes, pastries, and baked goods.
                From elegant window displays to sturdy carriers, customize your bakery's brand while ensuring
                products arrive in perfect condition.
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={bakeryHeroImage}
                    alt="Custom Bakery Boxes Collection"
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
              Prove The Quality Experience Of Bakery Products
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Explore our comprehensive range of custom bakery packaging solutions designed to
              keep your baked goods fresh, elevate your brand, and provide exceptional presentation.
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <Link key={index} to={`/industries/bakery-boxes/${product.slug}`}>
                  <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer">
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
          <title>Bakery Boxes | CustomPackMakers</title>
          <meta name="description" content="Start with the tray dimensions and the height of your tallest decoration." />
        </Helmet>
        <h2>Choosing Bakery Boxes</h2>
        <p>Start with the tray dimensions and the height of your tallest decoration. Leave clearance above icing and use dividers when pastries need to stay apart during pickup or delivery.</p>
      </SEOContent>
      <Footer />
    </div>
  );
};

export default BakeryBoxes;

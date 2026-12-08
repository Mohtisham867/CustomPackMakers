import { Helmet } from "react-helmet-async";
﻿import { Header } from "@/components/Header";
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
import cosmeticHero from "@/assets/industry/cosmetic-boxes/hero.webp";
import customBeardOil from "@/assets/industry/cosmetic-boxes/Custom Beard Oil Boxes.webp";
import serumBoxes from "@/assets/industry/cosmetic-boxes/Serum Boxes.webp";
import hairColorBoxes from "@/assets/industry/cosmetic-boxes/hair-color-boxes.webp";
import hairExtensionBoxes from "@/assets/industry/cosmetic-boxes/Hair Extension Boxes.webp";
import hairSprayBoxes from "@/assets/industry/cosmetic-boxes/Hair Spray Boxes.webp";
import customLipGlossBoxes from "@/assets/industry/cosmetic-boxes/Custom Lip Gloss Boxes.webp";
import customLipLinerBoxes from "@/assets/industry/cosmetic-boxes/Custom Lip Liner Boxes.webp";
import customLipstickBoxes from "@/assets/industry/cosmetic-boxes/Custom Lipstick Boxes.webp";
import mascaraBoxes from "@/assets/industry/cosmetic-boxes/Mascara Boxes.webp";
import nailPolishBoxes from "@/assets/industry/cosmetic-boxes/Nail Polish Boxes.webp";
import customEyeShadowBoxes from "@/assets/industry/cosmetic-boxes/Custom Eye Shadow Boxes.webp";
import eyelashBoxes from "@/assets/industry/cosmetic-boxes/Eyelash Boxes.webp";
import essentialOilBoxes from "@/assets/industry/cosmetic-boxes/Essential Oil Boxes.webp";
import foundationBoxes from "@/assets/industry/cosmetic-boxes/Foundation Boxes.webp";
import lipBalmBoxes from "@/assets/industry/cosmetic-boxes/Lip Balm Boxes.webp";
import nailBoxes from "@/assets/industry/cosmetic-boxes/Nail Boxes.webp";
import cosmeticLabels from "@/assets/industry/cosmetic-boxes/Cosmetic Labels.webp";
import lipTintPackaging from "@/assets/industry/cosmetic-boxes/Lip Tint Packaging.webp";
import customWigBoxes from "@/assets/industry/cosmetic-boxes/Custom Wig Boxes.webp";
import skinCarePackaging from "@/assets/industry/cosmetic-boxes/Skin Care Packaging.webp";
import { SEOContent } from "@/components/SEOContent";

// IMAGES INTENTIONALLY OMITTED - AWAITING USER INSTRUCTION
// Hero image placeholder - to be added later
// Product images placeholders - to be added later

const relatedProducts = [
  { name: "Custom Beard Oil Boxes", image: customBeardOil, slug: "beard-oil-boxes", description: "Premium packaging for beard oil products featuring leak-proof design and masculine branding aesthetics" },
  { name: "Serum Boxes", image: serumBoxes, slug: "serum-boxes", description: "Protective boxes for skincare serums with cushioned inserts preventing breakage and elegant presentation" },
  { name: "Hair Color Boxes", image: hairColorBoxes, slug: "hair-color-boxes", description: "Vibrant packaging for hair color kits with clear instructions display and protective inner compartments" },
  { name: "Hair Extension Boxes", image: hairExtensionBoxes, slug: "hair-extension-boxes", description: "Luxury boxes for hair extensions featuring soft-touch finishes and organized storage for multiple pieces" },
  { name: "Hair Spray Boxes", image: hairSprayBoxes, slug: "hair-spray-boxes", description: "Custom boxes for hair spray bottles with secure fit and attractive shelf-ready retail presentation" },
  { name: "Custom Lip Gloss Boxes", image: customLipGlossBoxes, slug: "lip-gloss-boxes", description: "Stylish packaging for lip gloss featuring window displays and premium finishes for cosmetic appeal" },
  { name: "Custom Lip Liner Boxes", image: customLipLinerBoxes, slug: "lip-liner-boxes", description: "Sleek boxes for lip liners with protective inserts and sophisticated branding for makeup products" },
  { name: "Custom Lipstick Boxes", image: customLipstickBoxes, slug: "lipstick-boxes", description: "Elegant lipstick packaging solutions with magnetic closures and luxurious finishes for premium brands" },
  { name: "Mascara Boxes", image: mascaraBoxes, slug: "mascara-boxes", description: "Eye-catching boxes for mascara featuring bold graphics and secure tube holders for retail display" },
  { name: "Nail Polish Boxes", image: nailPolishBoxes, slug: "nail-polish-boxes", description: "Durable packaging for nail polish bottles with protective padding and attractive color-coordinated designs" },
  { name: "Custom Eye Shadow Boxes", image: customEyeShadowBoxes, slug: "eye-shadow-boxes", description: "Creative packaging for eye shadow palettes with mirror inserts and compartmentalized protective design" },
  { name: "Eyelash Boxes", image: eyelashBoxes, slug: "eyelash-boxes", description: "Beautiful boxes for false eyelashes featuring clear windows and delicate protective trays for storage" },
  { name: "Essential Oil Boxes", image: essentialOilBoxes, slug: "essential-oil-boxes", description: "Secure packaging for essential oils with leak-resistant construction and aromatherapy-themed branding" },
  { name: "Foundation Boxes", image: foundationBoxes, slug: "foundation-boxes", description: "Premium boxes for liquid and powder foundations with protective inserts and elegant matte finishes" },
  { name: "Lip Balm Boxes", image: lipBalmBoxes, slug: "lip-balm-boxes", description: "Compact boxes for lip balm containers featuring eco-friendly materials and convenient display options" },
  { name: "Nail Boxes", image: nailBoxes, slug: "nail-boxes", description: "Custom packaging for various nail products with organized compartments and vibrant beauty branding" },
  { name: "Cosmetic Labels", image: cosmeticLabels, slug: "cosmetic-labels", description: "Custom printed labels for cosmetic products with waterproof finishes and FDA-compliant information display" },
  { name: "Lip Tint Packaging", image: lipTintPackaging, slug: "lip-tint-packaging", description: "Trendy packaging for lip tints with modern designs and protective features for liquid formulations" },
  { name: "Custom Wig Boxes", image: customWigBoxes, slug: "wig-boxes", description: "Large protective boxes for wigs featuring spacious interiors and shape-maintaining support structures" },
  { name: "Skin Care Packaging", image: skinCarePackaging, slug: "skin-care-packaging", description: "Complete packaging solutions for skincare lines with cohesive branding and protective product inserts" },
];

const productOptions = [
  "Custom Beard Oil Boxes",
  "Serum Boxes",
  "Hair Color Boxes",
  "Hair Extension Boxes",
  "Hair Spray Boxes",
  "Custom Lip Gloss Boxes",
  "Custom Lip Liner Boxes",
  "Custom Lipstick Boxes",
  "Mascara Boxes",
  "Nail Polish Boxes",
  "Custom Eye Shadow Boxes",
  "Eyelash Boxes",
  "Essential Oil Boxes",
  "Foundation Boxes",
  "Lip Balm Boxes",
  "Nail Boxes",
  "Cosmetic Labels",
  "Lip Tint Packaging",
  "Custom Wig Boxes",
  "Skin Care Packaging",
];

const CosmeticBoxes = () => {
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
                <BreadcrumbPage>Cosmetic Boxes</BreadcrumbPage>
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
                Cosmetic Boxes
              </h1>
              <p className="text-[16px] text-muted-foreground mb-8 leading-relaxed line-clamp-4">
                High-quality, stylish, and protective custom packaging for makeup, skincare, and beauty products  thoughtfully designed to enhance brand identity, protect products with care, and deliver a luxurious unboxing experience that attracts customers both in-store and online
              </p>
              <div className="pt-4 lg:pt-0">
                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                  <img
                    src={cosmeticHero}
                    alt="Premium Cosmetic Boxes Collection"
                    className="w-full h-full object-cover" loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="flex justify-end">
              <InstantQuoteFormCompact customProducts={productOptions} />
            </div>
          </div>
        </div>
      </section >

      {/* Related Products Section */}
      < section className="py-16 bg-accent/20" >
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Cosmetic Packaging Options
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Explore our comprehensive selection of cosmetic packaging solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {relatedProducts.map((product, index) => (
              <Link key={index} to={`/industries/cosmetic-boxes/${product.slug}`}>
                <Card
                  className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                >
                  <CardContent className="p-0">
                    <div className="w-full aspect-square overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <p className="text-muted-foreground text-xs">Image placeholder</p>
                        </div>
                      )}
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
      </section >

      {/* Brand Rating */}

      < BrandRating />

      <QuoteForm />

      <SEOContent>
        <Helmet>
          <title>Cosmetic Boxes | CustomPackMakers</title>
          <meta name="description" content="Measure the primary container including its cap and pump." />
        </Helmet>
        <h2>Choosing Cosmetic Boxes</h2>
        <p>Measure the primary container including its cap and pump. A window can show the shade of a gloss or polish, and a fitted insert can steady a bottle or group products in a beauty set.</p>
      </SEOContent>
      <Footer />
    </div >
  );
};

export default CosmeticBoxes;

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

import heroImage from "@/assets/industry/custom-hemp-boxes/custom-hemp-boxes-hero.webp";
import hempPaperBoxes from "@/assets/industry/custom-hemp-boxes/custom-cbd-isolate-boxes.webp";
import hempShippingBoxes from "@/assets/industry/custom-hemp-boxes/hemp-shipping-boxes.webp";
import hempPreRollBoxes from "@/assets/industry/custom-hemp-boxes/Hemp Pre Roll Boxes.webp";
import hempOilBoxes from "@/assets/industry/custom-hemp-boxes/Hemp Oil Boxes.webp";
import hempGiftBoxes from "@/assets/industry/custom-hemp-boxes/apparel-gift-boxes.webp";
import hempCardboardBoxes from "@/assets/industry/custom-hemp-boxes/Hemp Cardboard Boxes.webp";
import hempCigaretteBoxes from "@/assets/industry/custom-hemp-boxes/hemp-cigarette-boxes.webp";
import eLiquidBoxes from "@/assets/industry/custom-hemp-boxes/e-liquid-boxes.webp";
import hempTeaBags from "@/assets/industry/custom-hemp-boxes/tea-boxes.webp";
import cbdHempOilBoxes from "@/assets/industry/custom-hemp-boxes/cbd-oil-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Hemp Paper Boxes", image: hempPaperBoxes, description: "Sustainable paper packaging for eco-conscious brands featuring organic textures and eco-friendly print finishes", link: "/industries/custom-hemp-boxes/hemp-paper-boxes" },
    { name: "Hemp Shipping Boxes", image: hempShippingBoxes, description: "Durable shipping solutions made for hemp products utilizing reinforced corrugated board for secure transit", link: "/industries/custom-hemp-boxes/hemp-shipping-boxes" },
    { name: "Hemp Pre Roll Boxes", image: hempPreRollBoxes, description: "Secure and stylish boxes for hemp pre-rolls featuring child-resistant locks and premium custom branding", link: "/industries/custom-hemp-boxes/hemp-pre-roll-boxes" },
    { name: "Hemp Oil Boxes", image: hempOilBoxes, description: "Protective packaging for hemp oil bottles designed for maximum shelf appeal and secure product containment", link: "/industries/custom-hemp-boxes/hemp-oil-boxes" },
    { name: "Hemp Gift Boxes", image: hempGiftBoxes, description: "Elegant gift boxes for special hemp items featuring luxury finishes and custom-fitted protective inserts", link: "/industries/custom-hemp-boxes/hemp-gift-boxes" },
    { name: "Hemp Cardboard Boxes", image: hempCardboardBoxes, description: "Robust cardboard boxes for various hemp goods engineered for durability and high-impact retail presentation", link: "/industries/custom-hemp-boxes/hemp-cardboard-boxes" },
    { name: "Custom Hemp Cigarette Boxes", image: hempCigaretteBoxes, description: "Customized boxes for hemp cigarettes featuring unique opening styles and premium anti-counterfeit finishes", link: "/industries/custom-hemp-boxes/custom-hemp-cigarette-boxes" },
    { name: "E Liquid Boxes", image: eLiquidBoxes, description: "Safe and compliant packaging for e-liquids designed to meet regulatory standards while maximizing brand impact", link: "/industries/custom-hemp-boxes/e-liquid-boxes" },
    { name: "Hemp Tea Bags", image: hempTeaBags, description: "Flavor-preserving boxes for hemp tea featuring moisture-proof linings and vibrant, natural brand graphics", link: "/industries/custom-hemp-boxes/hemp-tea-bags" },
    { name: "CBD Hemp Oil Boxes", image: cbdHempOilBoxes, description: "Premium packaging for CBD hemp oil designed to protect delicate liquids while conveying a luxury brand image", link: "/industries/custom-hemp-boxes/cbd-hemp-oil-boxes" },
];

const productOptions = [
    "Hemp Paper Boxes",
    "Hemp Shipping Boxes",
    "Hemp Pre Roll Boxes",
    "Hemp Oil Boxes",
    "Hemp Gift Boxes",
    "Hemp Cardboard Boxes",
    "Custom Hemp Cigarette Boxes",
    "E Liquid Boxes",
    "Hemp Tea Bags",
    "CBD Hemp Oil Boxes",
];

const HempBoxes = () => {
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
                                <BreadcrumbPage>Custom Hemp Boxes</BreadcrumbPage>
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
                                Custom Hemp Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Discover our eco-friendly Custom Hemp Boxes, designed to reflect the natural quality of your products.
                                Crafted from sustainable materials, these secure and durable boxes offer the perfect blend of
                                protection and style for your hemp-based items.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Custom Hemp Boxes"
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
            </section>

            {/* Related Products Section */}
            <section className="py-16 bg-accent/20">
                <div className="container mx-auto px-4">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Hemp Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our range of sustainable hemp packaging, custom-designed to enhance your brand and protect your products.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index}>
                                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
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
                  <title>Custom Hemp Boxes | CustomPackMakers</title>
                  <meta name="description" content="Decide whether the box holds a lightweight paper product, a glass oil bottle or a bundled kit." />
                </Helmet>
                <h2>Choosing Custom Hemp Boxes</h2>
                <p>Decide whether the box holds a lightweight paper product, a glass oil bottle or a bundled kit. Use the complete packed weight to choose board strength, and keep any material claims consistent with the final specification.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default HempBoxes;

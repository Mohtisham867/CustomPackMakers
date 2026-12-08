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

import heroImage from "@/assets/industry/pharma-packaging/pharma-packaging-hero.webp";

// Specific images
import pillBoxes from "@/assets/industry/pharma-packaging/pill-boxes.webp";
import dispenserBoxes from "@/assets/industry/pharma-packaging/dispenser-boxes.webp";
import dietarySupplementPackaging from "@/assets/industry/pharma-packaging/dietary_supplement_packaging.webp";
import medicineBoxes from "@/assets/industry/pharma-packaging/medicine-boxes.webp";
import oliveOilBoxes from "@/assets/industry/pharma-packaging/olive-oil-boxes.webp";
import condomBoxes from "@/assets/industry/pharma-packaging/condom-boxes.webp";
import glovesBoxes from "@/assets/industry/pharma-packaging/gloves-boxes.webp";
// Substitute for Bandage Boxes - reusing medicine boxes
import bandageBoxes from "@/assets/industry/pharma-packaging/bandage-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Pill Boxes", image: pillBoxes, description: "Secure packaging for pills and medications featuring child-resistant locks and high-impact medical branding", path: "/industries/pharma-packaging/custom-pill-boxes" },
    { name: "Custom Dispenser Boxes", image: dispenserBoxes, description: "Convenient dispenser packaging for medical supplies designed for easy access and professional retail display", path: "/industries/pharma-packaging/custom-dispenser-boxes" },
    { name: "Dietary Supplement Packaging", image: dietarySupplementPackaging, description: "Compliance-focused packaging for supplements featuring moisture-proof seals and vibrant nutritional graphics", path: "/industries/pharma-packaging/dietary-supplement-packaging" },
    { name: "Custom Medicine Boxes", image: medicineBoxes, description: "Professional boxes for various medicines engineered for protection and regulatory compliance with clear labeling", path: "/industries/pharma-packaging/custom-medicine-boxes" },
    { name: "Olive Oil Boxes", image: oliveOilBoxes, description: "Protective packaging for pharmaceutical oils featuring leak-proof design and premium light-shielding materials", path: "/industries/pharma-packaging/olive-oil-boxes" },
    { name: "Condom Boxes", image: condomBoxes, description: "Discreet and secure retail packaging for condoms featuring high-quality print finishes and durable construction", path: "/industries/pharma-packaging/condom-boxes" },
    { name: "Gloves Boxes", image: glovesBoxes, description: "Hygienic dispenser boxes for medical gloves designed for easy single-glove removal and sturdy wall mounting", path: "/industries/pharma-packaging/gloves-boxes" },
    { name: "Bandage Boxes", image: bandageBoxes, description: "Clean packaging for bandages and first aid kits featuring sterile seals and high-visibility branding elements", path: "/industries/pharma-packaging/bandage-boxes" },
];

const productOptions = [
    "Custom Pill Boxes",
    "Custom Dispenser Boxes",
    "Dietary Supplement Packaging",
    "Custom Medicine Boxes",
    "Olive Oil Boxes",
    "Condom Boxes",
    "Gloves Boxes",
    "Bandage Boxes",
];

const PharmaPackaging = () => {
    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Header />

            {/* Breadcrumb */}
            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[120px] md:mt-[140px]">
                <div className="container mx-auto px-4 py-3">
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
                                <BreadcrumbPage>Pharma Packaging</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>

            {/* Hero Split Section */}
            <section className="py-6 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 items-start">
                        {/* Left Content */}
                        <div className="space-y-6">
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                                Pharma Packaging
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Secure, compliant, and child-resistant packaging for medical and healthcare products.
                                Our solutions prioritize safety and integrity, ensuring your pharmaceutical products reach patients in perfect condition.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Pharmaceutical Packaging"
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
                            Healthcare Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Reliable and certified packaging designed for the pharmaceutical and healthcare industry.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Card
                                key={index}
                                className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                            >
                                <Link to={product.path}>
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
                                </Link>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Rating */}

            <BrandRating />

            <QuoteForm />

            <SEOContent>
                <Helmet>
                  <title>Pharma Packaging | CustomPackMakers</title>
                  <meta name="description" content="Specify the unit count, blister or bottle dimensions, and any leaflet that goes inside." />
                </Helmet>
                <h2>Choosing Pharma Packaging</h2>
                <p>Specify the unit count, blister or bottle dimensions, and any leaflet that goes inside. Confirm traceability, labeling and tamper-evidence requirements with your regulatory team before production.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default PharmaPackaging;

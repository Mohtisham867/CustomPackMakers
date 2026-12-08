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

import heroImage from "../../assets/industry/electronics-packaging/electronics-boxes-hero.webp";

// Specific images
import hairDryerBoxes from "../../assets/industry/electronics-packaging/hair-dryer-packaging.webp";
import chargerBoxes from "@/assets/charger_kabel_packaging.webp";
import batteryBoxes from "../../assets/industry/electronics-packaging/battery-packaging.webp";
import cdJackets from "../../assets/industry/electronics-packaging/cd-jackets.webp";
import cdCovers from "../../assets/industry/electronics-packaging/cd-covers.webp";
import cameraPackaging from "../../assets/industry/electronics-packaging/camera-packaging.webp";
import phoneBoxes from "../../assets/industry/electronics-packaging/Phone Boxes.webp";
import headphonePackaging from "../../assets/industry/electronics-packaging/Headphone Packaging.webp";
import softwareBoxes from "../../assets/industry/electronics-packaging/Software Boxes.webp";

// General shapes mapping

import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Hair Dryer Packaging", image: hairDryerBoxes, description: "Protective packaging for hair styling tools with cushioned inserts and professional retail presentation", link: "/industries/electronics-boxes/hair-dryer-packaging" },
    { name: "Cell Phone Charger Boxes", image: chargerBoxes, description: "Compact boxes for chargers and cables featuring organized compartments and tech-focused branding design", link: "/industries/electronics-boxes/cell-phone-charger-boxes" },
    { name: "Battery Packaging", image: batteryBoxes, description: "Secure packaging for various battery sizes with safety certifications and clear product information display", link: "/industries/electronics-boxes/battery-packaging" },
    { name: "CD Jackets", image: cdJackets, description: "Sleek jackets for media storage offering protective sleeves and customizable artwork printing options", link: "/industries/electronics-boxes/cd-jackets" },
    { name: "CD Covers", image: cdCovers, description: "Custom covers for CDs and DVDs with high-quality printing and durable protective construction materials", link: "/industries/electronics-boxes/cd-covers" },
    { name: "Camera Packaging", image: cameraPackaging, description: "Durable protection for cameras and lenses featuring foam inserts and shock-resistant exterior construction", link: "/industries/electronics-boxes/camera-packaging" },
    { name: "Phone Boxes", image: phoneBoxes, description: "Premium rigid or tuck boxes for smartphones with magnetic closures and luxury unboxing experience design", link: "/industries/electronics-boxes/phone-boxes" },
    { name: "Headphone Packaging", image: headphonePackaging, description: "Stylish packaging for audio accessories with protective compartments and modern tech-inspired graphics", link: "/industries/electronics-boxes/headphone-packaging" },
    { name: "Software Boxes", image: softwareBoxes, description: "Professional boxes for software retail featuring security seals and comprehensive product information panels", link: "/industries/electronics-boxes/software-boxes" },
];

const productOptions = [
    "Hair Dryer Packaging",
    "Cell Phone Charger Boxes",
    "Battery Packaging",
    "CD Jackets",
    "CD Covers",
    "Camera Packaging",
    "Phone Boxes",
    "Headphone Packaging",
    "Software Boxes",
];

const ElectronicsBoxes = () => {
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
                                <BreadcrumbPage>Electronics Boxes</BreadcrumbPage>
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
                                Electronics Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Secure and anti-static packaging solutions designed specifically for fragile electronic devices.
                                Our custom electronics boxes offer superior protection and a premium unboxing experience,
                                ensuring your tech products arrive safely and professionally.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Electronics Packaging"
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
                            Electronics Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Specialized packaging for consumer electronics, gadgets, and tech accessories.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index} className="block group h-full">
                                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 h-full">
                                    <CardContent className="p-0">
                                        <div className="w-full aspect-square overflow-hidden bg-gray-50">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        </div>
                                        <div className="p-4 border-t border-border">
                                            <h3 className="font-semibold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">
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
                  <title>Electronics Boxes | CustomPackMakers</title>
                  <meta name="description" content="Allow clearance for cables and accessories around the main device." />
                </Helmet>
                <h2>Choosing Electronics Boxes</h2>
                <p>Allow clearance for cables and accessories around the main device. A fitted insert can keep connectors from rubbing against the device and help each piece show clearly when the box opens.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default ElectronicsBoxes;

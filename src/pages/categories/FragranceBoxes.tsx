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

import heroImage from "@/assets/industry/fragrance-boxes/hero.webp";

// Specific images
import customPerfumeBoxes from "@/assets/industry/fragrance-boxes/custom-perfume-boxes.webp";
import perfumeSubscriptionBoxes from "@/assets/industry/fragrance-boxes/perfume-subscription-boxes.webp";
import luxuryPerfumePackaging from "@/assets/industry/fragrance-boxes/luxury-perfume-packaging.webp";
import incenseBoxes from "@/assets/industry/fragrance-boxes/incense-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Perfume Boxes", image: customPerfumeBoxes, description: "Elegant boxes for signature scents featuring luxurious finishes and protective bottle inserts", href: "/industries/fragrance-boxes/custom-perfume-boxes" },
    { name: "Perfume Subscription Boxes", image: perfumeSubscriptionBoxes, description: "Curated monthly fragrance sets with premium presentation and secure shipping protection", href: "/industries/fragrance-boxes/perfume-subscription-boxes" },
    { name: "Luxury Perfume Packaging", image: luxuryPerfumePackaging, description: "Premium packaging for high-end perfumes with sophisticated designs and magnetic closures", href: "/industries/fragrance-boxes/luxury-perfume-packaging" },
    { name: "Incense Boxes", image: incenseBoxes, description: "Protective and stylish boxes for incense sticks with aromatic preservation and elegant branding", href: "/industries/fragrance-boxes/incense-boxes" },
];

const productOptions = [
    "Custom Perfume Boxes",
    "Perfume Subscription Boxes",
    "Luxury Perfume Packaging",
    "Incense Boxes",
];

const FragranceBoxes = () => {
    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Header />

            {/* Breadcrumb */}
            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[120px] md:mt-[140px]">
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
                                <BreadcrumbPage>Fragrance Boxes</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>

            {/* Hero Split Section */}
            <section className="py-4 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 items-start">
                        {/* Left Content */}
                        <div className="space-y-6">
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                                Fragrance Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Discover our collection of elegant, protective, and branded packaging solutions for luxury scents.
                                Our custom fragrance boxes are designed to enhance the appeal of your perfumes while providing
                                secure storage and a premium unboxing experience.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Fragrance Packaging"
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
                            Fragrance Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Exquisite packaging options designed to reflect the luxury and essence of your fragrance brand.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.href} key={index} className="block">
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                                >
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="w-full aspect-square overflow-hidden shrink-0">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        </div>
                                        <div className="p-4 border-t border-border flex flex-col grow">
                                            <h3 className="font-semibold text-foreground text-sm mb-2">
                                                {product.name}
                                            </h3>
                                            <p className="text-xs text-muted-foreground line-clamp-2 mt-auto">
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
                  <title>Fragrance Boxes | CustomPackMakers</title>
                  <meta name="description" content="Take measurements with the perfume cap in place, then specify the weight of the filled bottle." />
                </Helmet>
                <h2>Choosing Fragrance Boxes</h2>
                <p>Take measurements with the perfume cap in place, then specify the weight of the filled bottle. A fitted insert protects the neck and should let buyers lift the bottle without gripping the sprayer.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default FragranceBoxes;

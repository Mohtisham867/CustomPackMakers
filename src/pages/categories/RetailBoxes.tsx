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

import heroImage from "@/assets/industry/retail-boxes/retail hero.webp";

// Specific images maps
import businessCards from "@/assets/industry/retail-boxes/Custom Business Cards.webp";
import matchBoxes from "@/assets/industry/retail-boxes/Custom Match Boxes.webp";
import supplementPackaging from "@/assets/industry/retail-boxes/dietary_supplement_packaging.webp";
import businessLabels from "@/assets/industry/retail-boxes/Business Labels.webp";
import boxesWithLogo from "@/assets/industry/retail-boxes/Custom Boxes with Logo.webp";
import clamshellBoxes from "@/assets/industry/retail-boxes/Clamshell Boxes.webp";
import barbieBoxes from "@/assets/industry/retail-boxes/barbie-boxes.webp";
import foldingCartons from "@/assets/industry/retail-boxes/Folding Cartons.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Business Cards", image: businessCards, description: "Premium business cards that make a lasting impression with high-quality cardstock and custom finishes", link: "/industries/retail-boxes/custom-business-cards" },
    { name: "Custom Match Boxes", image: matchBoxes, description: "Unique promotional packaging for branding featuring custom prints and functional friction surfaces", link: "/industries/retail-boxes/custom-match-boxes" },
    { name: "Dietary Supplement Packaging", image: supplementPackaging, description: "Secure and compliant packaging for supplements featuring child-resistant features and informative labels", link: "/industries/retail-boxes/dietary-supplement-packaging" },
    { name: "Business Labels", image: businessLabels, description: "Custom labels to enhance your brand identity and provide clear product information on any surface", link: "/industries/retail-boxes/business-labels" },
    { name: "Custom Boxes with Logo", image: boxesWithLogo, description: "Branded boxes designed to elevate your products with high-fidelity printing and robust board materials", link: "/industries/retail-boxes/custom-boxes-with-logo" },
    { name: "Clamshell Boxes", image: clamshellBoxes, description: "Clear, protective packaging for retail display allowing customers to view product features while staying secure", link: "/industries/retail-boxes/clamshell-boxes" },
    { name: "Barbie Boxes", image: barbieBoxes, description: "Fun, vibrant packaging for toys and dolls featuring clear windows and colorful character illustrations", link: "/industries/retail-boxes/barbie-boxes" },
    { name: "Folding Cartons", image: foldingCartons, description: "Versatile folding cartons for various retail needs offering easy storage and attractive branding possibilities", link: "/industries/retail-boxes/folding-cartons" },
];

const productOptions = [
    "Custom Business Cards",
    "Custom Match Boxes",
    "Dietary Supplement Packaging",
    "Business Labels",
    "Custom Boxes with Logo",
    "Clamshell Boxes",
    "Barbie Boxes",
    "Folding Cartons",
];

const RetailBoxes = () => {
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
                                <BreadcrumbPage>Retail Boxes</BreadcrumbPage>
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
                                Retail Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Versatile, customizable, and high-quality packaging solutions for general retail goods.
                                Enhance your product visibility and brand appeal with our wide range of retail packaging options.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Retail Boxes Packaging"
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
                            Retail Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our diverse collection of retail boxes, perfect for any product type.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Card
                                key={index}
                                className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                            >
                                <Link to={product.link} className="block w-full h-full">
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
                  <title>Retail Boxes | CustomPackMakers</title>
                  <meta name="description" content="Check the depth of the shelf and whether the package stands, stacks or hangs." />
                </Helmet>
                <h2>Choosing Retail Boxes</h2>
                <p>Check the depth of the shelf and whether the package stands, stacks or hangs. Put the item name where shoppers can see it and keep the barcode on a flat, accessible panel.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default RetailBoxes;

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

import heroImage from "@/assets/industry/marijuana-packaging/hero.webp";

// Specific images
import marijuanaEdiblesPackaging from "@/assets/industry/marijuana-packaging/edibles-packaging.webp";
import marijuanaLabels from "@/assets/industry/marijuana-packaging/labels.webp";
import medicalMarijuanaPackaging from "@/assets/industry/marijuana-packaging/medical-packaging.webp";
import marijuanaCartridgePackaging from "@/assets/industry/marijuana-packaging/cartridge-packaging.webp";
import { SEOContent } from "@/components/SEOContent";


const relatedProducts = [
    { name: "Marijuana Edibles Packaging", image: marijuanaEdiblesPackaging, description: "Compliance-ready packaging for cannabis edibles featuring child-resistant seals and high-impact retail branding", link: "/industries/marijuana-packaging/marijuana-edibles-packaging" },
    { name: "Marijuana Labels", image: marijuanaLabels, description: "Custom labels and stickers for branding and compliance featuring durable adhesives and high-resolution print", link: "/industries/marijuana-packaging/marijuana-labels" },
    { name: "Medical Marijuana Packaging", image: medicalMarijuanaPackaging, description: "Professional packaging for medical cannabis products designed for security, freshness, and regulatory compliance", link: "/industries/marijuana-packaging/medical-marijuana-packaging" },
    { name: "Marijuana Cartridge Packaging", image: marijuanaCartridgePackaging, description: "Secure boxes for vape cartridges and batteries featuring precise inserts and professional retail presentation", link: "/industries/marijuana-packaging/marijuana-cartridge-packaging" },
];

const productOptions = [
    "Marijuana Edibles Packaging",
    "Marijuana Labels",
    "Medical Marijuana Packaging",
    "Marijuana Cartridge Packaging",
];

const MarijuanaPackaging = () => {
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
                                <BreadcrumbPage>Marijuana Packaging</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>

            {/* Hero Split Section */}
            <section className="py-8 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 items-start">
                        {/* Left Content */}
                        <div className="space-y-6">
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                                Marijuana Packaging
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Compliant, child-resistant, and secure packaging for all cannabis products.
                                We offer a wide range of custom solutions that meet regulatory standards while elevating your brand's presence in the market.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Custom Marijuana Packaging"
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
                            Cannabis Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Secure, compliant, and stylish packaging designed for the cannabis industry.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Card
                                key={index}
                                className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                            >
                                <Link to={product.link}>
                                    <CardContent className="p-0">
                                        <div className="w-full aspect-square overflow-hidden">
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
                  <title>Marijuana Packaging | CustomPackMakers</title>
                  <meta name="description" content="Choose the outer carton to fit the sealed primary package." />
                </Helmet>
                <h2>Choosing Marijuana Packaging</h2>
                <p>Choose the outer carton to fit the sealed primary package. Leave readable space for your product information, and confirm any local labeling and closure rules that apply to the order.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default MarijuanaPackaging;

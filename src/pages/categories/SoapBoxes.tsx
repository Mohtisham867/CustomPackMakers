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

import heroImage from "@/assets/industry/soap-boxes/soap hero.webp";

// Specific images
import kraftSoapBoxes from "@/assets/industry/soap-boxes/custom-kraft-soap-boxes.webp";
import bathBombPackaging from "@/assets/industry/soap-boxes/bath-bomb-packaging.webp";
import wrappingPaper from "@/assets/industry/soap-boxes/custom-soap-wrapping-paper.webp";
import handmadeSoapBoxes from "@/assets/industry/soap-boxes/custom-handmade-soap-boxes.webp";
import squareSoapBoxes from "@/assets/industry/soap-boxes/square-soap-boxes.webp";
import soapBarBoxes from "@/assets/industry/soap-boxes/custom-soap-bar-boxes.webp";
import luxurySoapPackaging from "@/assets/industry/soap-boxes/luxury-soap-packaging.webp";
import soapSleeves from "@/assets/industry/soap-boxes/soap-sleeves.webp";
import soapBarLabels from "@/assets/industry/soap-boxes/Soap Bar Labels.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Kraft Soap Boxes", image: kraftSoapBoxes, description: "Eco-friendly, rustic packaging for natural soaps featuring sustainable materials and organic aesthetic appeal", link: "/industries/soap-boxes/custom-kraft-soap-boxes" },
    { name: "Bath Bomb Packaging", image: bathBombPackaging, description: "Vibrant and protective boxes for bath bombs designed to keep products fresh and aromatic during retail display", link: "/industries/soap-boxes/bath-bomb-packaging" },
    { name: "Custom Soap Wrapping Paper", image: wrappingPaper, description: "Elegant wrapping paper for a premium touch, providing a sophisticated layer of protection for artisanal soaps", link: "/industries/soap-boxes/custom-soap-wrapping-paper" },
    { name: "Custom Handmade Soap Boxes", image: handmadeSoapBoxes, description: "Artisanal boxes crafted for your handmade creations, highlighting the unique quality of your specialty soap line", link: "/industries/soap-boxes/custom-handmade-soap-boxes" },
    { name: "Square Soap Boxes", image: squareSoapBoxes, description: "Modern square boxes for unique soap shapes, offering a clean and contemporary look for professional branding", link: "/industries/soap-boxes/square-soap-boxes" },
    { name: "Custom Soap Bar Boxes", image: soapBarBoxes, description: "Standard fit boxes for soap bars of all sizes, featuring durable construction and high-quality printed designs", link: "/industries/soap-boxes/custom-soap-bar-boxes" },
    { name: "Luxury Soap Packaging", image: luxurySoapPackaging, description: "Premium rigid boxes for high-end soap brands, combining luxurious finishes with superior product protection", link: "/industries/soap-boxes/luxury-soap-packaging" },
    { name: "Soap Sleeves", image: soapSleeves, description: "Minimalist sleeves to showcase your soap, allowing customers to see the product while maintaining brand identity", link: "/industries/soap-boxes/soap-sleeves" },
    { name: "Soap Bar Labels", image: soapBarLabels, description: "Custom labels to brand your soap bars with professional graphics and essential product information display", link: "/industries/soap-boxes/soap-bar-labels" },
];

const productOptions = [
    "Custom Kraft Soap Boxes",
    "Bath Bomb Packaging",
    "Custom Soap Wrapping Paper",
    "Custom Handmade Soap Boxes",
    "Square Soap Boxes",
    "Custom Soap Bar Boxes",
    "Luxury Soap Packaging",
    "Soap Sleeves",
    "Soap Bar Labels",
];

const SoapBoxes = () => {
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
                                <BreadcrumbPage>Soap Boxes</BreadcrumbPage>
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
                                Soap Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Hygienic, attractive, and protective packaging solutions for soap and bath products.
                                Elevate your brand with our custom soap packaging designed to preserve freshness and appeal to customers.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg, bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Soap Boxes Packaging"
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
                            Soap Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Choose from our wide variety of soap packaging styles, materials, and finishes.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index}>
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                                >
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
                  <title>Soap Boxes | CustomPackMakers</title>
                  <meta name="description" content="Measure bars after curing if their dimensions change during production." />
                </Helmet>
                <h2>Choosing Soap Boxes</h2>
                <p>Measure bars after curing if their dimensions change during production. Choose a full carton for coverage, a sleeve for easy handling or a cutout when shoppers should see the color of the bar.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default SoapBoxes;

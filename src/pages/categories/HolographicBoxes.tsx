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
import holographicBoxesHero from "@/assets/material/holographic-boxes/holographic-boxes-hero.webp";
import holographicMylarBags from "@/assets/material/holographic-boxes/holographic-mylar-bags.webp";
import holographicBags from "@/assets/material/holographic-boxes/holographic-bags.webp";
import holographicFoilingBoxes from "@/assets/material/holographic-boxes/holographic-foiling-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

// Product list for dropdown
const holographicBoxProducts = [
    "Holographic Mylar Bags",
    "Holographic Bags",
    "Holographic Foiling Boxes",
];

const relatedProducts = [
    { name: "Holographic Mylar Bags", image: holographicMylarBags, description: "Flexible metallic pouches with rainbow finish designed for maximum barrier protection and stunning shelf impact", path: "/box-by-material/holographic-boxes/holographic-mylar-bags" },
    { name: "Holographic Bags", image: holographicBags, description: "Premium shiny retail and gift bags featuring eye-catching iridescent effects and durable carrying handles", path: "/box-by-material/holographic-boxes/holographic-bags" },
    { name: "Holographic Foiling Boxes", image: holographicFoilingBoxes, description: "Luxury boxes with stamped holographic foil designed to create a premium, futuristic brand experience", path: "/box-by-material/holographic-boxes/holographic-foiling-boxes" },
];

const HolographicBoxes = () => {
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
                                    <Link to="/materials">Box by Materials</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Holographic Boxes</BreadcrumbPage>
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
                        <div className="space-y-6 text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                                Holographic Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Captivate your customers with our mesmerizing holographic packaging.
                                These iridescent boxes and bags create a stunning visual experience, perfect for beauty, tech, and luxury brands.
                            </p>
                            <div className="pt-4 flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={holographicBoxesHero}
                                        alt="Holographic Boxes Hero"
                                        className="w-full h-full object-cover" loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Form */}
                        <div className="flex justify-end">
                            <InstantQuoteFormCompact customProducts={holographicBoxProducts} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products Section */}
            <section className="py-16 bg-accent/20">
                <div className="container mx-auto px-4">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Iridescent Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Shine brighter than the competition with our range of holographic packaging options.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.path} key={index} className="block group">
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer h-full"
                                >
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="h-48 lg:h-72 w-full flex items-center justify-center bg-gray-50 rounded-t-lg overflow-hidden shrink-0">
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-full w-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-muted flex items-center justify-center">
                                                    <p className="text-muted-foreground text-xs">Image placeholder</p>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 border-t border-border flex-grow">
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
                  <title>Holographic Boxes | CustomPackMakers</title>
                  <meta name="description" content="Use reflective accents in places where the light can catch them without reducing the legibility of text." />
                </Helmet>
                <h2>Choosing Holographic Boxes</h2>
                <p>Use reflective accents in places where the light can catch them without reducing the legibility of text. Review a physical sample under retail lighting if a particular color shift matters to the design.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default HolographicBoxes;

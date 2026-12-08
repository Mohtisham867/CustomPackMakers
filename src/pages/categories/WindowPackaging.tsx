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
import windowPackagingHero from "@/assets/shape-style/window-packaging/window-packaging-hero.webp";

import candleBoxesWithWindow from "@/assets/shape-style/window-packaging/candle-boxes-with-window.webp";
import gableBoxesWithWindow from "@/assets/shape-style/window-packaging/gable-boxes-with-window.webp";
import halloweenWindowBoxes from "@/assets/shape-style/window-packaging/halloween-window-boxes.webp";
import soapBoxesWithWindow from "@/assets/shape-style/window-packaging/soap-boxes-with-window.webp";
import pillowBoxesWithWindow from "@/assets/shape-style/window-packaging/pillow-boxes-with-window.webp";
import kraftPaperBoxesWithWindow from "@/assets/shape-style/window-packaging/kraft-paper-boxes-with-window.webp";
import candyBoxesWithWindow from "@/assets/shape-style/window-packaging/candy-boxes-with-window.webp";
import cookieBoxesWithWindow from "@/assets/shape-style/window-packaging/cookie-boxes-with-window.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Candle Boxes With Window", link: "/shapes-styles/window-packaging/candle-boxes-with-window", image: candleBoxesWithWindow, description: "Showcase your candles with elegance and transparency featuring precise die-cut windows and luxury print" },
    { name: "Gable Boxes with Window", link: "/shapes-styles/window-packaging/gable-boxes-with-window", image: gableBoxesWithWindow, description: "Convenient handle boxes with a peek-inside window featuring easy-carry design and sturdy retail display" },
    { name: "Halloween Window Boxes", link: "/shapes-styles/window-packaging/halloween-window-boxes", image: halloweenWindowBoxes, description: "Spooky and fun window boxes for Halloween treats featuring thematic graphics and clear viewing panels" },
    { name: "Soap Boxes With Window", link: "/shapes-styles/window-packaging/soap-boxes-with-window", image: soapBoxesWithWindow, description: "Let customers smell and see your handmade soaps featuring breathable windows and moisture-proof coatings" },
    { name: "Pillow Boxes With Window", link: "/shapes-styles/window-packaging/pillow-boxes-with-window", image: pillowBoxesWithWindow, description: "Unique curved boxes with a stylish display window featuring elegant shapes and premium decorative prints" },
    { name: "Kraft Paper Boxes With Window", link: "/shapes-styles/window-packaging/kraft-paper-boxes-with-window", image: kraftPaperBoxesWithWindow, description: "Eco-friendly natural look with product visibility featuring sustainable kraft board and clear PET windows" },
    { name: "Candy Boxes With Window", link: "/shapes-styles/window-packaging/candy-boxes-with-window", image: candyBoxesWithWindow, description: "Perfect for displaying colorful candies and sweets featuring grease-proof linings and vibrant graphics" },
    { name: "Cookie Boxes With Window", link: "/shapes-styles/window-packaging/cookie-boxes-with-window", image: cookieBoxesWithWindow, description: "Keep cookies fresh while showing them off featuring food-safe materials and elegant professional designs" },
];

const productOptions = relatedProducts.map(p => p.name);

const WindowPackaging = () => {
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
                                    <Link to="/shapes-styles">Shapes & Styles</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Window Packaging</BreadcrumbPage>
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
                        <div className="space-y-6 text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                                Window Packaging
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4 px-4 lg:px-0">
                                enhance product visibility with our premium window packaging. Designed to showcase your items while providing protection, these boxes utilize clear windows to create an enticing display that drives sales.
                            </p>
                            <div className="pt-4 flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={windowPackagingHero}
                                        alt="Window Packaging Hero"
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
                            Clear View Packaging
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Browse our versatile collection of boxes featuring clear windows, perfect for retail and gifting.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index}>
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                                >
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="h-48 lg:h-72 w-full shrink-0 bg-gray-50 rounded-t-lg overflow-hidden">
                                            {/* Product image placeholder */}
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-muted flex items-center justify-center">
                                                    <p className="text-muted-foreground text-xs">Image placeholder</p>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 border-t border-border flex-1">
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
                  <title>Window Packaging | CustomPackMakers</title>
                  <meta name="description" content="Decide which part of the product should be visible from the front." />
                </Helmet>
                <h2>Choosing Window Packaging</h2>
                <p>Decide which part of the product should be visible from the front. Size the opening around that feature and leave enough board around the edges to keep the panel rigid.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default WindowPackaging;

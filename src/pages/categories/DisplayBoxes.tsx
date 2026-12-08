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

// Product Images
import brochureDisplayHolder from "@/assets/shape-style/display-boxes/brochure-display-holder.webp";
import customCandleDisplayBoxes from "@/assets/shape-style/display-boxes/custom-candle-display-boxes.webp";
import customPreRollDisplayBoxes from "@/assets/shape-style/display-boxes/custom-pre-roll-display-boxes.webp";
import vapeDisplayBoxes from "@/assets/shape-style/display-boxes/vape-display-boxes.webp";
import cardboardDisplayBoxes from "@/assets/shape-style/display-boxes/cardboard-display-boxes.webp";
import counterDisplayBoxes from "@/assets/shape-style/display-boxes/counter-display-boxes.webp";
import jewelryDisplayBoxes from "@/assets/shape-style/display-boxes/jewelry-display-boxes.webp";
import cbdDisplayBoxes from "@/assets/shape-style/display-boxes/cbd-display-boxes.webp";
import lollipopDisplayBoxes from "@/assets/shape-style/display-boxes/lollipop-display-boxes.webp";
import cigaretteDisplayBoxes from "@/assets/shape-style/display-boxes/cigarette-display-boxes.webp";
import cosmeticDisplayBoxes from "@/assets/shape-style/display-boxes/cosmetic-display-boxes.webp";
import clearLidBoxes from "@/assets/shape-style/display-boxes/clear-lid-boxes.webp";
import productDisplayBoxes from "@/assets/shape-style/display-boxes/product-display-boxes.webp";
import countertopDisplayBoxes from "@/assets/shape-style/display-boxes/countertop-display-boxes.webp";
import watchDisplayBoxes from "@/assets/shape-style/display-boxes/watch-display-boxes.webp";
import healthCounterDisplayBoxes from "@/assets/shape-style/display-boxes/health-counter-display-boxes.webp";
import candyDisplayBoxes from "@/assets/shape-style/display-boxes/candy-display-boxes.webp";
import displayBoxesHero from "@/assets/shape-style/display-boxes/display-boxes-hero.webp";
import { SEOContent } from "@/components/SEOContent";


const relatedProducts = [
    { name: "Brochure Display Holder", image: brochureDisplayHolder, slug: "brochure-display-holder", description: "Professional holders for brochures and flyers designed for high visibility in lobbies and retail environments" },
    { name: "Custom Candle Display Boxes", image: customCandleDisplayBoxes, slug: "custom-candle-display-boxes", description: "Attractive display boxes for candles featured with protective inserts and premium branding for shelf appeal" },
    { name: "Custom Pre Roll Display Boxes", image: customPreRollDisplayBoxes, slug: "custom-pre-roll-display-boxes", description: "Secure display packaging for pre-rolls offering clear product visibility and organized retail counter presence" },
    { name: "Vape Display Boxes", image: vapeDisplayBoxes, slug: "vape-display-boxes", description: "Custom displays for vape products featuring eye-catching graphics and sturdy construction for retail use" },
    { name: "Cardboard Display Boxes", image: cardboardDisplayBoxes, slug: "cardboard-display-boxes", description: "Eco-friendly cardboard display solutions providing sustainable and lightweight packaging for general retail" },
    { name: "Counter Display Boxes", image: counterDisplayBoxes, slug: "counter-display-boxes", description: "Eye-catching boxes for counter placement designed to drive impulse purchases with bold branding and layout" },
    { name: "Jewelry Display Boxes", image: jewelryDisplayBoxes, slug: "jewelry-display-boxes", description: "Elegant displays for jewelry items highlighting detail and luxury with premium finishes and protective linings" },
    { name: "CBD Display Boxes", image: cbdDisplayBoxes, slug: "cbd-display-boxes", description: "Custom packaging for CBD product displays featured with compliant labeling and attractive design elements" },
    { name: "Lollipop Display Boxes", image: lollipopDisplayBoxes, slug: "lollipop-display-boxes", description: "Fun and functional lollipop displays with secure holders designed to catch the eye of younger consumers" },
    { name: "Cigarette Display Boxes", image: cigaretteDisplayBoxes, slug: "cigarette-display-boxes", description: "Organized display units for cigarette packs providing efficient retail storage and prominent brand visibility" },
    { name: "Cosmetic Display Boxes", image: cosmeticDisplayBoxes, slug: "cosmetic-display-boxes", description: "Stylish displays for cosmetic lines offering tiered layouts for product organization and high-end aesthetics" },
    { name: "Clear Lid Boxes", image: clearLidBoxes, slug: "clear-lid-boxes", description: "Boxes with clear lids for product visibility allowing customers to view contents while ensuring safety" },
    { name: "Product Display Boxes", image: productDisplayBoxes, slug: "product-display-boxes", description: "Versatile boxes for various retail products designed for multi-functional storage and attractive shelf presence" },
    { name: "Countertop Display Boxes", image: countertopDisplayBoxes, slug: "countertop-display-boxes", description: "Compact displays for limited counter space offering efficient product merchandising in smaller retail areas" },
    { name: "Watch Display Boxes", image: watchDisplayBoxes, slug: "watch-display-boxes", description: "Premium display boxes for watches featuring cushioned interiors and luxury exterior branding for retailers" },
    { name: "Health Counter Display Boxes", image: healthCounterDisplayBoxes, slug: "health-counter-display-boxes", description: "Clean and professional health product displays designed for pharmacies and health-conscious retail stores" },
    { name: "Candy Display Boxes", image: candyDisplayBoxes, slug: "candy-display-boxes", description: "Bright and appealing candy display boxes featuring colorful graphics and divided compartments for variety" },
];

const productOptions = [
    "Brochure Display Holder",
    "Custom Candle Display Boxes",
    "Custom Pre Roll Display Boxes",
    "Vape Display Boxes",
    "Cardboard Display Boxes",
    "Counter Display Boxes",
    "Jewelry Display Boxes",
    "CBD Display Boxes",
    "Lollipop Display Boxes",
    "Cigarette Display Boxes",
    "Cosmetic Display Boxes",
    "Clear Lid Boxes",
    "Product Display Boxes",
    "Countertop Display Boxes",
    "Watch Display Boxes",
    "Health Counter Display Boxes",
    "Candy Display Boxes",
];

const DisplayBoxes = () => {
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
                                    <Link to="/shapes-styles">Shapes & Style</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Display Boxes</BreadcrumbPage>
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
                                Display Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Custom, attractive, and robust packaging solutions designed to showcase products effectively in retail and counter settings.
                            </p>
                            <div className="pt-4">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={displayBoxesHero}
                                        alt="Display Boxes Hero"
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
                            Display Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our comprehensive selection of display packaging solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            <Link key={index} to={`/shapes-styles/display-boxes/${product.slug}`}>
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                                >
                                    <CardContent className="p-0">
                                        <div className="h-48 lg:h-72 w-full bg-gray-50 rounded-t-lg overflow-hidden">
                                            {/* Product image placeholder - intentionally empty */}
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
                  <title>Display Boxes | CustomPackMakers</title>
                  <meta name="description" content="Share the counter footprint, row depth and number of units to display." />
                </Helmet>
                <h2>Choosing Display Boxes</h2>
                <p>Share the counter footprint, row depth and number of units to display. Choose a front opening that makes merchandise easy to reach and a header panel visible behind the products.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default DisplayBoxes;

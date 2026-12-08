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
import kraftGableBox from "@/assets/shape-style/gable-boxes/kraft-gable-boxes.webp";
import christmasGableBox from "@/assets/shape-style/gable-boxes/christmas-gable-boxes.webp";
import whiteGableBox from "@/assets/shape-style/gable-boxes/white-gable-boxes.webp";
import largeGableBox from "@/assets/shape-style/gable-boxes/large-gable-boxes.webp";
import gableGiftBox from "@/assets/shape-style/gable-boxes/gable-gift-boxes.webp";
import blackGableBox from "@/assets/shape-style/gable-boxes/black-gable-boxes.webp";
import gableBoxWindow from "@/assets/shape-style/gable-boxes/gable-boxes-with-window.webp";
import gableBag from "@/assets/shape-style/gable-boxes/gable-bags.webp";
import blueGableBox from "@/assets/shape-style/gable-boxes/blue-gable-boxes.webp";
import cardboardGableBox from "@/assets/shape-style/gable-boxes/cardboard-gable-boxes.webp";
import redGableBox from "@/assets/shape-style/gable-boxes/red-gable-boxes.webp";
import kraftPaperGableBox from "@/assets/shape-style/gable-boxes/kraft-paper-gable-box.webp";
import gableBoxesHero from "@/assets/shape-style/gable-boxes/gable-boxes-hero.webp";
import { SEOContent } from "@/components/SEOContent";

const gableProducts = [
    "Kraft Gable Boxes",
    "Christmas Gable Boxes",
    "White Gable Boxes",
    "Large Gable Boxes",
    "Gable Gift Boxes",
    "Black Gable Boxes",
    "Gable Boxes with Window",
    "Gable Bags",
    "Blue Gable Boxes",
    "Cardboard Gable Boxes",
    "Red Gable Boxes",
    "Kraft Paper Gable Box",
];

const relatedProducts = [
    { name: "Kraft Gable Boxes", image: kraftGableBox, description: "Natural eco-friendly kraft gable boxes featuring a rustic charm and durable eco-conscious material", path: "/shapes-styles/gable-boxes/kraft-gable-boxes" },
    { name: "Christmas Gable Boxes", image: christmasGableBox, description: "Festive holiday themed gable packing designed with seasonal motifs to delight your gift recipients", path: "/shapes-styles/gable-boxes/christmas-gable-boxes" },
    { name: "White Gable Boxes", image: whiteGableBox, description: "Clean and elegant white gable boxes offering a versatile professional look for any retail product", path: "/shapes-styles/gable-boxes/white-gable-boxes" },
    { name: "Large Gable Boxes", image: largeGableBox, description: "Extra spacious gable boxes for larger items featuring reinforced bases and sturdy carrying handles", path: "/shapes-styles/gable-boxes/large-gable-boxes" },
    { name: "Gable Gift Boxes", image: gableGiftBox, description: "Perfect for gifting and special occasions featuring unique shapes and premium customizable branding", path: "/shapes-styles/gable-boxes/gable-gift-boxes" },
    { name: "Black Gable Boxes", image: blackGableBox, description: "Premium black finish for a luxury look designed for high-end boutique retail and gift presentations", path: "/shapes-styles/gable-boxes/black-gable-boxes" },
    { name: "Gable Boxes with Window", image: gableBoxWindow, description: "Showcase your product with a clear window inset perfect for bakery items and visual retail display", path: "/shapes-styles/gable-boxes/gable-boxes-with-window" },
    { name: "Gable Bags", image: gableBag, description: "Convenient bag-style gable packaging designed for easy carry and stylish retail shelf presentation", path: "/shapes-styles/gable-boxes/gable-bags" },
    { name: "Blue Gable Boxes", image: blueGableBox, description: "Vibrant blue boxes to stand out on retail shelves featuring high-quality print and durable board", path: "/shapes-styles/gable-boxes/blue-gable-boxes" },
    { name: "Cardboard Gable Boxes", image: cardboardGableBox, description: "Sturdy cardboard construction offering maximum protection for food items and small retail products", path: "/shapes-styles/gable-boxes/cardboard-gable-boxes" },
    { name: "Red Gable Boxes", image: redGableBox, description: "Bold red gable boxes for high visibility and festive impact perfect for seasonal retail promotions", path: "/shapes-styles/gable-boxes/red-gable-boxes" },
    { name: "Kraft Paper Gable Box", image: kraftPaperGableBox, description: "Simple and classic kraft paper design engineered for sustainability and professional minimalist style", path: "/shapes-styles/gable-boxes/kraft-paper-gable-box" },
];

const GableBoxes = () => {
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
                                <BreadcrumbPage>Gable Boxes</BreadcrumbPage>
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
                                Gable Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4 px-4 lg:px-0">
                                Our gable boxes combine functionality with style, featuring a convenient built-in handle and a unique shape that stands out. Perfect for food, gifts, and retail packaging, these boxes offer a secure and attractive way to present your products.
                            </p>
                            <div className="pt-4 flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={gableBoxesHero}
                                        alt="Gable Boxes Hero"
                                        className="w-full h-full object-cover" loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Form */}
                        <div className="flex justify-end">
                            <InstantQuoteFormCompact customProducts={gableProducts} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products Section */}
            <section className="py-16 bg-accent/20">
                <div className="container mx-auto px-4">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Gable Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our diverse collection of gable box styles and finishes.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            <Link key={index} to={product.path} className="block">
                                <Card
                                    className="h-full overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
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
                  <title>Gable Boxes | CustomPackMakers</title>
                  <meta name="description" content="Confirm the packed weight and allow enough clearance under the handle for carrying." />
                </Helmet>
                <h2>Choosing Gable Boxes</h2>
                <p>Confirm the packed weight and allow enough clearance under the handle for carrying. Try the closure on a filled sample to make sure the top stays aligned when the box is lifted.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default GableBoxes;

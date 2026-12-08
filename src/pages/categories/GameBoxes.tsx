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

import heroImage from "@/assets/industry/game-boxes/hero-game-boxes.webp";

// Specific images
import customToyBoxes from "@/assets/industry/game-boxes/custom-toy-boxes.webp";
import playingCardBoxes from "@/assets/industry/game-boxes/playing-card-boxes.webp";
import subscriptionBoxes from "@/assets/industry/game-boxes/gaming-subscription-box.webp";
import boardGameBoxes from "@/assets/industry/game-boxes/custom-board-game-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Toy Boxes", image: customToyBoxes, description: "Bright and colorful packaging for toys featuring vibrant graphics and child-safe protective materials", href: "/industries/game-boxes/custom-toy-boxes" },
    { name: "Playing Card Boxes", image: playingCardBoxes, description: "Premium tuck boxes for card decks with precise fit and smooth-opening closure mechanisms", href: "/industries/game-boxes/playing-card-boxes" },
    { name: "Gaming Subscription Box", image: subscriptionBoxes, description: "Engaging mailer boxes for gamer gear featuring bold designs and protective interior compartments", href: "/industries/game-boxes/gaming-subscription-box" },
    { name: "Custom Board Game Boxes", image: boardGameBoxes, description: "Durable rigid boxes for board games with reinforced corners and component-organizing inserts", href: "/industries/game-boxes/custom-board-game-boxes" },
];

const productOptions = [
    "Custom Toy Boxes",
    "Playing Card Boxes",
    "Gaming Subscription Box",
    "Custom Board Game Boxes",
];

const GameBoxes = () => {
    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Header />

            {/* Breadcrumb */}
            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[110px] md:mt-[140px]">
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
                                <BreadcrumbPage>Game Boxes</BreadcrumbPage>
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
                                Game Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Level up your brand with durable, engaging, and premium packaging for toys, cards, and games.
                                Our custom game boxes are designed to protect components while showcasing vibrant artwork
                                that captivates players on the shelf and during unboxing.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Game and Toy Packaging"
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
                            Game Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Innovative packaging designed to enhance the gaming experience and protect your products.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.href} key={index} className="block group">
                                <Card className="overflow-hidden border-border bg-card hover:shadow-xl transition-all duration-300 h-full group-hover:-translate-y-1">
                                    <CardContent className="p-0">
                                        <div className="w-full aspect-square overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy"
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
                  <title>Game Boxes | CustomPackMakers</title>
                  <meta name="description" content="Lay out cards, boards and accessories before settling the box depth." />
                </Helmet>
                <h2>Choosing Game Boxes</h2>
                <p>Lay out cards, boards and accessories before settling the box depth. Compartments help prevent pieces from mixing, and a clear side label makes games easier to identify on a shelf.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default GameBoxes;

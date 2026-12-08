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

import weedBoxesHero from "@/assets/industry/weed-boxes/weed-boxes-hero.webp";
import weedSubscriptionBox from "@/assets/industry/weed-boxes/weed-subscription-box.webp";
import weedMysteryBox from "@/assets/industry/weed-boxes/weed-mystery-box.webp";
import monthlyWeedBox from "@/assets/industry/weed-boxes/monthly-weed-box.webp";
import weedGiftBox from "@/assets/industry/weed-boxes/weed-gift-box.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Weed Subscription Box", image: weedSubscriptionBox, description: "Monthly cannabis subscription packaging featuring discreet outer boxes and custom-fitted internal inserts", slug: "/industries/weed-boxes/weed-subscription-box" },
    { name: "Weed Mystery Boxes", image: weedMysteryBox, description: "Exciting mystery box packaging for cannabis featuring surprise elements and high-impact custom graphics", slug: "/industries/weed-boxes/weed-mystery-boxes" },
    { name: "Monthly Weed Boxes", image: monthlyWeedBox, description: "Regular monthly delivery packaging solutions featuring durable construction and professional brand marks", slug: "/industries/weed-boxes/monthly-weed-boxes" },
    { name: "Weed Gift Boxes", image: weedGiftBox, description: "Premium gift packaging for cannabis products featuring luxury textures and elegant ribbon closures for gifts", slug: "/industries/weed-boxes/weed-gift-boxes" },
];

const productOptions = [
    "Weed Subscription Box",
    "Weed Mystery Boxes",
    "Monthly Weed Boxes",
    "Weed Gift Boxes",
];

const WeedBoxes = () => {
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
                                <BreadcrumbPage>Weed Boxes</BreadcrumbPage>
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
                                Weed Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Discover our discreet, secure, and customizable subscription and mystery packaging solutions for cannabis products.
                                Perfect for monthly deliveries, gift boxes, and subscription services, our packaging ensures privacy and premium presentation.
                                Designed to protect your products while maintaining a professional and appealing appearance.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={weedBoxesHero}
                                        alt="Weed Boxes Background"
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
                            Weed Box Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our subscription and gift box packaging solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.slug} key={index}>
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
                  <title>Weed Boxes | CustomPackMakers</title>
                  <meta name="description" content="Build the outer box around the sealed container or pouch." />
                </Helmet>
                <h2>Choosing Weed Boxes</h2>
                <p>Build the outer box around the sealed container or pouch. Consider how product variants, batch information and any required labeling will be distinguished without opening the pack.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default WeedBoxes;

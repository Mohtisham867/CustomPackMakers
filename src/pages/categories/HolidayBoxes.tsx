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

import heroImage from "@/assets/industry/holiday-boxes/holiday-boxes-hero.webp";

// Specific images
import christmasGiftBoxes from "@/assets/industry/holiday-boxes/christmas-gift-boxes.webp";
import halloweenBoxes from "@/assets/industry/holiday-boxes/halloween-boxes.webp";
import holidayGiftBoxes from "@/assets/industry/holiday-boxes/holiday-gift-boxes.webp";
import thanksgivingBoxes from "@/assets/industry/holiday-boxes/thanksgiving-boxes.webp";
import thanksgivingFoodBoxes from "@/assets/industry/holiday-boxes/Thanksgiving Food Boxes.webp";
import valentinesBoxes from "@/assets/industry/holiday-boxes/valentines-boxes.webp";
import halloweenWindowBoxes from "@/assets/industry/holiday-boxes/Halloween Window Boxes.webp";
import christmasPillowBoxes from "@/assets/industry/holiday-boxes/Christmas pillow.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Christmas Gift Boxes", image: christmasGiftBoxes, description: "Festive boxes perfect for holiday gifting featuring vibrant seasonal artwork and premium textured finishes", link: "/industries/holiday-boxes/christmas-gift-boxes" },
    { name: "Custom Halloween Boxes", image: halloweenBoxes, description: "Spooky and fun packaging for Halloween treats designed with high-impact graphics and durable construction", link: "/industries/holiday-boxes/custom-halloween-boxes" },
    { name: "Holiday Gift Boxes", image: holidayGiftBoxes, description: "Elegant boxes for any holiday celebration featuring versatile designs and premium customizable branding options", link: "/industries/holiday-boxes/holiday-gift-boxes" },
    { name: "Thanksgiving Boxes", image: thanksgivingBoxes, description: "Warm and inviting packaging for Thanksgiving celebrations featuring autumnal themes and sturdy construction", link: "/industries/holiday-boxes/thanksgiving-boxes" },
    { name: "Thanksgiving Food Boxes", image: thanksgivingFoodBoxes, description: "Durable boxes for Thanksgiving feasts designed for safe transport of baked goods and festive food items", link: "/industries/holiday-boxes/thanksgiving-food-boxes" },
    { name: "Custom Valentines Boxes", image: valentinesBoxes, description: "Romantic packaging for Valentine's Day gifts featuring heart-shaped die-cuts and premium soft-touch finishes", link: "/industries/holiday-boxes/custom-valentines-boxes" },
    { name: "Halloween Window Boxes", image: halloweenWindowBoxes, description: "Showcase your spooky treats with window boxes featuring clear PET windows and vibrant Halloween graphics", link: "/industries/holiday-boxes/halloween-window-boxes" },
    { name: "Christmas Pillow Boxes", image: christmasPillowBoxes, description: "Charming pillow boxes for small holiday favors featuring unique curved edges and festive holiday patterns", link: "/industries/holiday-boxes/christmas-pillow-boxes" },
];

const productOptions = [
    "Christmas Gift Boxes",
    "Custom Halloween Boxes",
    "Holiday Gift Boxes",
    "Thanksgiving Boxes",
    "Thanksgiving Food Boxes",
    "Custom Valentines Boxes",
    "Halloween Window Boxes",
    "Christmas Pillow Boxes",
];

const HolidayBoxes = () => {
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
                                <BreadcrumbPage>Holiday Boxes</BreadcrumbPage>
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
                                Holiday Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Festive, custom-designed packaging for seasonal gifts and celebrations.
                                Make every holiday special with our range of themed boxes that add joy and excitement
                                to your products, ensuring they stand out during the festive season.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Custom Holiday Boxes"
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
                            Seasonal Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Celebrating every occasion with unique and high-quality packaging designs.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index} className="block group h-full">
                                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 h-full">
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="w-full aspect-square overflow-hidden bg-white">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        </div>
                                        <div className="p-4 border-t border-border flex-grow flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-semibold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">
                                                    {product.name}
                                                </h3>
                                                <p className="text-xs text-muted-foreground line-clamp-2">
                                                    {product.description}
                                                </p>
                                            </div>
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
                  <title>Holiday Boxes | CustomPackMakers</title>
                  <meta name="description" content="For packaging that spans multiple holidays, keep the main structure reusable and vary the printed sleeve or insert." />
                </Helmet>
                <h2>Choosing Holiday Boxes</h2>
                <p>For packaging that spans multiple holidays, keep the main structure reusable and vary the printed sleeve or insert. Send the artwork versions and packing deadlines with the quote request.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default HolidayBoxes;

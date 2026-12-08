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

import heroImage from "@/assets/industry/gift-boxes/gift hero.webp";

// Specific images
import favorBoxes from "@/assets/industry/gift-boxes/favor_boxes_square.webp";
import giftCardBoxes from "@/assets/industry/gift-boxes/Gift Card Boxes.webp";
import customPrintedGiftBoxes from "@/assets/industry/gift-boxes/Custom Printed Gift Boxes.webp";
import hempGiftBoxes from "@/assets/industry/gift-boxes/Hemp Gift Boxes.webp";
import cardboardGiftBoxes from "@/assets/industry/gift-boxes/Cardboard Gift Boxes.webp";
import chocolateGiftBoxes from "@/assets/industry/gift-boxes/Chocolate Gift Boxes.webp";
import giftTags from "@/assets/industry/gift-boxes/Gift Tags.webp";
import gableGiftBoxes from "@/assets/shape-style/gable-boxes/gable-gift-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Favor Boxes", image: favorBoxes, description: "Charming pillow boxes for party favors and gifts with easy assembly and elegant curved design", path: "/industries/gift-boxes/favor-boxes" },
    { name: "Gift Card Boxes", image: giftCardBoxes, description: "Elegant sleeve and tray boxes for gift cards featuring premium finishes and secure closure", path: "/industries/gift-boxes/gift-card-boxes" },
    { name: "Custom Printed Gift Boxes", image: customPrintedGiftBoxes, description: "High-end rigid boxes with custom printing offering luxurious presentation and durable construction", path: "/industries/gift-boxes/custom-printed-gift-boxes" },
    { name: "Hemp Gift Boxes", image: hempGiftBoxes, description: "Eco-friendly hemp packaging for gifts featuring sustainable materials and natural aesthetic appeal", path: "/industries/gift-boxes/hemp-gift-boxes" },
    { name: "Cardboard Gift Boxes", image: cardboardGiftBoxes, description: "Versatile cardboard boxes for any occasion with customizable sizes and attractive printing options", path: "/industries/gift-boxes/cardboard-gift-boxes" },
    { name: "Chocolate Gift Boxes", image: chocolateGiftBoxes, description: "Deliciously designed boxes for chocolate gifts with protective inserts and premium presentation", path: "/industries/gift-boxes/chocolate-gift-boxes" },
    { name: "Gift Tags", image: giftTags, description: "Custom tags to add a personal touch to your gifts with premium paper and elegant printing", path: "/industries/gift-boxes/gift-tags" },
    { name: "Gable Gift Boxes", image: gableGiftBoxes, description: "Convenient handled boxes for easy gifting featuring sturdy construction and attractive designs", path: "/industries/gift-boxes/gable-gift-boxes" },
];

const productOptions = [
    "Favor Boxes",
    "Gift Card Boxes",
    "Custom Printed Gift Boxes",
    "Hemp Gift Boxes",
    "Cardboard Gift Boxes",
    "Chocolate Gift Boxes",
    "Gift Tags",
    "Gable Gift Boxes",
];

const GiftBoxes = () => {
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
                                <BreadcrumbPage>Gift Boxes</BreadcrumbPage>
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
                                Gift Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Elegant, memorable, and customizable packaging for every occasion and item.
                                Our gift boxes are designed to elevate your presentation, ensuring a lasting impression.
                                Choose from a wide variety of styles and materials to perfectly match your brand and products.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Custom Gift Boxes"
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
                            Gift Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our diverse range of gift packaging options tailored for any need.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Card
                                key={index}
                                className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                            >
                                <Link to={product.path}>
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
                  <title>Gift Boxes | CustomPackMakers</title>
                  <meta name="description" content="Choose how the recipient should open the gift and how it should sit inside." />
                </Helmet>
                <h2>Choosing Gift Boxes</h2>
                <p>Choose how the recipient should open the gift and how it should sit inside. A lift-off lid offers a full reveal, while a drawer box gives small items a tidy presentation.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default GiftBoxes;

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

import heroImage from "@/assets/industry/sports-boxes/sports-boxes-hero.webp";

// Specific images maps
import baseballBoxes from "@/assets/industry/sports-boxes/custom-baseball-boxes.webp";
import golfBallBoxes from "@/assets/industry/sports-boxes/custom-golf-ball-boxes.webp";
import footballBoxes from "@/assets/industry/sports-boxes/football-boxes.webp";
import basketballBoxes from "@/assets/industry/sports-boxes/basketball-boxes.webp";
import tennisBallBoxes from "@/assets/industry/sports-boxes/tennis-ball-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Baseball Boxes", image: baseballBoxes, description: "Protective boxes for collectible or retail baseballs featuring clear viewing windows and sturdy construction", link: "/industries/sports-boxes/custom-baseball-boxes" },
    { name: "Custom Golf Ball Boxes", image: golfBallBoxes, description: "Premium packaging for golf balls perfect for gifts featuring precise internal dividers and luxury finishes", link: "/industries/sports-boxes/custom-golf-ball-boxes" },
    { name: "Football Boxes", image: footballBoxes, description: "Durable boxes designed to hold footballs securely featuring reinforced cardboard and high-impact sports graphics", link: "/industries/sports-boxes/football-boxes" },
    { name: "Basketball Boxes", image: basketballBoxes, description: "Large and sturdy boxes for basketballs featuring handle options and vibrant team-style custom branding", link: "/industries/sports-boxes/basketball-boxes" },
    { name: "Tennis Ball Boxes", image: tennisBallBoxes, description: "Compact boxes for tennis ball sleeves or sets featuring space-efficient design and professional retail look", link: "/industries/sports-boxes/tennis-ball-boxes" },
];

const productOptions = [
    "Custom Baseball Boxes",
    "Custom Golf Ball Boxes",
    "Football Boxes",
    "Basketball Boxes",
    "Tennis Ball Boxes",
];

const SportsBoxes = () => {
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
                                <BreadcrumbLink asChild>
                                    <Link to="/industries/sports-boxes">Sports Boxes</Link>
                                </BreadcrumbLink>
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
                                Sports Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed">
                                Durable, protective, and branded packaging for various sports equipment and balls. Showcase your sporting goods with packaging that champions your brand. Our premium finishes ensure your gear stays safe while delivering an unboxing experience that inspires every athlete.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Sports Boxes Packaging"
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
                            Sports Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Custom designed boxes for all types of sports equipment.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index}>
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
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
                  <title>Sports Boxes | CustomPackMakers</title>
                  <meta name="description" content="Measure equipment at its widest point, including handles and attachments." />
                </Helmet>
                <h2>Choosing Sports Boxes</h2>
                <p>Measure equipment at its widest point, including handles and attachments. Use an insert or end blocks for long items that could move during transit, and keep model or size markings visible.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default SportsBoxes;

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

// Images
import subscriptionBoxesHero from "@/assets/shape-style/subscription-boxes/subscription-boxes-hero.webp";
import candleSubscriptionBox from "@/assets/shape-style/subscription-boxes/candle-subscription-box.webp";
import cbdSubscriptionBox from "@/assets/shape-style/subscription-boxes/cbd-subscription-box.webp";
import chocolateSubscriptionBox from "@/assets/shape-style/subscription-boxes/chocolate-subscription-box.webp";
import cosmeticSubscriptionBox from "@/assets/shape-style/subscription-boxes/cosmetic-subscription-box.webp";
import soapSubscriptionBox from "@/assets/shape-style/subscription-boxes/soap-subscription-box.webp";
import stationerySubscriptionBox from "@/assets/shape-style/subscription-boxes/stationery-subscription-box.webp";
import subscriptionBoxesForMen from "@/assets/shape-style/subscription-boxes/subscription-boxes-for-men.webp";
import subscriptionBoxesForKids from "@/assets/shape-style/subscription-boxes/subscription-boxes-for-kids.webp";
import foodSubscriptionBoxes from "@/assets/shape-style/subscription-boxes/food-subscription-boxes.webp";
import mysterySubscriptionBoxes from "@/assets/shape-style/subscription-boxes/mystery-subscription-boxes.webp";
import candySubscriptionBoxes from "@/assets/shape-style/subscription-boxes/candy-subscription-boxes.webp";
import artSubscriptionBoxes from "@/assets/shape-style/subscription-boxes/art-subscription-boxes.webp";
import petFoodSubscriptionBoxes from "@/assets/shape-style/subscription-boxes/pet-food-subscription-boxes.webp";
import golfSubscriptionBoxes from "@/assets/shape-style/subscription-boxes/golf-subscription-boxes.webp";
import subscriptionBoxesForWomen from "@/assets/shape-style/subscription-boxes/subscription-boxes-for-women.webp";
import monthlySubscriptionBoxes from "@/assets/shape-style/subscription-boxes/monthly-subscription-boxes.webp";
import harryPotterSubscriptionBoxes from "@/assets/shape-style/subscription-boxes/harry-potter-subscription-boxes.webp";
import sportsSubscriptionBoxes from "@/assets/shape-style/subscription-boxes/sports-subscription-boxes.webp";
import disneySubscriptionBoxes from "@/assets/shape-style/subscription-boxes/disney-subscription-boxes.webp";
import { SEOContent } from "@/components/SEOContent";
// Use hero as placeholder for now since we ran out of quota
const placeholderImage = subscriptionBoxesHero;

const relatedProducts = [
    { name: "Candle Subscription Boxes", image: candleSubscriptionBox, description: "Elegant packaging for scented candle subscriptions featuring protective inserts for fragile glass jars" , link: "/shapes-styles/subscription-boxes/candle-subscription-boxes" },
    { name: "CBD Subscription Boxes", image: cbdSubscriptionBox, description: "Secure and professional boxes for CBD products ensuring compliant labeling and child-resistant safety" , link: "/shapes-styles/subscription-boxes/cbd-subscription-boxes" },
    { name: "Chocolate Subscription Box", image: chocolateSubscriptionBox, description: "Luxurious packaging for gourmet chocolates featuring temperature-resistant materials and elegant presentation" , link: "/shapes-styles/subscription-boxes/chocolate-subscription-box" },
    { name: "Cosmetic Subscription Boxes", image: cosmeticSubscriptionBox, description: "Chic designs for beauty and makeup subscriptions featuring glamorous finishes and partitioned compartments" , link: "/shapes-styles/subscription-boxes/cosmetic-subscription-boxes" },
    { name: "Soap Subscription Boxes", image: soapSubscriptionBox, description: "Fresh and clean packaging for artisanal soaps featuring breathable paperboard and moisture protection" , link: "/shapes-styles/subscription-boxes/soap-subscription-boxes" },
    { name: "Stationery Subscription Box", image: stationerySubscriptionBox, description: "Creative boxes for paper and writing supplies featuring protective flat designs for cards and notebooks" , link: "/shapes-styles/subscription-boxes/stationery-subscription-box" },
    { name: "Subscription Boxes For Men", image: subscriptionBoxesForMen, description: "Masculine and bold designs for men's products featuring robust construction and minimalist aesthetics" , link: "/shapes-styles/subscription-boxes/subscription-boxes-for-men" },
    { name: "Subscription Boxes For Kids", image: subscriptionBoxesForKids, description: "Fun and colorful boxes to excite children featuring playful illustrations and safe protective materials" , link: "/shapes-styles/subscription-boxes/subscription-boxes-for-kids" },
    { name: "Food Subscription Boxes", image: foodSubscriptionBoxes, description: "Durable packaging for gourmet food deliveries featuring thermal insulation and food-safe interior coatings" , link: "/shapes-styles/subscription-boxes/food-subscription-boxes" },
    { name: "Mystery Subscription Boxes", image: mysterySubscriptionBoxes, description: "Intriguing designs for surprise box subscriptions featuring opaque packaging and curiosity-building graphics" , link: "/shapes-styles/subscription-boxes/mystery-subscription-boxes" },
    { name: "Candy Subscription Boxes", image: candySubscriptionBoxes, description: "Sweet and vibrant packaging for candy lovers featuring bright colors and secure seals for freshness" , link: "/shapes-styles/subscription-boxes/candy-subscription-boxes" },
    { name: "Art Subscription Boxes", image: artSubscriptionBoxes, description: "Artistic and inspiring boxes for creative supplies featuring durable protection for delicate craft items" , link: "/shapes-styles/subscription-boxes/art-subscription-boxes" },
    { name: "Pet Food Subscription Boxes", image: petFoodSubscriptionBoxes, description: "Sturdy boxes for heavy pet food deliveries featuring reinforced corrugated board and tear-resistant handles" , link: "/shapes-styles/subscription-boxes/pet-food-subscription-boxes" },
    { name: "Golf Subscription Boxes", image: golfSubscriptionBoxes, description: "Sporty and premium boxes for golf enthusiasts featuring protective spacers for clubs and accessories" , link: "/shapes-styles/subscription-boxes/golf-subscription-boxes" },
    { name: "Subscription Boxes For Women", image: subscriptionBoxesForWomen, description: "Elegant and stylish boxes for women's lifestyle products featuring floral prints and soft-touch finishes" , link: "/shapes-styles/subscription-boxes/subscription-boxes-for-women" },
    { name: "Monthly Subscription Boxes", image: monthlySubscriptionBoxes, description: "Reliable packaging for recurring monthly deliveries featuring consistent branding and durable shipping board" , link: "/shapes-styles/subscription-boxes/monthly-subscription-boxes" },
    { name: "Harry Potter Subscription Boxes", image: harryPotterSubscriptionBoxes, description: "Magical wizard-themed boxes for fans featuring cryptic designs and high-fidelity thematic illustrations" , link: "/shapes-styles/subscription-boxes/harry-potter-subscription-boxes" },
    { name: "Sports Subscription Boxes", image: sportsSubscriptionBoxes, description: "Dynamic designs for sports gear and memorabilia featuring action-oriented graphics and robust protection" , link: "/shapes-styles/subscription-boxes/sports-subscription-boxes" },
    { name: "Disney Subscription Boxes", image: disneySubscriptionBoxes, description: "Fairytale-themed boxes for magical unboxing moments featuring iconic characters and enchanting color palettes" , link: "/shapes-styles/subscription-boxes/disney-subscription-boxes" },
];

const productOptions = relatedProducts.map(p => p.name);

const SubscriptionBoxes = () => {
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
                                <BreadcrumbPage>Subscription Boxes</BreadcrumbPage>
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
                                Custom Subscription Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4 px-4 lg:px-0">
                                Create an unforgettable unboxing experience with our custom printed subscription boxes. Durable, stylish, and fully customizable to tell your brand's unique story every month.
                            </p>
                            <div className="pt-4 flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={subscriptionBoxesHero}
                                        alt="Subscription Boxes Hero"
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
                            Subscription Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Find the perfect box for your subscription service, from candles to collectibles.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            product.link ? (
                                <Link key={index} to={product.link} className="block">
                                    <Card
                                        className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer text-left h-full"
                                    >
                                <CardContent className="p-0">
                                    <div className="w-full aspect-square overflow-hidden relative">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-muted flex items-center justify-center relative overflow-hidden">
                                                <img
                                                    src={placeholderImage}
                                                    className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm scale-150"
                                                    alt="placeholder background" loading="lazy"
                                                />
                                                <span className="relative z-10 text-muted-foreground/50 text-xs font-medium px-2 text-center">
                                                    Image Coming Soon
                                                </span>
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
                            ) : (
                                <Card
                                    key={index}
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer text-left h-full"
                                >
                                <CardContent className="p-0">
                                    <div className="w-full aspect-square overflow-hidden relative">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-muted flex items-center justify-center relative overflow-hidden">
                                                <img
                                                    src={placeholderImage}
                                                    className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm scale-150"
                                                    alt="placeholder background" loading="lazy"
                                                />
                                                <span className="relative z-10 text-muted-foreground/50 text-xs font-medium px-2 text-center">
                                                    Image Coming Soon
                                                </span>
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
                            )
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Rating */}

            <BrandRating />

            <QuoteForm />

            <SEOContent>
                <Helmet>
                  <title>Custom Subscription Boxes | CustomPackMakers</title>
                  <meta name="description" content="Measure the largest combination of products you expect in a recurring shipment." />
                </Helmet>
                <h2>Choosing Custom Subscription Boxes</h2>
                <p>Measure the largest combination of products you expect in a recurring shipment. A standard outer mailer with a changeable insert helps you accommodate monthly variations without redesigning the whole box.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default SubscriptionBoxes;

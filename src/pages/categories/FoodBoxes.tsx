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

import heroImage from "@/assets/industry/food-boxes/hero.webp";

// Specific images
import chineseTakeout from "@/assets/industry/food-boxes/chinese-takeout-box.webp";
import donutBoxes from "@/assets/industry/food-boxes/donut-boxes.webp";
import popcornBoxes from "@/assets/industry/food-boxes/popcorn-boxes.webp";
import dietarySupplements from "@/assets/industry/food-boxes/dietary-supplements.webp";
import pizzaSliceBoxes from "@/assets/industry/food-boxes/Custom Pizza Slice Boxes.webp";
import paperFoodBags from "@/assets/industry/food-boxes/paper-food-bags.webp";
import paperFoodTrays from "@/assets/industry/food-boxes/paper-food-trays.webp";
import miniCerealBoxes from "@/assets/industry/food-boxes/mini-cereal-boxes.webp";
import { SEOContent } from "@/components/SEOContent";


const relatedProducts = [
    { name: "Chinese Takeout Boxes", image: chineseTakeout, description: "Classic and durable takeout containers with leak-resistant construction and convenient wire handles", link: "/industries/food-boxes/chinese-takeout-boxes" },
    { name: "Donut Boxes", image: donutBoxes, description: "Delightful packaging for bakery treats featuring grease-resistant materials and attractive window displays", link: "/industries/food-boxes/donut-boxes" },
    { name: "Custom Popcorn Boxes", image: popcornBoxes, description: "Eye-catching boxes for cinema snacks with vibrant graphics and easy-grip design for entertainment venues", link: "/industries/food-boxes/custom-popcorn-boxes" },
    { name: "Dietary Supplement Packaging", image: dietarySupplements, description: "Secure packaging for health products with FDA-compliant labeling and tamper-evident safety features", link: "/industries/food-boxes/dietary-supplement-packaging" },
    { name: "Custom Pizza Slice Boxes", image: pizzaSliceBoxes, description: "Convenient single-slice pizza holders with ventilation holes and grease-proof coating for freshness", link: "/industries/food-boxes/custom-pizza-slice-boxes" },
    { name: "Custom Paper Food Bags", image: paperFoodBags, description: "Eco-friendly bags for takeaway food featuring sustainable materials and comfortable carrying handles", link: "/industries/food-boxes/custom-paper-food-bags" },
    { name: "Paper Food Trays", image: paperFoodTrays, description: "Versatile trays for street food and snacks with sturdy construction and food-safe coating materials", link: "/industries/food-boxes/paper-food-trays" },
    { name: "Mini Cereal Boxes", image: miniCerealBoxes, description: "Compact cereal packaging for single servings with colorful designs and easy-open pour spouts", link: "/industries/food-boxes/mini-cereal-boxes" },
];

const productOptions = [
    "Chinese Takeout Boxes",
    "Donut Boxes",
    "Custom Popcorn Boxes",
    "Dietary Supplement Packaging",
    "Custom Pizza Slice Boxes",
    "Custom Paper Food Bags",
    "Paper Food Trays",
    "Mini Cereal Boxes",
];

const FoodBoxes = () => {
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
                                <BreadcrumbPage>Food Boxes</BreadcrumbPage>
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
                                Food Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Keep your culinary creations fresh and appetizing with our sanitary and temperature-retaining food packaging.
                                Our customizable food boxes are designed for safety and convenience, offering reliable solutions
                                for restaurants, bakeries, and takeout services.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Food Packaging"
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
                            Food Packaging Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            High-quality, food-safe packaging options for all your delicious products.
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
                  <title>Food Boxes | CustomPackMakers</title>
                  <meta name="description" content="Consider serving temperature, food contact and moisture before choosing a structure." />
                </Helmet>
                <h2>Choosing Food Boxes</h2>
                <p>Consider serving temperature, food contact and moisture before choosing a structure. For takeaway orders, look at how the lid closes and whether the package stays stable when stacked.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default FoodBoxes;

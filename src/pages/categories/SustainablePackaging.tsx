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
import heroImage from "@/assets/industry/sustainable-packaging/hero.webp";
import customKraftSoapBoxes from "@/assets/industry/sustainable-packaging/kraft-soap-boxes.webp";
import kraftGiftBoxes from "@/assets/industry/sustainable-packaging/kraft-gift-boxes.webp";
import kraftMylarBags from "@/assets/industry/sustainable-packaging/kraft-mylar-bags.webp";
import kraftFoodBoxes from "@/assets/industry/sustainable-packaging/kraft-food-boxes.webp";
import kraftPieBoxes from "@/assets/industry/sustainable-packaging/kraft-pie-boxes.webp";
import kraftTuckTopBoxes from "@/assets/industry/sustainable-packaging/kraft-tuck-top-boxes.webp";
import kraftMailerBoxes from "@/assets/industry/sustainable-packaging/kraft-mailer-boxes.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Kraft Soap Boxes", image: customKraftSoapBoxes, description: "Eco-friendly kraft soap packaging featuring organic textures and biodegradable materials for sustainable brands", link: "/industries/sustainable-packaging/custom-kraft-soap-boxes" },
    { name: "Kraft Gift Boxes", image: kraftGiftBoxes, description: "Natural look gift boxes for all occasions featuring reinforced structural walls and elegant hemp closures", link: "/industries/sustainable-packaging/kraft-gift-boxes" },
    { name: "Kraft Mylar Bags", image: kraftMylarBags, description: "Sustainable flexible packaging solutions featuring high-barrier liners and eco-friendly kraft paper exteriors", link: "/industries/sustainable-packaging/kraft-mylar-bags" },
    { name: "Kraft Food Boxes", image: kraftFoodBoxes, description: "Food-safe biodegradable kraft boxes featuring leak-resistant linings and vibrant soy-based custom inks", link: "/industries/sustainable-packaging/kraft-food-boxes" },
    { name: "Kraft Pie Boxes", image: kraftPieBoxes, description: "Sturdy kraft boxes for pastries and pies featuring clear compostable windows and reinforced easy-load design", link: "/industries/sustainable-packaging/kraft-pie-boxes" },
    { name: "Kraft Tuck Top Boxes", image: kraftTuckTopBoxes, description: "Versatile tuck top boxes in natural kraft featuring easy-assembly locks and sustainable recycled materials", link: "/industries/sustainable-packaging/kraft-tuck-top-boxes" },
    { name: "Kraft Mailer Boxes", image: kraftMailerBoxes, description: "Durable shipping solutions made from recycled materials featuring high-strength walls and eco-friendly print", link: "/industries/sustainable-packaging/kraft-mailer-boxes" },
];

const productOptions = [
    "Custom Kraft Soap Boxes",
    "Kraft Gift Boxes",
    "Kraft Mylar Bags",
    "Kraft Food Boxes",
    "Kraft Pie Boxes",
    "Kraft Tuck Top Boxes",
    "Kraft Mailer Boxes",
];

const SustainablePackaging = () => {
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
                                <BreadcrumbPage>Sustainable Packaging</BreadcrumbPage>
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
                                Sustainable Packaging
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Embrace eco-friendly solutions with our sustainable packaging options.
                                Specializing in recyclable and biodegradable materials like Kraft,
                                we help you reduce your environmental footprint while maintaining premium quality.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Sustainable Packaging"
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
                            Sustainable Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our range of eco-conscious packaging solutions designed for a greener future.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index} className="flex h-full">
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer w-full flex flex-col"
                                >
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="w-full aspect-square overflow-hidden shrink-0">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        </div>
                                        <div className="p-4 border-t border-border flex-grow">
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
                  <title>Sustainable Packaging | CustomPackMakers</title>
                  <meta name="description" content="Ask how the finished packaging is collected where customers live." />
                </Helmet>
                <h2>Choosing Sustainable Packaging</h2>
                <p>Ask how the finished packaging is collected where customers live. Evaluate the board, coating, window and insert together before choosing a construction or making a recycling claim.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default SustainablePackaging;

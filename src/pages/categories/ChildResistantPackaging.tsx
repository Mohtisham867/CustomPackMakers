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
import heroImage from "@/assets/shape-style/child-resistant-packaging/child-resistant-hero.webp";
import mylarBags from "@/assets/shape-style/child-resistant-packaging/child-resistant-mylar-bags.webp";
import bluntPackaging from "@/assets/shape-style/child-resistant-packaging/child-resistant-blunt-packaging.webp";
import cigaretteBoxes from "@/assets/shape-style/child-resistant-packaging/child-resistant-cigarette-boxes.webp";
import jointPackaging from "@/assets/shape-style/child-resistant-packaging/child-resistant-joint-packaging.webp";
import preRollBox from "@/assets/shape-style/child-resistant-packaging/child-resistant-pre-roll-box.webp";
import { SEOContent } from "@/components/SEOContent";

const products = [
    {
        name: "Child Resistant Mylar Bags",
        image: mylarBags,
        description: "Secure, resealable mylar bags with certified child-resistant closures for safety and regulatory compliance.",
        href: "/shapes-styles/child-resistant-packaging/child-resistant-mylar-bags"
    },
    {
        name: "Child Resistant Blunt Packaging",
        image: bluntPackaging,
        description: "Custom printed blunt boxes featuring press-and-release locking mechanisms for maximum safety and branding.",
        href: "/shapes-styles/child-resistant-packaging/child-resistant-blunt-packaging"
    },
    {
        name: "Child Resistant Cigarette Boxes",
        image: cigaretteBoxes,
        description: "Durable cigarette style boxes with added child-safety locking features and high-quality custom printing.",
        href: "/shapes-styles/child-resistant-packaging/child-resistant-cigarette-boxes"
    },
    {
        name: "Child Resistant Joint Packaging",
        image: jointPackaging,
        description: "Rigid tubes and cases designed to keep joints fresh and secure from children with innovative lock designs.",
        href: "/shapes-styles/child-resistant-packaging/child-resistant-joint-packaging"
    },
    {
        name: "Child Resistant Pre Roll Box",
        image: preRollBox,
        description: "Premium pre-roll packaging with slide-locking mechanisms for maximum safety and sophisticated retail display.",
        href: "/shapes-styles/child-resistant-packaging/child-resistant-pre-roll-box"
    },
];

const productOptions = products.map((product) => product.name);

const ChildResistantPackaging = () => {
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
                                <BreadcrumbPage>Child Resistant Packaging</BreadcrumbPage>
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
                                Child Resistant Packaging
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4 px-4 lg:px-0">
                                Secure, compliant, and customizable child-resistant packaging solutions designed to certified safety standards while showcasing your brand identity. Perfect for cannabis, pharmaceuticals, and other sensitive products.
                            </p>
                            <div className="pt-4 flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={heroImage}
                                        alt="Child Resistant Packaging Hero"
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

            {/* Products Grid */}
            <section className="py-16 bg-accent/20">
                <div className="container mx-auto px-4">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Child Resistant Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our range of certified child-resistant packaging options.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {products.map((product, index) => (
                            <Link key={index} to={product.href} className="block">
                                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
                                    <CardContent className="p-0">
                                        <div className="h-48 lg:h-72 w-full bg-gray-50 rounded-t-lg overflow-hidden">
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
                                            <p className="text-xs text-muted-foreground line-clamp-2 min-h-[3rem] block">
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
                  <title>Child Resistant Packaging | CustomPackMakers</title>
                  <meta name="description" content="Identify the closure type and any requirements in the intended sales market." />
                </Helmet>
                <h2>Choosing Child Resistant Packaging</h2>
                <p>Identify the closure type and any requirements in the intended sales market. Test the finished pack, including the insert and printed instructions, with the appropriate qualified testing service.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default ChildResistantPackaging;

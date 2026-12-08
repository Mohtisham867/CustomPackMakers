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

import heroImage from "@/assets/industry/pre-roll-boxes/hero (pre).webp";

// Specific images maps
import hempPreRollBoxes from "@/assets/industry/pre-roll-boxes/hemp-pre-roll-boxes.webp";
import preRollDisplayBoxes from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes.webp";
import preRollLabels from "@/assets/industry/pre-roll-boxes/pre-roll-packaging-labels.webp";
import luxuryPreRollPackaging from "@/assets/industry/pre-roll-boxes/luxury-pre-roll-packaging.webp";
import preRollConePackaging from "@/assets/industry/pre-roll-boxes/custom-pre-roll-cone-packaging.webp";
import preRollJointBoxes from "@/assets/industry/pre-roll-boxes/pre-roll-joint-boxes.webp";
import childResistantPreRollBox from "@/assets/industry/pre-roll-boxes/child-resistant-pre-roll-box.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Hemp Pre Roll Boxes", slug: "/industries/pre-roll-boxes/hemp-pre-roll-boxes", image: hempPreRollBoxes, description: "Eco-friendly packaging for hemp pre-rolls featuring sustainable materials and organic-style custom graphics" },
    { name: "Custom Pre Roll Display Boxes", slug: "/industries/pre-roll-boxes/custom-pre-roll-display-boxes", image: preRollDisplayBoxes, description: "Retail display boxes optimized for counters featuring eye-catching tiers and sturdy marketing headers" },
    { name: "Pre Roll Packaging Labels", slug: "/industries/pre-roll-boxes/pre-roll-packaging-labels", image: preRollLabels, description: "Custom labels for branding and compliance featuring durable adhesives and high-resolution legal text" },
    { name: "Luxury Pre Roll Packaging", slug: "/industries/pre-roll-boxes/luxury-pre-roll-packaging", image: luxuryPreRollPackaging, description: "Premium rigid boxes for a high-end experience featuring magnetic closures and custom-fitted foam inserts" },
    { name: "Custom Pre Roll Cone Packaging", slug: "/industries/pre-roll-boxes/custom-pre-roll-cone-packaging", image: preRollConePackaging, description: "Protective cardboard or plastic tubes for pre-roll cones featuring airtight seals and opaque brand colors" },
    { name: "Pre Roll Joint Boxes", slug: "/industries/pre-roll-boxes/pre-roll-joint-boxes", image: preRollJointBoxes, description: "Classic cigarette-style boxes for joints featuring unique flip-top lids and premium tactile print effects" },
    { name: "Child Resistant Pre Roll Box", slug: "/industries/pre-roll-boxes/child-resistant-pre-roll-box", image: childResistantPreRollBox, description: "Safety-first packaging for compliance featuring certified child-resistant locks and durable outer shells" },
];

const productOptions = [
    "Hemp Pre Roll Boxes",
    "Custom Pre Roll Display Boxes",
    "Pre Roll Packaging Labels",
    "Luxury Pre Roll Packaging",
    "Custom Pre Roll Cone Packaging",
    "Pre Roll Joint Boxes",
    "Child Resistant Pre Roll Box",
];

const PreRollBoxes = () => {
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
                                <BreadcrumbPage>Pre Roll Boxes</BreadcrumbPage>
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
                                Pre Roll Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Compliant, secure, and child-resistant packaging for cannabis pre-rolls.
                                Showcase your brand while ensuring product freshness and safety with our diverse range of custom pre-roll solutions.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Custom Pre Roll Packaging"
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
                            Pre-Roll Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            From single tubes to multi-packs, we have the perfect packaging for your pre-rolls.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link key={index} to={product.slug}>
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                                >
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
                  <title>Pre Roll Boxes | CustomPackMakers</title>
                  <meta name="description" content="Measure the tubes and state how many should fit in one pack." />
                </Helmet>
                <h2>Choosing Pre Roll Boxes</h2>
                <p>Measure the tubes and state how many should fit in one pack. Check that an insert supports the tubes without pressing on their caps and that the label area accommodates batch details.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default PreRollBoxes;

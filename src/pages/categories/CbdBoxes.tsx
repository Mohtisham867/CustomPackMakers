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

import heroImage from "@/assets/industry/cbd-packaging/hero.webp";
import cbdCapsuleBoxes from "@/assets/industry/cbd-packaging/custom-cbd-capsule-boxes.webp";
import cbdCreamBoxes from "@/assets/industry/cbd-packaging/custom-cbd-cream-boxes.webp";
import cbdLotionBoxes from "@/assets/industry/cbd-packaging/custom-cbd-lotion-boxes.webp";
import cbdOilBoxes from "@/assets/industry/cbd-packaging/cbd-oil-boxes.webp";
import essentialOilBoxes from "@/assets/industry/cbd-packaging/essential-oil-boxes.webp";
import cbdIsolateBoxes from "@/assets/industry/cbd-packaging/custom-cbd-isolate-boxes.webp";
import cbdPodBoxes from "@/assets/industry/cbd-packaging/custom-cbd-pod-boxes.webp";
import cbdLollipopBoxes from "@/assets/industry/cbd-packaging/cbd-lollipop-boxes.webp";
import cbdGummiesBoxes from "@/assets/industry/cbd-packaging/cbd-gummies-boxes.webp";
import delta8ThcBoxes from "@/assets/industry/cbd-packaging/delta-8-thc-boxes.webp";
import cbdDisplayBoxes from "@/assets/industry/cbd-packaging/cbd-display-boxes.webp";
import tinctureBoxes from "@/assets/industry/cbd-packaging/tincture-boxes.webp";
import bluntBoxes from "@/assets/industry/cbd-packaging/blunt-boxes.webp";
import cbdTinctureBoxes from "@/assets/industry/cbd-packaging/cbd-tincture-boxes.webp";
import dropperBottleBoxes from "@/assets/industry/cbd-packaging/dropper-bottle-boxes.webp";
import cbdChocolateBoxes from "@/assets/industry/cbd-packaging/cbd-chocolate-boxes.webp";
import cbdMailerBoxes from "@/assets/industry/cbd-packaging/cbd-mailer-boxes.webp";
import cbdHempOilBoxes from "@/assets/industry/cbd-packaging/cbd-hemp-oil-boxes.webp";
import cbdSoapBoxes from "@/assets/industry/cbd-packaging/cbd-soap-boxes.webp";
import delta9Packaging from "@/assets/industry/cbd-packaging/delta-9-packaging.webp";
import cbdVapeBoxes from "@/assets/industry/cbd-packaging/cbd-vape-boxes.webp";
import cbdPreRollBoxes from "@/assets/industry/cbd-packaging/cbd-pre-roll-boxes.webp";
import concentratePackaging from "@/assets/industry/cbd-packaging/concentrate-packaging.webp";
import cbdSubscriptionBoxes from "@/assets/industry/cbd-packaging/cbd-subscription-boxes.webp";
import cbdBathBombBoxes from "@/assets/industry/cbd-packaging/cbd-bath-bomb-boxes.webp";
import cbdFlowerCarton from "@/assets/industry/cbd-packaging/cbd-flower-carton.webp";
import { SEOContent } from "@/components/SEOContent";

const productOptions = [
    "Custom CBD Capsule Boxes",
    "Custom CBD Cream Boxes",
    "Custom CBD Lotion Boxes",
    "CBD Oil Boxes",
    "Essential Oil Boxes",
    "Custom CBD Isolate Boxes",
    "Custom CBD Pod Boxes",
    "CBD Lollipop Boxes",
    "CBD Gummies Boxes",
    "Delta 8 THC Boxes",
    "CBD Display Boxes",
    "Tincture Boxes",
    "Blunt Boxes",
    "CBD Tincture Boxes",
    "Dropper Bottle Boxes",
    "CBD Chocolate Boxes",
    "CBD Mailer Boxes",
    "CBD Hemp Oil Boxes",
    "CBD Soap Boxes",
    "Delta 9 Packaging",
    "CBD Vape Boxes",
    "CBD Pre-Roll Boxes",
    "Concentrate Packaging",
    "CBD Subscription Boxes",
    "CBD Bath Bomb Boxes",
];

const relatedProducts = [
    { name: "Custom CBD Capsule Boxes", image: cbdCapsuleBoxes, description: "Secure packaging for CBD capsules and supplements featuring high-quality board and protective finishes", slug: "custom-cbd-capsule-boxes" },
    { name: "Custom CBD Cream Boxes", image: cbdCreamBoxes, description: "Premium boxes for CBD creams and topicals designed for luxury retail display and product protection", slug: "custom-cbd-cream-boxes" },
    { name: "Custom CBD Lotion Boxes", image: cbdLotionBoxes, description: "Elegant packaging for CBD lotions and heavy bottles utilizing reinforced board for maximum safety", slug: "custom-cbd-lotion-boxes" },
    { name: "CBD Oil Boxes", image: cbdOilBoxes, description: "Protective boxes for CBD oil droppers and tinctures featuring secure inserts and vibrant branding", slug: "cbd-oil-boxes" },
    { name: "Essential Oil Boxes", image: essentialOilBoxes, description: "Custom packaging designed for essential oil bottles with specialized focus on aroma preservation", slug: "essential-oil-boxes" },
    { name: "Custom CBD Isolate Boxes", image: cbdIsolateBoxes, description: "Specialized packaging for CBD isolate containers providing airtight seals and professional aesthetics", slug: "custom-cbd-isolate-boxes" },
    { name: "Custom CBD Pod Boxes", image: cbdPodBoxes, description: "Sleek boxes for CBD vape pods and cartridges featuring child-resistant features and modern designs", slug: "custom-cbd-pod-boxes" },
    { name: "CBD Lollipop Boxes", image: cbdLollipopBoxes, description: "Fun and safe packaging for CBD-infused lollipops with colorful graphics and secure barrier materials", slug: "cbd-lollipop-boxes" },
    { name: "CBD Gummies Boxes", image: cbdGummiesBoxes, description: "Attractive packaging for CBD gummies and edibles designed to maintain freshness and shelf appeal", slug: "cbd-gummies-boxes" },
    { name: "Delta 8 THC Boxes", image: delta8ThcBoxes, description: "Compliant packaging for Delta 8 THC products featuring all required regulatory warnings and logos", slug: "delta-8-thc-boxes" },
    { name: "CBD Display Boxes", image: cbdDisplayBoxes, description: "Eye-catching display boxes for retail CBD products designed to drive impulse sales on shop counters", slug: "cbd-display-boxes" },
    { name: "Tincture Boxes", image: tinctureBoxes, description: "Protective packaging for tincture bottles with custom-shaped inserts to prevent breakage in transit", slug: "tincture-boxes" },
    { name: "Blunt Boxes", image: bluntBoxes, description: "Custom boxes for pre-rolled blunts offering moisture protection and high-end printing options", slug: "blunt-boxes" },
    { name: "Custom CBD Bottle Boxes", image: dropperBottleBoxes, description: "Specialized boxes for CBD tincture droppers featuring elegant finishes and informative labeling", slug: "custom-cbd-bottle-boxes" },
    { name: "Custom CBD Flower Boxes", image: cbdFlowerCarton, description: "Premium flower boxes for dried CBD hemp flower with terpene-preserving barrier coatings", slug: "custom-cbd-flower-boxes" },
    { name: "CBD Chocolate Boxes", image: cbdChocolateBoxes, description: "Premium boxes for CBD-infused chocolates with luxury foil stamping and protective interior layers", slug: "cbd-chocolate-boxes" },
    { name: "CBD Mailer Boxes", image: cbdMailerBoxes, description: "Durable shipping boxes for CBD products designed for secure delivery and branded unboxing impact", slug: "cbd-mailer-boxes" },
    { name: "CBD Hemp Oil Boxes", image: cbdHempOilBoxes, description: "Custom packaging for hemp oil products featuring eco-friendly materials and professional designs", slug: "cbd-hemp-oil-boxes" },
    { name: "CBD Cartridge Boxes", image: cbdPodBoxes, description: "Secure packaging for vape cartridges featuring custom-fit inserts and child-resistant options", slug: "cbd-cartridge-boxes" },
    { name: "CBD Vape Boxes", image: cbdVapeBoxes, description: "Sleek boxes for CBD vape products featuring modern aesthetics and secure fit for devices and pods", slug: "cbd-vape-boxes" },
    { name: "CBD Pre-Roll Boxes", image: cbdPreRollBoxes, description: "Protective packaging for CBD pre-rolls with child-resistant features and high-impact custom graphics", slug: "cbd-pre-roll-boxes" },
    { name: "Concentrate Packaging", image: concentratePackaging, description: "Specialized boxes for CBD concentrates providing superior barrier protection and professional branding", slug: "concentrate-packaging" },
    { name: "Custom CBD Boxes", image: cbdOilBoxes, description: "Bespoke packaging solutions for any CBD product in your wellness line with premium finishes", slug: "custom-cbd-boxes" },
    { name: "Hemp Packaging", image: essentialOilBoxes, description: "Eco-friendly, sustainable packaging made from hemp-infused materials for organic wellness brands", slug: "hemp-packaging" },
    { name: "CBD Bath Bomb Boxes", image: cbdBathBombBoxes, description: "Beautiful packaging for CBD bath bombs featuring vibrant colors and moisture-resistant protective coatings", slug: "cbd-bath-bomb-boxes" },
];

const CbdBoxes = () => {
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
                                <BreadcrumbPage>Custom CBD Boxes</BreadcrumbPage>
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
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground text-left">
                                Custom <span className="text-primary">CBD</span> Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4 text-left">
                                Elevate your CBD brand with premium, compliant custom packaging. Our child-resistant and
                                eco-friendly boxes ensure safety and freshness for oils, creams, and edibles, while
                                showcasing your unique brand identity with professional printing and high-quality finishes.
                            </p>
                            <div className="pt-4 lg:pt-0 text-left">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Custom CBD Boxes"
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
                    <div className="mb-12 text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Prove The Quality Experience Of CBD Products
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Discover our range of compliant CBD packaging solutions designed for safety, freshness, and brand impact.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link key={index} to={`/industries/cbd-packaging/${product.slug}`} className="block group">
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 h-full"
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
                                            <h3 className="font-semibold text-foreground text-sm mb-2 text-left">
                                                {product.name}
                                            </h3>
                                            <p className="text-xs text-muted-foreground line-clamp-2 text-left">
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
                  <title>Custom CBD Boxes | CustomPackMakers</title>
                  <meta name="description" content="Measure the jar, bottle or pouch that sits inside the carton." />
                </Helmet>
                <h2>Choosing Custom CBD Boxes</h2>
                <p>Measure the jar, bottle or pouch that sits inside the carton. Reserve a flat panel for the product variant and batch details, and confirm any closure requirements for the intended market.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default CbdBoxes;

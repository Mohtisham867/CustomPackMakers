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

import vapeBoxesHero from "@/assets/industry/vape-boxes/vape-boxes-hero.webp";
import customECigaretteBoxes from "@/assets/industry/vape-boxes/custom-e-cigarette-boxes.webp";
import customVapeCartridgeBoxes from "@/assets/industry/vape-boxes/custom-vape-cartridge-boxes.webp";
import vapePenBoxes from "@/assets/industry/vape-boxes/vape-pen-boxes.webp";
import cannabisVapePackaging from "@/assets/industry/vape-boxes/Cannabis Vape Packaging.webp";
import oneMlVapeCartridgeBoxes from "@/assets/industry/vape-boxes/1ml Vape Cartridge Boxes.webp";
import vapeDisplayBoxes from "@/assets/industry/vape-boxes/Vape Display.webp";
import disposableVapeBoxes from "@/assets/industry/vape-boxes/disposable-vape-boxes.webp";
import emptyVapeCartridgeBoxes from "@/assets/industry/vape-boxes/empty-vape-cartridge-boxes.webp";
import dankVapePackaging from "@/assets/industry/vape-boxes/dank-vape-packaging.webp";
import cbdVapeBoxes from "@/assets/industry/vape-boxes/cbd-vape-boxes.webp";
import vapeJuiceBoxes from "@/assets/industry/vape-boxes/vape-juice-boxes.webp";
import juulPackaging from "@/assets/industry/vape-boxes/juul-packaging.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom E-Cigarette Boxes", image: customECigaretteBoxes, description: "Premium packaging for e-cigarettes featuring secure device fitment and luxury high-gloss print finishes", link: "/industries/vape-boxes/custom-e-cigarette-boxes" },
    { name: "Custom Vape Cartridge Boxes", image: customVapeCartridgeBoxes, description: "Secure boxes for vape cartridges featuring child-resistant locks and precision-cut protective inserts", link: "/industries/vape-boxes/custom-vape-cartridge-boxes" },
    { name: "Vape Pen Boxes", image: vapePenBoxes, description: "Stylish packaging for vape pens featuring sleek elongated design and elegant soft-touch matte finishes", link: "/industries/vape-boxes/vape-pen-boxes" },
    { name: "Cannabis Vape Packaging", image: cannabisVapePackaging, description: "Compliant cannabis vape solutions featuring mandatory legal icons and high-impact retail branding", link: "/industries/vape-boxes/cannabis-vape-packaging" },
    { name: "1ml Vape Cartridge Boxes", image: oneMlVapeCartridgeBoxes, description: "Precision packaging for 1ml cartridges featuring compact design and durable high-quality cardstock", link: "/industries/vape-boxes/1ml-vape-cartridge-boxes" },
    { name: "Vape Display Boxes", image: vapeDisplayBoxes, description: "Eye-catching retail display packaging featuring tiered shelves and high-visibility marketing headers", link: "/industries/vape-boxes/vape-display-boxes" },
    { name: "Disposable Vape Boxes", image: disposableVapeBoxes, description: "Convenient disposable vape packaging featuring easy-open tabs and vibrant product-specific graphics", link: "/industries/vape-boxes/disposable-vape-boxes" },
    { name: "Empty Vape Cartridge Boxes", image: emptyVapeCartridgeBoxes, description: "Protective boxes for empty cartridges featuring clear viewing windows and sturdy outer cardboard walls", link: "/industries/vape-boxes/empty-vape-cartridge-boxes" },
    { name: "Dank Vape Packaging", image: dankVapePackaging, description: "Custom branded vape packaging featuring edgy graphics and premium metallic foil stamping effects", link: "/industries/vape-boxes/dank-vape-packaging" },
    { name: "CBD Vape Boxes", image: cbdVapeBoxes, description: "Specialized CBD vape product packaging featuring calming color palettes and organic-style textures", link: "/industries/vape-boxes/cbd-vape-boxes" },
    { name: "Vape Juice Boxes", image: vapeJuiceBoxes, description: "Secure packaging for vape liquids featuring leak-proof design and vibrant flavor-specific branding", link: "/industries/vape-boxes/vape-juice-boxes" },
    { name: "Juul Packaging", image: juulPackaging, description: "Compatible Juul device packaging featuring precise internal sizing and professional retail graphics", link: "/industries/vape-boxes/juul-packaging" },
];

const productOptions = [
    "Custom E-Cigarette Boxes",
    "Custom Vape Cartridge Boxes",
    "Vape Pen Boxes",
    "Cannabis Vape Packaging",
    "1ml Vape Cartridge Boxes",
    "Vape Display Boxes",
    "Disposable Vape Boxes",
    "Empty Vape Cartridge Boxes",
    "Dank Vape Packaging",
    "CBD Vape Boxes",
    "Vape Juice Boxes",
    "Juul Packaging",
];

const VapeBoxes = () => {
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
                                <BreadcrumbPage>Vape Boxes</BreadcrumbPage>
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
                                Vape Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Discover our comprehensive range of secure, child-resistant, and high-quality packaging solutions for all vape products and accessories.
                                From e-cigarettes to vape cartridges, our packaging ensures product safety while maintaining a premium brand image.
                                Compliant with industry regulations and designed for maximum protection and appeal.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={vapeBoxesHero}
                                        alt="Vape Boxes Background"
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
                            Vape Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our full range of vape product packaging solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index} className="block h-full group">
                                <Card
                                    className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full flex flex-col"
                                >
                                    <CardContent className="p-0 flex flex-col h-full">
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
                  <title>Vape Boxes | CustomPackMakers</title>
                  <meta name="description" content="Measure the device, any inner tray and the included accessories." />
                </Helmet>
                <h2>Choosing Vape Boxes</h2>
                <p>Measure the device, any inner tray and the included accessories. Reserve a readable panel for product information and check applicable packaging and labeling rules before printing.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default VapeBoxes;

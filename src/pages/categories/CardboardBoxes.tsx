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
import hempCardboardBoxes from "@/assets/material/cardboard-boxes/hemp-cardboard-boxes.webp";
import cardboardCigaretteBoxes from "@/assets/material/cardboard-boxes/cardboard-cigarette-boxes.webp";
import cardboardGiftBoxes from "@/assets/material/cardboard-boxes/cardboard-gift-boxes.webp";
import blackCardboardBoxes from "@/assets/material/cardboard-boxes/black-cardboard-boxes.webp";
import whiteCardboardBoxes from "@/assets/material/cardboard-boxes/white-cardboard-boxes.webp";
import cardboardDividerBoxes from "@/assets/material/cardboard-boxes/cardboard-divider-boxes.webp";
import cardboardJewelryBoxes from "@/assets/material/cardboard-boxes/cardboard-jewelry-boxes.webp";
import cardboardBoxWithHandle from "@/assets/material/cardboard-boxes/cardboard-box-with-handle.webp";
import ammoCardboardBoxes from "@/assets/material/cardboard-boxes/ammo-cardboard-boxes.webp";
import cardboardInserts from "@/assets/material/cardboard-boxes/cardboard-inserts.webp";
import paperboardBoxes from "@/assets/material/cardboard-boxes/paperboard-boxes.webp";
import cardboardShoeBoxes from "@/assets/material/cardboard-boxes/cardboard-shoe-boxes.webp";
import cardboardBoxWithInserts from "@/assets/material/cardboard-boxes/cardboard-box-with-inserts.webp";
import cardboardCigarBoxes from "@/assets/material/cardboard-boxes/Cardboard Cigar Boxes.webp";
import cosmeticCardboardBoxes from "@/assets/material/cardboard-boxes/cosmetic-cardboard-boxes.webp";
import cardboardSoapBoxes from "@/assets/material/cardboard-boxes/cardboard-soap-boxes.webp";
import cardboardBoxesHero from "@/assets/material/cardboard-boxes/cardboard-boxes-hero.webp";
import { SEOContent } from "@/components/SEOContent";

// Product list for dropdown
const cardboardBoxProducts = [
    "Hemp Cardboard Boxes",
    "Cardboard Cigarette Boxes",
    "Cardboard Gift Boxes",
    "Black Cardboard Boxes",
    "White Cardboard Boxes",
    "Cardboard Divider Boxes",
    "Cardboard Jewelry Boxes",
    "Cardboard Box With Handle",
    "Ammo Cardboard Boxes",
    "Cardboard Inserts",
    "Paperboard Boxes",
    "Cardboard Shoe Boxes",
    "Cardboard Box With Inserts",
    "Cardboard Cigar Boxes",
    "Cosmetic Cardboard Boxes",
    "Cardboard Soap Boxes",
];

const relatedProducts = [
    { name: "Hemp Cardboard Boxes", image: hempCardboardBoxes, description: "Eco-friendly hemp cardboard packaging solutions crafted from sustainable and biodegradable materials", link: "/box-by-material/cardboard-boxes/hemp-cardboard-boxes" },
    { name: "Cardboard Cigarette Boxes", image: cardboardCigaretteBoxes, description: "Custom cigarette cardboard boxes featuring durable construction and high-quality vibrant printing", link: "/box-by-material/cardboard-boxes/cardboard-cigarette-boxes" },
    { name: "Cardboard Gift Boxes", image: cardboardGiftBoxes, description: "Decorative gift cardboard boxes perfect for special occasions with elegant finishes and secure closures", link: "/box-by-material/cardboard-boxes/cardboard-gift-boxes" },
    { name: "Black Cardboard Boxes", image: blackCardboardBoxes, description: "Sleek black cardboard packaging with a luxury matte finish designed for premium product presentation", link: "/box-by-material/cardboard-boxes/black-cardboard-boxes" },
    { name: "White Cardboard Boxes", image: whiteCardboardBoxes, description: "Clean white cardboard boxes offering a professional aesthetic for medical and cosmetic retail items", link: "/box-by-material/cardboard-boxes/white-cardboard-boxes" },
    { name: "Cardboard Divider Boxes", image: cardboardDividerBoxes, description: "Boxes with custom cardboard dividers to organize and protect delicate multiple product kits safely", link: "/box-by-material/cardboard-boxes/cardboard-divider-boxes" },
    { name: "Cardboard Jewelry Boxes", image: cardboardJewelryBoxes, description: "Elegant jewelry cardboard boxes featuring soft inserts and premium branding for luxury accessories", link: "/box-by-material/cardboard-boxes/cardboard-jewelry-boxes" },
    { name: "Cardboard Box With Handle", image: cardboardBoxWithHandle, description: "Convenient handled cardboard boxes designed for easy transport and attractive retail gift display", link: "/box-by-material/cardboard-boxes/cardboard-box-with-handle" },
    { name: "Ammo Cardboard Boxes", image: ammoCardboardBoxes, description: "Secure ammunition packaging engineered for heavy-duty protection and organized storage requirements", link: "/box-by-material/cardboard-boxes/ammo-cardboard-boxes" },
    { name: "Cardboard Inserts", image: cardboardInserts, description: "Custom cardboard insert solutions designed to hold products securely and prevent movement in transit", link: "/box-by-material/cardboard-boxes/cardboard-inserts" },
    { name: "Paperboard Boxes", image: paperboardBoxes, description: "Versatile paperboard packaging offering lightweight durability and exceptional surface for branding", link: "/box-by-material/cardboard-boxes/paperboard-boxes" },
    { name: "Cardboard Shoe Boxes", image: cardboardShoeBoxes, description: "Durable shoe cardboard boxes with reinforced corners and elegant designs for footwear retail brands", link: "/box-by-material/cardboard-boxes/cardboard-shoe-boxes" },
    { name: "Cardboard Box With Inserts", image: cardboardBoxWithInserts, description: "Boxes with protective custom inserts tailored to fit your specific product dimensions perfectly", link: "/box-by-material/cardboard-boxes/cardboard-box-with-inserts" },
    { name: "Cardboard Cigar Boxes", image: cardboardCigarBoxes, description: "Premium cigar cardboard boxes utilizing high-quality board and sophisticated logo printing techniques", link: "/box-by-material/cardboard-boxes/cardboard-cigar-boxes" },
    { name: "Cosmetic Cardboard Boxes", image: cosmeticCardboardBoxes, description: "Beauty product cardboard packaging designed with glam finishes to stand out on crowded retail shelves", link: "/box-by-material/cardboard-boxes/cosmetic-cardboard-boxes" },
    { name: "Cardboard Soap Boxes", image: cardboardSoapBoxes, description: "Custom soap cardboard boxes featuring breathable materials and rustic aesthetic for natural brands", link: "/box-by-material/cardboard-boxes/cardboard-soap-boxes" },
];

const CardboardBoxes = () => {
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
                                    <Link to="/materials">Box by Materials</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Cardboard Boxes</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>

            {/* Top Split Section */}
            <main className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 mb-12 items-start">
                        {/* Left Side */}
                        <div className="space-y-6 text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                                Cardboard Boxes
                            </h1>
                            <p className="text-muted-foreground leading-relaxed text-[16px] px-4 lg:px-0">
                                Discover highly customizable and economical cardboard packaging solutions made from durable paperboard.
                                Suitable for almost any product, our cardboard boxes offer exceptional versatility in size, shape, and printing options.
                            </p>
                            <div className="flex justify-center lg:justify-start">
                                <div className="w-full max-w-[480px] h-[300px] bg-gray-200 rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                                    <img
                                        src={cardboardBoxesHero}
                                        alt="Cardboard Boxes Hero"
                                        className="w-full h-full object-cover" loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Instant Quote Form */}
                        <div className="flex justify-end">
                            <InstantQuoteFormCompact customProducts={cardboardBoxProducts} />
                        </div>
                    </div>

                    {/* Related Products Section */}
                    <section className="mt-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Explore Versatile Cardboard Box Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                            Explore our comprehensive range of custom cardboard boxes designed to
                            provide economical packaging, exceptional customization, and reliable protection for your products.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((product, index) => (
                                <Link to={product.link} key={index} className="block group">
                                    <Card
                                        className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer h-full"
                                    >
                                        <CardContent className="p-0">
                                            <div className="h-48 lg:h-72 w-full bg-gray-50 rounded-t-lg overflow-hidden">
                                                {product.image ? (
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                                        <span className="text-gray-400 text-xs">Image Placeholder</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-4 border-t border-border">
                                                <h3 className="font-semibold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">
                                                    {product.name}
                                                </h3>
                                                <p className="text-xs text-muted-foreground">
                                                    {product.description}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Main Quote Form at Bottom */}
            {/* Brand Rating */}
            <BrandRating />
            <QuoteForm />
            <SEOContent>
                <Helmet>
                  <title>Cardboard Boxes | CustomPackMakers</title>
                  <meta name="description" content="Choose the board around the product weight and how it will be handled." />
                </Helmet>
                <h2>Choosing Cardboard Boxes</h2>
                <p>Choose the board around the product weight and how it will be handled. A small retail carton can use thin folding stock, while a heavier shipping order may need corrugated board and added support.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default CardboardBoxes;

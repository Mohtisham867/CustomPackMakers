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

import heroImage from "@/assets/industry/stationery-boxes/stationery-boxes-hero.webp";

// Product images
import businessCards from "@/assets/industry/stationery-boxes/custom-business-cards.webp";
import documentFolder from "@/assets/industry/stationery-boxes/document-folder.webp";
import penGiftBoxes from "@/assets/industry/stationery-boxes/pen-gift-box.webp";
import mailingEnvelopes from "@/assets/industry/stationery-boxes/mailing-envelopes.webp";
import invitationBoxes from "@/assets/industry/stationery-boxes/invitation-boxes.webp";
import markerBoxes from "@/assets/industry/stationery-boxes/marker-boxes.webp";
import stapleBoxes from "@/assets/industry/stationery-boxes/staple-boxes.webp";
import cardboardPencilBoxes from "@/assets/industry/stationery-boxes/cardboard-pencil-boxes.webp";
import packagingInserts from "@/assets/industry/stationery-boxes/packaging-inserts.webp";
import pencilBoxes from "@/assets/industry/stationery-boxes/pencil-boxes.webp";
import customBookmarks from "@/assets/industry/stationery-boxes/custom-bookmarks.webp";
import bookBoxes from "@/assets/industry/stationery-boxes/Book Box.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Business Cards", image: businessCards, description: "Professional cards for networking and branding featuring premium paper stocks and elegant custom finishes", link: "/industries/stationery-boxes/custom-business-cards" },
    { name: "Document Folder", image: documentFolder, description: "Organized storage for important documents featuring reinforced pockets and professional branded exteriors", link: "/industries/stationery-boxes/document-folders" },
    { name: "Pen Gift Boxes", image: penGiftBoxes, description: "Elegant packaging for premium pens featuring soft velvet linings and precise internal product fitment", link: "/industries/stationery-boxes/pen-gift-boxes" },
    { name: "Mailing Envelopes", image: mailingEnvelopes, description: "Secure envelopes for professional correspondence featuring peel-and-seal strips and durable paper material", link: "/industries/stationery-boxes/mailing-envelopes" },
    { name: "Invitation Boxes", image: invitationBoxes, description: "Premium boxes for special event invitations featuring luxury textures and sophisticated die-cut elements", link: "/industries/stationery-boxes/invitation-boxes" },
    { name: "Marker Boxes", image: markerBoxes, description: "Protective packaging for marker sets featuring organized internal trays and high-visibility retail graphics", link: "/industries/stationery-boxes/marker-boxes" },
    { name: "Staple Boxes", image: stapleBoxes, description: "Compact boxes for office staples featuring sturdy cardboard construction and clear product identification", link: "/industries/stationery-boxes/staple-boxes" },
    { name: "Cardboard Pencil Boxes", image: cardboardPencilBoxes, description: "Eco-friendly pencil storage solutions featuring sustainable materials and colorful custom-printed designs", link: "/industries/stationery-boxes/cardboard-pencil-boxes" },
    { name: "Packaging Inserts", image: packagingInserts, description: "Custom inserts for organized packaging featuring tailored compartments to keep stationery items in place", link: "/industries/stationery-boxes/packaging-inserts" },
    { name: "Pencil Boxes", image: pencilBoxes, description: "Durable boxes for pencil storage designed for school or office use with high-quality child-safe materials", link: "/industries/stationery-boxes/pencil-boxes" },
    { name: "Custom Bookmarks", image: customBookmarks, description: "Branded bookmarks for promotional use featuring double-sided printing and premium protective coatings", link: "/industries/stationery-boxes/custom-bookmarks" },
    { name: "Book Boxes", image: bookBoxes, description: "Protective packaging for books and publications featuring exact-fit dimensions and heavy-duty shipping board", link: "/industries/stationery-boxes/book-boxes" },
];

const productOptions = [
    "Custom Business Cards",
    "Document Folder",
    "Pen Gift Boxes",
    "Mailing Envelopes",
    "Invitation Boxes",
    "Marker Boxes",
    "Staple Boxes",
    "Cardboard Pencil Boxes",
    "Packaging Inserts",
    "Pencil Boxes",
    "Custom Bookmarks",
    "Book Boxes",
];

const StationeryBoxes = () => {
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
                                <BreadcrumbPage>Stationery Boxes</BreadcrumbPage>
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
                                Stationery Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Professional, durable, and organized packaging for office supplies and documents.
                                Keep your workspace tidy and your brand professional with our custom stationery packaging solutions.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="Stationery Boxes Packaging"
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
                            Stationery Packaging Options
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our comprehensive range of stationery packaging solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index}>
                                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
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
                  <title>Stationery Boxes | CustomPackMakers</title>
                  <meta name="description" content="Plan around the paper size, number of pieces and any binding or spine." />
                </Helmet>
                <h2>Choosing Stationery Boxes</h2>
                <p>Plan around the paper size, number of pieces and any binding or spine. A fitted tray helps stop corners from bending while keeping cards, envelopes and other flat items easy to lift.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default StationeryBoxes;

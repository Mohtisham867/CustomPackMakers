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
import vinylRecordMailers from "@/assets/shape-style/mailer-boxes/vinyl-record-mailers.webp";
import bubbleMailers from "@/assets/shape-style/mailer-boxes/bubble-mailers.webp";
import bubbleMailers4x8 from "@/assets/shape-style/mailer-boxes/4x8-bubble-mailers.webp";
import kraftBubbleMailers from "@/assets/shape-style/mailer-boxes/kraft-bubble-mailers.webp";
import corrugatedMailerBoxes from "@/assets/shape-style/mailer-boxes/corrugated-mailer-boxes-updated.webp";
import earLockMailerBox from "@/assets/shape-style/mailer-boxes/ear-lock-mailer-box-updated.webp";
import polyBubbleMailers from "@/assets/shape-style/mailer-boxes/poly-bubble-mailers.webp";
import whiteMailerBoxes from "@/assets/shape-style/mailer-boxes/white-mailer-boxes.webp";
import kraftMailerBoxes from "@/assets/shape-style/mailer-boxes/kraft-mailer-boxes.webp";
import blackMailerBoxes from "@/assets/shape-style/mailer-boxes/black-mailer-boxes.webp";
import coloredMailerBoxes from "@/assets/shape-style/mailer-boxes/colored-mailer-boxes.webp";
import tuckTopMailerBoxes from "@/assets/shape-style/mailer-boxes/tuck-top-mailer-boxes.webp";
import mailerBoxesHero from "@/assets/shape-style/mailer-boxes/mailer-boxes-hero.webp";
import { SEOContent } from "@/components/SEOContent";

// IMAGES INTENTIONALLY OMITTED - AWAITING USER INSTRUCTION
// Hero image placeholder - to be added later
// Product images placeholders - to be added later

const relatedProducts = [
    { name: "Vinyl Record Mailers", image: vinylRecordMailers, link: "/shapes-styles/mailer-boxes/vinyl-record-mailers", description: "Protective mailers for vinyl records designed to prevent warping and damage during e-commerce shipping" },
    { name: "Bubble Mailers", image: bubbleMailers, link: "/shapes-styles/mailer-boxes/bubble-mailers", description: "Padded mailers for shipping fragile items with extra cushioning and lightweight cost-saving construction" },
    { name: "4x8 Bubble Mailers", image: bubbleMailers4x8, link: "/shapes-styles/mailer-boxes/4x8-bubble-mailers", description: "Compact bubble mailers for small goods featuring secure adhesive seals and durable tear-resistant exteriors" },
    { name: "Kraft Bubble Mailers", image: kraftBubbleMailers, link: "/shapes-styles/mailer-boxes/eco-friendly-bubble-mailers", description: "Eco-friendly kraft paper bubble mailers combining sustainable materials with reliable product protection" },
    { name: "Corrugated Mailer Boxes", image: corrugatedMailerBoxes, link: "/shapes-styles/mailer-boxes/corrugated-mailer-boxes", description: "Sturdy corrugated boxes for shipping a wide variety of goods with superior crush resistance and style" },
    { name: "Ear Lock Mailer Box", image: earLockMailerBox, link: "/shapes-styles/mailer-boxes/ear-lock-mailer-box", description: "Secure ear-lock closure mailer boxes requiring no tape for assembly and providing a clean retail finish" },
    { name: "Poly Bubble Mailers", image: polyBubbleMailers, link: "/shapes-styles/mailer-boxes/poly-bubble-mailers", description: "Water-resistant poly bubble mailers offering maximum moisture protection and durable shipping security" },
    { name: "White Mailer Boxes", image: whiteMailerBoxes, link: "/shapes-styles/mailer-boxes/white-mailer-boxes", description: "Clean, professional white mailer boxes perfect for medical, beauty, and premium tech brand distributions" },
    { name: "Kraft Mailer Boxes", image: kraftMailerBoxes, link: "/shapes-styles/mailer-boxes/kraft-mailer-boxes", description: "Sustainable kraft cardboard mailers providing a natural aesthetic for eco-conscious brands and products" },
    { name: "Black Mailer Boxes", image: blackMailerBoxes, link: "/shapes-styles/mailer-boxes/black-mailer-boxes", description: "Sleek black mailer boxes for premium branding and high-end e-commerce gift or product presentations" },
    { name: "Colored Mailer Boxes", image: coloredMailerBoxes, link: "/shapes-styles/mailer-boxes/colored-mailer-boxes", description: "Vibrant colored mailers designed to stand out in the mail and reinforce your unique brand color palette" },
    { name: "Tuck Top Mailer Boxes", image: tuckTopMailerBoxes, link: "/shapes-styles/mailer-boxes/tuck-top-mailer-boxes", description: "Classic tuck top style for easy assembly and secure fulfillment of retail products and subscription kits" },
];

const productOptions = [
    "Vinyl Record Mailers",
    "Bubble Mailers",
    "4x8 Bubble Mailers",
    "Kraft Bubble Mailers",
    "Corrugated Mailer Boxes",
    "Ear Lock Mailer Box",
    "Poly Bubble Mailers",
    "White Mailer Boxes",
    "Kraft Mailer Boxes",
    "Black Mailer Boxes",
    "Colored Mailer Boxes",
    "Tuck Top Mailer Boxes",
];

const MailerBoxes = () => {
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
                                <BreadcrumbPage>Mailer Boxes</BreadcrumbPage>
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
                                Mailer Boxes
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4 px-4 lg:px-0">
                                Strong, lightweight, and customizable corrugated packaging designed specifically for safe and cost-effective shipping and e-commerce fulfillment.
                            </p>
                            <div className="pt-4 flex justify-center lg:justify-start">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg">
                                    <img
                                        src={mailerBoxesHero}
                                        alt="Mailer Boxes Hero"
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
                            Mailing & Shipping Solutions
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Explore our durable and customizable mailer box options.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index} className="block">
                                <Card
                                    className="h-full overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
                                >
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="h-48 lg:h-72 w-full bg-gray-50 rounded-t-lg overflow-hidden shrink-0">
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
                  <title>Mailer Boxes | CustomPackMakers</title>
                  <meta name="description" content="Choose internal measurements around the item, inserts and packing material." />
                </Helmet>
                <h2>Choosing Mailer Boxes</h2>
                <p>Choose internal measurements around the item, inserts and packing material. Test how the tabs close on a filled sample, especially if orders will be packed quickly or reopened for returns.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default MailerBoxes;

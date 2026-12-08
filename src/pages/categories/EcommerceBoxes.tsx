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
import heroImage from "@/assets/industry/ecommerce-packaging/E-Commerce hero.webp";
import mailerBoxes from "@/assets/industry/ecommerce-packaging/Mailer box.webp";
import subscriptionBoxes from "@/assets/industry/ecommerce-packaging/Subscription boxes.webp";
import shippingBoxes from "@/assets/industry/ecommerce-packaging/shipping-boxes.webp";
import ecommerceProductBoxes from "@/assets/industry/ecommerce-packaging/product-boxes.webp";
import corrugatedBoxes from "@/assets/industry/ecommerce-packaging/Corrugated.webp";
import insertsDividers from "@/assets/industry/ecommerce-packaging/inserts-dividers.webp";
import { SEOContent } from "@/components/SEOContent";

const relatedProducts = [
    { name: "Custom Mailer Boxes", link: "/industries/e-commerce/custom-mailer-boxes", image: mailerBoxes, description: "Durable and stylish mailers for brand impact featuring self-locking tabs and premium print surfaces" },
    { name: "Subscription Boxes", link: "/industries/e-commerce/subscription-boxes", image: subscriptionBoxes, description: "Curated packaging experiences for subscribers designed for recurring transit and premium brand unboxing" },
    { name: "Shipping Boxes", link: "/industries/e-commerce/shipping-boxes", image: shippingBoxes, description: "Heavy-duty protection for transit utilizing reinforced corrugated board for maximum product security" },
    { name: "E-commerce Product Boxes", link: "/industries/e-commerce/e-commerce-product-boxes", image: ecommerceProductBoxes, description: "Versatile retail boxes for various products featuring high-definition graphics and secure closures" },
    { name: "Corrugated Boxes", link: "/industries/e-commerce/corrugated-boxes", image: corrugatedBoxes, description: "Strong and lightweight corrugated solutions engineered for superior crush resistance during shipping" },
    { name: "Custom Inserts & Dividers", link: "/industries/e-commerce/custom-inserts-dividers", image: insertsDividers, description: "Organize and protect items inside the box with custom-fitted compartments for professional delivery" },
];

const productOptions = [
    "Custom Mailer Boxes",
    "Subscription Boxes",
    "Shipping Boxes",
    "E-commerce Product Boxes",
    "Corrugated Boxes",
    "Custom Inserts & Dividers",
];

const EcommerceBoxes = () => {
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
                                <BreadcrumbPage>E-Commerce</BreadcrumbPage>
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
                                E-Commerce
                            </h1>
                            <p className="text-[16px] text-muted-foreground leading-relaxed line-clamp-4">
                                Elevate your online business with our secure and brandable E-Commerce packaging solutions.
                                Designed for durability during shipping, our custom boxes offering a premium unboxing experience
                                that delights customers and reinforces your brand identity.
                            </p>
                            <div className="pt-4 lg:pt-0">
                                <div className="relative w-full max-w-[480px] h-[300px] overflow-hidden rounded-lg shadow-lg bg-muted mx-auto lg:mx-0">
                                    <img
                                        src={heroImage}
                                        alt="E-Commerce Packaging"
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
                            Logistics & Retail Packaging
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-3xl">
                            Complete packaging solutions optimized for e-commerce, ensuring your products arrive safely and in style.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((product, index) => (
                            <Link to={product.link} key={index} className="block group h-full">
                                <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 h-full">
                                    <CardContent className="p-0">
                                        <div className="w-full aspect-square overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy"
                                            />
                                        </div>
                                        <div className="p-4 border-t border-border">
                                            <h3 className="font-semibold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">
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
                  <title>E-Commerce Packaging | CustomPackMakers</title>
                  <meta name="description" content="Measure the packed order including inserts, protective fill and any documentation." />
                </Helmet>
                <h2>Choosing E-Commerce</h2>
                <p>Measure the packed order including inserts, protective fill and any documentation. Check the final external dimensions against your carrier&#x27;s parcel limits before choosing a mailer or shipping carton.</p>
              </SEOContent>
            <Footer />
        </div>
    );
};

export default EcommerceBoxes;

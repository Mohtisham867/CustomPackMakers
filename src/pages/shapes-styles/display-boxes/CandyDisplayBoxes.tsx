import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { BrandRating } from "@/components/BrandRating";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TechnicalSpecsSection } from "@/components/TechnicalSpecsSection";
import { RelatedProductDisplayBoxes } from "@/components/RelatedProductDisplayBoxes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, Minus } from "lucide-react";

import heroImg from "@/assets/shape-style/display-boxes/candy-display-boxes.webp";
import galleryView1 from "@/assets/shape-style/display-boxes/candy-display-gallery-main.webp";
import galleryView2 from "@/assets/shape-style/display-boxes/candy-display-gallery-shelf.webp";
import galleryView3 from "@/assets/shape-style/display-boxes/candy-display-gallery-lollipop.webp";
import galleryView4 from "@/assets/shape-style/display-boxes/candy-display-gallery-detail.webp";
import galleryView5 from "@/assets/shape-style/display-boxes/candy-display-gallery-extra-1.webp";
import galleryView6 from "@/assets/shape-style/display-boxes/candy-display-gallery-extra-2.webp";
import galleryView7 from "@/assets/shape-style/display-boxes/candy-display-gallery-extra-3.webp";
import galleryView8 from "@/assets/shape-style/display-boxes/candy-display-gallery-extra-4.webp";
import galleryView9 from "@/assets/shape-style/display-boxes/candy-display-gallery-extra-5.webp";
import FAQimage from "@/assets/FAQ-image.webp";

const CandyDisplayBoxes = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const overviewTitle = "Delightful Custom Candy Display Boxes for High-Visibility Confectionery Retail";

    const productImages = [
        { src: galleryView1, alt: "Raspberry and cream counter display with wrapped fruit candies" },
        { src: galleryView2, alt: "Coral retail tray with individually wrapped sweets" },
        { src: galleryView3, alt: "Mint display with wrapped lollipops" },
        { src: galleryView4, alt: "Overhead view of yellow candy tray and folded sides" },
        { src: galleryView5, alt: "Raspberry display with wrapped caramels" },
        { src: galleryView6, alt: "Kraft display with foil-wrapped chocolates" },
        { src: galleryView7, alt: "Rear view of blue display with sour candy bags" },
        { src: galleryView8, alt: "Lavender candy display with tear-away lid" },
        { src: galleryView9, alt: "Cream tiered display with wrapped fruit chews" },
    ];

    const faqs = [
        { id: "item-1", q: "Are your candy display boxes food-safe?", a: "Yes, we use 100% FDA-compliant, food-safe paperboard and vegetable-based inks. Our displays are designed to thrive in candy shops, grocery aisles, and confectionery boutiques without any risk of chemical migration." },
        { id: "item-2", q: "Can these boxes hold heavy bulk candy or large chocolate bars?", a: "Absolutely. We utilize reinforced 24pt SBS paperboard or E-flute corrugated board for candy displays that need to support significant weight, ensuring the base remains rigid and level." },
        { id: "item-3", q: "Do you offer 'gravity-fed' candy dispensers?", a: "Yes. We can engineer 'Auto-Drop' gravity-fed bins for individually wrapped candies or mints, ensuring your display always looks full and accessible at the checkout counter." },
        { id: "item-4", q: "What finishes work best for attracting impulse candy buyers?", a: "High-gloss aqueous coatings and holographic foil stamping are extremely effective at catching the light and drawing attention in high-traffic retail zones. We also offer spot UV to make your brand characters or logos pop." },
        { id: "item-5", q: "Can I customize the number of bins or compartments in the display?", a: "Yes. Our structural engineering team can design any internal configuration, from single large bins to complex multi-compartment tiered displays for diverse candy assortments." }
    ];

    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>Custom Candy Display Boxes | Confectionery Retail Packaging | CustomPackMakers</title>
                <meta name="description" content="Wholesale custom candy display boxes. Vibrant, food-safe retail stands for chocolates, gummies, and mints. High-impact graphics and durable construction. Free quote!" />
            </Helmet>
            <Header />

            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[120px] md:mt-[160px]">
                <div className="container mx-auto px-[30px] py-4">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/shapes-styles">Shapes & Styles</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/shapes-styles/display-boxes">Display Boxes</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbPage>Candy Display Boxes</BreadcrumbPage></BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>

            {/* HERO SECTION */}
            <section className="py-8 bg-background">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="w-20 h-1.5 bg-primary rounded-full"></div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
                                <span className="text-primary">Candy</span> Display Boxes
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-loose max-w-2xl catalog-intro">
                                Choose candy display boxes to arrange small packs in rows for counter sales. Plan the row spacing before choosing the display size.
                            </p>
                            <div className="pt-2">
                                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })}>
                                    Get a Quote
                                </Button>
                            </div>
                        </div>
                        <div className="lg:col-span-5 relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-2xl bg-muted group">
                            <img src={heroImg} alt="Candy Display Box Hero" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCT OVERVIEW SECTION */}
            <section className="py-8 bg-slate-50">
                <div className="container mx-auto px-[5vw]">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-1 bg-primary rounded-full" />
                        <span className="text-xs font-semibold tracking-widest text-primary uppercase">Product Overview</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 max-w-3xl">{overviewTitle}</h2>
                    <div className="text-muted-foreground leading-relaxed text-[15px] space-y-4 max-w-5xl">
                        <p>Our <strong className="text-foreground">custom candy display boxes</strong> are designed to be the ultimate showstoppers in the confectionery aisle. We understand that in the world of sweets, the packaging is the primary driver of the impulse sale. We combine food-safe structural integrity with high-vibrancy graphics to create displays that don't just hold candy—they celebrate it.</p>
                        <p>We specialized in <strong className="text-foreground">Confectionery POP displays</strong> that feature tiered inserts, gravity-feed bins, and custom die-cut character headers. By utilizing premium white-lined boards and kid-friendly gloss finishes, we ensure your candy brand attracts attention in even the most crowded retail environments. Order wholesale today with our carbon-neutral shipping and 8–10 day turnaround.</p>
                    </div>
                </div>
            </section>

            {/* GALLERY & FORM SECTION */}
            <section className="py-10 bg-accent/5" id="quote-form">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-sm border border-border bg-white" style={{ aspectRatio: '4/3' }}>
                                <img src={productImages[selectedImage].src} alt={productImages[selectedImage].alt} className="w-full h-full object-cover" />
                            </div>
                            <div className="w-full max-w-lg mx-auto grid grid-cols-5 gap-2 sm:grid-cols-9">
                                {productImages.map((image, index) => (
                                    <button type="button" key={image.src} aria-label={image.alt} aria-pressed={selectedImage === index} onClick={() => setSelectedImage(index)} className={`relative w-full aspect-square overflow-hidden rounded-md border transition-all duration-200 ${selectedImage === index ? 'border-primary shadow-md ring-2 ring-primary/20' : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'}`}>
                                        <img src={image.src} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-5 lg:sticky lg:top-24">
                            <Card className="shadow-lg border-slate-200 bg-slate-50/50 backdrop-blur-sm overflow-hidden">
                                <CardContent className="p-6">
                                    <h3 className="text-xl font-bold text-foreground mb-5">Get a Custom Quote</h3>
                                    <form className="space-y-4">
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="space-y-1.5"><Label htmlFor="length" className="text-xs font-semibold text-muted-foreground">L (in)</Label><Input id="length" type="number" placeholder="10" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="width" className="text-xs font-semibold text-muted-foreground">W (in)</Label><Input id="width" type="number" placeholder="8" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="depth" className="text-xs font-semibold text-muted-foreground">D (in)</Label><Input id="depth" type="number" placeholder="12" className="h-9 bg-white" /></div>
                                        </div>
                                        <div className="space-y-1.5"><Label htmlFor="quantity" className="text-xs font-semibold text-muted-foreground">Quantity</Label><Input id="quantity" type="number" placeholder="500" className="h-9 bg-white" /></div>
                                        <div className="space-y-1.5"><Label htmlFor="name" className="text-xs font-semibold text-muted-foreground">Name</Label><Input id="name" type="text" placeholder="Your Name" className="h-9 bg-white" /></div>
                                        <div className="space-y-1.5"><Label htmlFor="email" className="text-xs font-semibold text-muted-foreground">Email</Label><Input id="email" type="email" placeholder="email@example.com" className="h-9 bg-white" /></div>
                                        <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 shadow-md hover:shadow-lg transition-all duration-300 mt-2">Submit Inquiry</Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            <TechnicalSpecsSection />

            {/* SEO SCROLL BOX */}
            <section className="py-8 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-[5vw]">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight">Sweetening the Sale with Custom Candy Display Engineering</h2>
                    <div className="h-[480px] overflow-y-auto border border-gray-200 bg-white rounded-lg shadow-sm p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary">
                        <div className="[&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:first:mt-0 [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-slate-600 [&>p]:mb-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-2">
                            <p>For confectionery brands, the retail shelf is a battlefield of color and shape. Our custom candy displays are engineered to ensure your brand is the most vibrant and organized choice available to the consumer.</p>
                            <h3>Engineering for Confectionery Efficiency</h3>
                            <p>Candy products often come in diverse shapes—from bags of gummies to individual chocolate bars. We utilize CAD-driven engineering to create internal compartments that perfectly fit your specific SKU assortment, ensuring a professional presentation throughout the sales cycle.</p>
                            <ul>
                                <li><strong>Pre-Glued Structures:</strong> Ensures the display can be set up by retail associates in seconds.</li>
                                <li><strong>Dual-Lock Bases:</strong> Provides the structural integrity needed to hold heavy bulk candy without sagging.</li>
                                <li><strong>High-Gloss Aqueous Coating:</strong> Protects the display from fingerprints and high-volume retail handling.</li>
                            </ul>
                            <h3>Impulsion-Driven Branding</h3>
                            <p>We use high-vibrancy G7-certified offset printing to ensure your candy looks as appetizing as it tastes. By combining electric color palettes with premium finishes like holographic foil, we create a visual 'pop' that attracts attention from across the retail environment.</p>
                        </div>
                    </div>
                </div>
            </section>

            <RelatedProductDisplayBoxes />

            {/* WHY CHOOSE US SECTION */}
            <section className="py-12 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #fafafa 0%, #f4f6ff 60%, #f0fdf8 100%)' }}>
                {/* Subtle decorative blobs */}
                <div className="absolute top-0 left-0 w-80 h-80 bg-primary/4 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300/8 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

                <div className="container mx-auto px-[30px] relative z-10">
                    {/* Centered Section Header */}
                    <div className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-3 bg-primary/10 px-4 py-1.5 rounded-full">Our Promise</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                            Why Brands Choose <span className="text-primary">CustomPackMakers</span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            We combine craftsmanship, speed, and reliability to deliver packaging that makes your brand unforgettable.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-start">

                        {/* LEFT: Luxury editorial typography */}
                        <div className="space-y-5">

                            {/* Feature 1 */}
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                                        Maximized Retail Visibility
                                    </h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Our custom display boxes are engineered to dominate retail space. We utilize high-impact header boards and tiered designs that keep products at the primary focal point, significantly increasing impulse purchase rates and overall brand visibility.
                                    </p>
                                </div>
                            </div>

                            {/* Thin divider */}
                            <div className="w-full h-px bg-slate-100" />

                            {/* Feature 2 */}
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                                        Elite Structural Engineering
                                    </h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Built from high-caliper cardstock, our displays offer unmatched structural strength. Each unit is precision-cut to maintain integrity under product weight, ensuring your brand maintains a professional presence throughout the high-traffic retail cycle without sagging.
                                    </p>
                                </div>
                            </div>

                            {/* Thin divider */}
                            <div className="w-full h-px bg-slate-100" />

                            {/* Feature 3 */}
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                                        Premium Custom Finishing
                                    </h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Elevate your retail presence with premium finishing. From vibrant offset printing to luxury spot UV and soft-touch lamination, we provide the aesthetic depth required to outshine competitors, delivering a cohesive, high-end presentation that reflects quality.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: High-impact visual */}
                        <div className="relative flex items-center justify-center py-8">
                            <div className="relative w-full max-w-[480px] aspect-square rounded-3xl overflow-hidden shadow-2xl group">
                                <img
                                    src={heroImg}
                                    alt="High-Performance Display Boxes"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-7">
                                    <p className="text-white font-bold text-lg leading-snug mb-1">Retail Visibility Authority</p>
                                    <p className="text-white/75 text-sm">Trusted by 500+ brands for high-impact point-of-sale displays.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* DIFFERENTIATE SECTION */}
            <section className="py-10 lg:py-12 bg-white overflow-hidden relative">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-primary/20 shadow-2xl">
                            <img src={heroImg} alt="Differentiate Your Candy Brand" className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-6 lg:pl-10">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">Differentiate Your <span className="text-primary">Candy Brand</span> From Others</h2>
                            <p className="text-base text-slate-600 leading-relaxed max-w-xl">In the world of sweets, the eye eats first. We use luxury tech-focused textures, custom die-cut character headers, and high-end futuristic holographic foiling to ensure your candies are the absolute stars of the show.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="py-6 bg-slate-50">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        <div className="space-y-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
                            <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-2">
                                {faqs.map((faq) => (
                                    <AccordionItem key={faq.id} value={faq.id} className="border border-slate-200 rounded-lg bg-white overflow-hidden data-[state=open]:border-primary transition-all duration-300">
                                        <AccordionTrigger className="px-5 py-3 hover:no-underline [&>svg]:hidden group">
                                            <span className="text-left font-semibold text-foreground text-base">{faq.q}</span>
                                            <div className="shrink-0 ml-4 p-1 rounded-full bg-slate-100 group-data-[state=open]:bg-primary group-data-[state=open]:text-white trasition-colors duration-200">
                                                <Plus className="h-3 w-3 group-data-[state=open]:hidden" />
                                                <Minus className="h-3 w-3 hidden group-data-[state=open]:block" />
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-5 pb-5 pt-0 text-slate-600 text-sm leading-relaxed">{faq.a}</AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                        <div className="relative w-full max-md mx-auto aspect-square rounded-2xl overflow-hidden shadow-md">
                            <img src={FAQimage} alt="Candy Support FAQ" className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            <BrandRating />
            <QuoteForm />
            <Footer />
        </div>
    );
};

export default CandyDisplayBoxes;

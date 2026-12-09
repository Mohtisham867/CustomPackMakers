import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { BrandRating } from "@/components/BrandRating";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TechnicalSpecsSection } from "@/components/TechnicalSpecsSection";
import { RelatedProductDisplayBoxes } from "@/components/RelatedProductDisplayBoxes";
import { RelatedProductPreRoll } from "@/components/RelatedProductPreRoll";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, Minus } from "lucide-react";

// Product Images (dedicated assets)
import prerolldisplayhero from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-hero.webp";
import prerolldisplayimg1 from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-1.webp";
import prerolldisplayimg2 from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-2.webp";
import prerolldisplayimg3 from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-3.webp";
import prerolldisplayimg4 from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-4.webp";
import prerolldisplayimg5 from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-5.webp";
import prerolldisplayimgWhyChoose from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-whychoose.webp";
import prerolldisplayimgDifferent from "@/assets/industry/pre-roll-boxes/custom-pre-roll-display-boxes/img-different.webp";
import FAQimage from "@/assets/FAQ-image.webp";

const CustomPreRollDisplayBoxes = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const location = useLocation();

    // Dynamic breadcrumb logic based on current URL path
    const isIndustries = location.pathname.startsWith("/industries");

    const productImages = [
        { src: prerolldisplayimg1, alt: "Custom Pre-Roll Display Boxes - Main View" },
        { src: prerolldisplayimg2, alt: "Custom Pre-Roll Display Boxes - Side Angle" },
        { src: prerolldisplayimg3, alt: "Custom Pre-Roll Display Boxes - Open View" },
        { src: prerolldisplayimg4, alt: "Custom Pre-Roll Display Boxes - Detail Shot" },
        { src: prerolldisplayimg5, alt: "Custom Pre-Roll Display Boxes - Lifestyle Shot" },
    ];

    const faqs = [
        { id: "item-1", q: "What capacity do your pre-roll display boxes have?", a: "We offer custom configurations ranging from 10-count slim displays to 50-count bulk gravity feeders. Each slot is engineered to keep your pre-roll tubes upright and accessible for customers." },
        { id: "item-2", q: "Are these displays compliant with cannabis packaging regulations?", a: "Yes, we use CRL (Child Resistant) design principles where requested and provide ample surface area for state-mandated warning labels and THC/CBD potency information without obscuring your branding." },
        { id: "item-3", q: "Can I get a display with a built-in tester slot?", a: "Absolutely. We can engineer a dedicated front-row tester slot or a secure 'display-only' section that allows customers to view the product while keeping the sellable inventory protected." },
        { id: "item-4", q: "What materials ensure the best shelf stability?", a: "For counter placement, we highly recommend our 24pt SBS cardstock or E-flute corrugated board. These provide the 'pop-up' rigidity needed for interactive retail environments." },
        { id: "item-5", q: "Do you offer holographic or metallic finishes?", a: "To stand out in a crowded dispensary, we offer holographic lamination, rainbow foil, and high-build spot UV. These 'Exotic' finishes are perfect for premium flower lines." }
    ];

    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>Custom Pre-Roll Display Boxes | Wholesale Dispensary Packaging | CustomPackMakers</title>
                <meta name="description" content="Order custom pre-roll display boxes wholesale. High-visibility countertop displays with custom inserts, compliant labeling, and luxury dispensary finishes." />
            </Helmet>
            <Header />

            {/* Dynamic Breadcrumb */}
            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[120px] md:mt-[160px]">
                <div className="container mx-auto px-[30px] py-4">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            {isIndustries ? (
                                <>
                                    <BreadcrumbItem><BreadcrumbLink asChild><Link to="/industries">Industries</Link></BreadcrumbLink></BreadcrumbItem>
                                    <BreadcrumbSeparator />
                                    <BreadcrumbItem><BreadcrumbLink asChild><Link to="/industries/pre-roll-boxes">Pre Roll Boxes</Link></BreadcrumbLink></BreadcrumbItem>
                                </>
                            ) : (
                                <>
                                    <BreadcrumbItem><BreadcrumbLink asChild><Link to="/shapes-styles">Shapes & Styles</Link></BreadcrumbLink></BreadcrumbItem>
                                    <BreadcrumbSeparator />
                                    <BreadcrumbItem><BreadcrumbLink asChild><Link to="/shapes-styles/display-boxes">Display Boxes</Link></BreadcrumbLink></BreadcrumbItem>
                                </>
                            )}
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbPage>Custom Pre-Roll Display Boxes</BreadcrumbPage></BreadcrumbItem>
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
                                <span className="text-primary">Custom</span> Pre-Roll Display Boxes
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-loose max-w-2xl catalog-intro">
                                Organize sealed packs by label and size with pre-roll display boxes. Plan the panel size around your available display space.
                            </p>
                            <div className="pt-2">
                                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })}>
                                    Get a Quote
                                </Button>
                            </div>
                        </div>
                        <div className="lg:col-span-5 relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-2xl bg-muted group">
                            <img src={prerolldisplayhero} alt="Pre-Roll Display Box Hero" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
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
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 max-w-3xl">High-Visibility Pre-Roll Display Packaging for Dispensaries & Retailers</h2>
                    <div className="text-muted-foreground leading-relaxed text-[15px] space-y-4 max-w-5xl">
                        <p>Our <strong className="text-foreground">custom pre-roll display boxes</strong> are the industry standard for dispensary presentation. In a market where brand recognition is everything, our countertop displays ensure your product is the first thing customers see. Each unit is engineered from premium E-flute corrugated or thick 24pt cardstock, providing the durability needed for busy retail environments.</p>
                        <p>We specialize in <strong className="text-foreground">dispensary-grade packaging</strong> that balances compliance with creativity. From gravity-fed dispensers to tiered display racks with precision-cut tube inserts, we provide the technical solutions to your retail challenges. Order wholesale with our 8–10 day turnaround and free shipping on all US orders.</p>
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
                            <div className="w-full max-w-lg mx-auto grid grid-cols-5 gap-2">
                                {productImages.map((image, index) => (
                                    <button key={index} onClick={() => setSelectedImage(index)} className={`relative w-full aspect-square overflow-hidden rounded-md border transition-all duration-200 ${selectedImage === index ? 'border-primary shadow-md ring-2 ring-primary/20' : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'}`}>
                                        <img src={image.src} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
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
                                            <div className="space-y-1.5"><Label htmlFor="length" className="text-xs font-semibold text-muted-foreground">L (in)</Label><Input id="length" type="number" placeholder="6" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="width" className="text-xs font-semibold text-muted-foreground">W (in)</Label><Input id="width" type="number" placeholder="6" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="depth" className="text-xs font-semibold text-muted-foreground">D (in)</Label><Input id="depth" type="number" placeholder="8" className="h-9 bg-white" /></div>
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
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight">Dominating Potential: The Pre-Roll Display Advantage</h2>
                    <div className="h-[480px] overflow-y-auto border border-gray-200 bg-white rounded-lg shadow-sm p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary">
                        <div className="[&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:first:mt-0 [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-slate-600 [&>p]:mb-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-2">
                            <p>In the cannabis industry, 'impulse' shopping is a massive driver of revenue. Pre-roll display boxes are specifically designed to capitalize on this, placing your best flower options right at the point of sale. A generic jar is easily ignored; a custom-branded display is a call to action.</p>
                            <h3>Engineering for Stability and Access</h3>
                            <p>Pre-roll tubes are notoriously difficult to display without them tipping or looking disorganized. We use precision die-cutting to create individual 'locking slots' or tiered platforms that maintain perfect vertical alignment. This ensures that even as the display empties, the remaining product stays upright and presentable.</p>
                            <ul>
                                <li><strong>Tiered Layouts:</strong> Provides maximum visibility for every single tube.</li>
                                <li><strong>Locking Inserts:</strong> Prevents tubes from rattling or falling during transit.</li>
                                <li><strong>Quick-Assemble Design:</strong> Ready for the retail floor in under 30 seconds.</li>
                            </ul>
                            <h3>Brand Differentiation in a Crowded Market</h3>
                            <p>We offer a suite of 'Dispensary-Exclusive' finishes. Soft-touch coatings provide a tactile luxury that customers remember, while prismatic holographic foils create a visual 'pop' that cuts through the visual noise of a crowded countertop.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* RELATED PRODUCTS - Dynamic based on route */}
            {isIndustries ? <RelatedProductPreRoll /> : <RelatedProductDisplayBoxes />}

            {/* WHY CHOOSE US SECTION */}
            <section className="py-12 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #fafafa 0%, #f4f6ff 60%, #f0fdf8 100%)' }}>
                <div className="absolute top-0 left-0 w-80 h-80 bg-primary/4 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300/8 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

                <div className="container mx-auto px-[30px] relative z-10">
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
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Maximized Retail Visibility</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Our custom display boxes are engineered to dominate retail space. We utilize high-impact header boards and tiered designs that keep products at the primary focal point, significantly increasing impulse purchase rates and overall brand visibility.
                                    </p>
                                </div>
                            </div>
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
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Elite Structural Engineering</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Built from high-caliper cardstock, our displays offer unmatched structural strength. Each unit is precision-cut to maintain integrity under product weight, ensuring your brand maintains a professional presence throughout the high-traffic retail cycle without sagging.
                                    </p>
                                </div>
                            </div>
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
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Premium Custom Finishing</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Elevate your retail presence with premium finishing. From vibrant offset printing to luxury spot UV and soft-touch lamination, we provide the aesthetic depth required to outshine competitors, delivering a cohesive, high-end presentation that reflects quality.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: High-impact visual */}
                        <div className="relative flex items-center justify-center py-8">
                            <div className="relative w-full max-w-[480px] rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '1/1' }}>
                                <img src={prerolldisplayimgWhyChoose} alt="Premium Packaging" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-7">
                                    <p className="text-white font-bold text-lg leading-snug mb-1">Trusted by 500+ Brands</p>
                                    <p className="text-white/75 text-sm">Delivering premium packaging across North America</p>
                                </div>
                            </div>
                            {/* Badges */}
                            <div className="absolute top-4 -right-2 lg:-right-6 bg-white rounded-2xl shadow-xl px-5 py-4 border border-slate-100/80 backdrop-blur-sm">
                                <p className="text-2xl font-bold text-primary leading-none">98%</p>
                                <p className="text-xs text-slate-400 mt-1 font-medium">Satisfaction Rate</p>
                            </div>
                            <div className="absolute bottom-4 -left-2 lg:-left-6 bg-white rounded-2xl shadow-xl px-5 py-4 border border-slate-100/80 backdrop-blur-sm">
                                <p className="text-2xl font-bold text-emerald-500 leading-none">8–10</p>
                                <p className="text-xs text-slate-400 mt-1 font-medium">Day Turnaround</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* DIFFERENTIATE SECTION */}
            <section className="py-10 lg:py-12 bg-white overflow-hidden relative">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="relative group">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-primary/20 shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]">
                                <img src={prerolldisplayimgDifferent} alt="Differentiate Your Cannabis Brand" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none" />
                            </div>
                            <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-60" />
                            <div className="absolute -z-10 -top-8 -right-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-60" />
                        </div>
                        <div className="space-y-6 lg:pl-10">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">Differentiate Your <span className="text-primary">Cannabis Brand</span> From Others</h2>
                            <p className="text-base text-slate-600 leading-relaxed max-w-xl">In a competitive retail landscape, your display is your loudest salesperson. We utilize luxury textures, prismatic foils, and tiered engineering to ensure your pre-rolls are the center of attention on every dispensary counter.</p>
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
                                    <AccordionItem key={faq.id} value={faq.id} className="border border-slate-200 rounded-lg bg-white overflow-hidden data-[state=open]:border-primary data-[state=open]:ring-1 data-[state=open]:ring-primary/20 data-[state=open]:bg-primary/5 transition-all duration-300">
                                        <AccordionTrigger className="px-5 py-3 hover:no-underline [&>svg]:hidden group">
                                            <span className="text-left font-semibold text-foreground text-base">{faq.q}</span>
                                            <div className="shrink-0 ml-4 p-1 rounded-full bg-slate-100 group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-colors duration-200">
                                                <Plus className="h-3 w-3 group-data-[state=open]:hidden" />
                                                <Minus className="h-3 w-3 hidden group-data-[state=open]:block" />
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-5 pb-5 pt-0 text-slate-600 text-sm leading-relaxed">{faq.a}</AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                        <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden shadow-md">
                            <img src={FAQimage} alt="Pre-Roll Support FAQ" className="absolute inset-0 w-full h-full object-cover" />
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

export default CustomPreRollDisplayBoxes;

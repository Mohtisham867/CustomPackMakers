import example1 from "@/assets/product-gallery/tuck-boxes-double-wall-tuck-front-1.webp";
import example2 from "@/assets/product-gallery/tuck-boxes-double-wall-tuck-front-2.webp";
import example3 from "@/assets/product-gallery/tuck-boxes-double-wall-tuck-front-3.webp";
import example4 from "@/assets/product-gallery/tuck-boxes-double-wall-tuck-front-4.webp";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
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
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TechnicalSpecsSection } from "@/components/TechnicalSpecsSection";
import { RelatedProductTuckBoxes } from "@/components/RelatedProductTuckBoxes";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Plus, Minus } from "lucide-react";

import heroImg from "@/assets/shape-style/tuck-boxes/double-wall-tuck-front.webp";
import FAQimage from "@/assets/FAQ-image.webp";

const DoubleWallTuckFront = () => {
    const [selectedImage, setSelectedImage] = useState(0);

    const productImages = [
        { src: heroImg, alt: "Double Wall Tuck Front Box - Main View" },
        { src: example1, alt: "Double wall tuck front design 1" },
        { src: example2, alt: "Double wall tuck front design 2" },
        { src: example3, alt: "Double wall tuck front design 3" },
        { src: example4, alt: "Double wall tuck front design 4" },
    ];

    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>Double Wall Tuck Front Boxes | Reinforced Packaging | CustomPackMakers</title>
                <meta name="description" content="Order wholesale double wall tuck front boxes with reinforced double-layer walls for superior protection and premium rigidity. Ideal for heavy and fragile retail products. 750+ word expert guide." />
                <meta name="keywords" content="double wall tuck front boxes, reinforced packaging, double layer boxes, heavy-duty retail boxes, custom printed packaging" />
                <meta property="og:title" content="Double Wall Tuck Front Boxes | Heavy-Duty Packaging" />
                <meta property="og:description" content="Double-walled tuck front construction for twice the rigidity and protection. Perfect for heavy or high-value retail goods. Get a custom quote today." />
            </Helmet>
            <Header />

            {/* Breadcrumb */}
            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[120px] md:mt-[140px]">
                <div className="container mx-auto px-[30px] py-3">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild><Link to="/shapes-styles">Shapes & Styles</Link></BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild><Link to="/shapes-styles/tuck-boxes">Tuck Boxes</Link></BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Double Wall Tuck Front</BreadcrumbPage>
                            </BreadcrumbItem>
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
                                <span className="text-primary">Double Wall</span> Tuck Front
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-loose max-w-2xl catalog-intro">
                                Use double wall tuck front to fit items between folded sides and close with a tab. Check the product size and room inside the flaps.
                            </p>
                            <div className="pt-2">
                                <Button
                                    size="lg"
                                    className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                    onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                    Get a Quote
                                </Button>
                            </div>
                        </div>
                        <div className="lg:col-span-5 relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-2xl bg-muted group">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
                                <img src={heroImg} alt="Double Wall Tuck Front Box Hero" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            </div>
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
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 max-w-3xl">
                        Twice The Wall Strength, Zero Compromise on Aesthetics
                    </h2>
                    <div className="text-muted-foreground leading-relaxed text-[15px] space-y-4 max-w-5xl">
                        <p>
                            The <strong className="text-foreground">Double Wall Tuck Front Box</strong> takes the elegant front-access tuck configuration and amplifies it with a double-layer wall construction. By folding the side panels inward to create a two-ply wall thickness, this box style provides exceptional crush resistance, superior stacking strength, and a noticeably premium, rigid feel when held.
                        </p>
                        <p>
                            This format is highly sought after in industries where products are both valuable and heavy, such as premium electronics, perfumes, luxury spirits, dense giftware, and high-end retail hardware. The double wall ensures that even with daily handling, warehouse stacking, or shipping in a carrier box, your beautiful inner product arrives in pristine condition.
                        </p>
                    </div>
                </div>
            </section>

            {/* INTERACTIVE PRODUCT & FORM SECTION */}
            <section className="py-10 bg-accent/5" id="quote-form">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-sm border border-border bg-white" style={{ aspectRatio: '4/3' }}>
                                <img src={productImages[selectedImage].src} alt={productImages[selectedImage].alt} className="w-full h-full object-contain object-center" />
                            </div>
                            {productImages.length > 1 && <div className="w-full max-w-lg mx-auto grid grid-cols-5 gap-2">
                                {productImages.map((image, index) => (
                                    <button key={image.src} type="button" aria-label={image.alt} aria-pressed={selectedImage === index} onClick={() => setSelectedImage(index)}
                                        className={`relative w-full aspect-square overflow-hidden rounded-md border transition-all duration-200 ${selectedImage === index ? 'border-primary shadow-md ring-2 ring-primary/20' : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'}`}>
                                        <img src={image.src} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>}
                        </div>
                        <div className="lg:col-span-5 lg:sticky lg:top-24">
                            <Card className="shadow-lg border-slate-200 bg-slate-50/50 backdrop-blur-sm overflow-hidden">
                                <CardContent className="p-6">
                                    <h3 className="text-xl font-bold text-foreground mb-5">Get a Custom Quote</h3>
                                    <form className="space-y-4">
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="space-y-1.5">
                                                <Label htmlFor="dwtf-l" className="text-xs font-semibold text-muted-foreground">L (in)</Label>
                                                <Input id="dwtf-l" type="number" placeholder="12" className="h-9 bg-white" />
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="dwtf-w" className="text-xs font-semibold text-muted-foreground">W (in)</Label>
                                                <Input id="dwtf-w" type="number" placeholder="8" className="h-9 bg-white" />
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="dwtf-d" className="text-xs font-semibold text-muted-foreground">D (in)</Label>
                                                <Input id="dwtf-d" type="number" placeholder="5" className="h-9 bg-white" />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label htmlFor="dwtf-quantity" className="text-xs font-semibold text-muted-foreground">Quantity</Label>
                                            <Input id="dwtf-quantity" type="number" placeholder="500" className="h-9 bg-white" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label htmlFor="dwtf-name" className="text-xs font-semibold text-muted-foreground">Name</Label>
                                            <Input id="dwtf-name" type="text" placeholder="Your Name" className="h-9 bg-white" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label htmlFor="dwtf-email" className="text-xs font-semibold text-muted-foreground">Email</Label>
                                            <Input id="dwtf-email" type="email" placeholder="email@example.com" className="h-9 bg-white" />
                                        </div>
                                        <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 shadow-md hover:shadow-lg transition-all duration-300 mt-2">
                                            Submit Inquiry
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* TECHNICAL SPECIFICATIONS SECTION */}
            <TechnicalSpecsSection />

            {/* SEO CONTENT SECTION */}
            <section className="py-8 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-[5vw]">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight">
                        The Engineering Excellence of Double Wall Packaging
                    </h2>
                    <div className="h-[480px] overflow-y-auto border border-gray-200 bg-white rounded-lg shadow-sm p-8
                            [&::-webkit-scrollbar]:w-2
                            [&::-webkit-scrollbar-track]:bg-gray-100
                            [&::-webkit-scrollbar-track]:rounded-full
                            [&::-webkit-scrollbar-thumb]:bg-primary
                            [&::-webkit-scrollbar-thumb]:rounded-full">
                        <div className="[&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:first:mt-0 [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-slate-600 [&>p]:mb-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-2 [&>ul>li]:text-[15px] [&>ul>li]:text-slate-600">
                            <p>
                                In the competitive world of premium retail, the structural integrity of your packaging is more than just a logistical requirement—it is a fundamental component of your brand's perceived value. The <strong>Custom Double Wall Tuck Front Box</strong> is engineered for products that require a higher standard of protection and a more robust tactile experience. Unlike standard weight folding cartons, the double wall structure is achieved through a specialized die-cut design where the side panels are folded inward to create a two-ply thickness. This engineering feat results in a box that is exponentially more rigid, providing elite crush resistance and a solid, premium 'thud' that luxury consumers associate with top-tier merchandise.
                            </p>
                            <p>
                                At CustomPackMakers, we don't just add a second wall; we optimize the entire structural dieline for maximum performance. This means your double wall tuck front boxes are precision-scored to ensure the folds are sharp and uniform, and the front-panel lock tabs engage with a satisfying snap. Whether you are shipping high-end cosmetics, glass perfume bottles, precision electronics, or heavy-duty retail hardware, our double-walled construction ensures your product remains safe from lateral pressure and stacking deformation throughout the global supply chain. This is not just a box; it is a structural insurance policy for your most valuable inventory units.
                            </p>

                            <h3>Why Brands Prioritize Double Wall Structural Engineering</h3>
                            <p>
                                While a single-wall box might suffice for lightweight goods, high-value and high-density items demand a more supportive infrastructure. The double wall tuck front configuration offers several unique B2B advantages that translate directly into lower return rates and higher customer satisfaction:
                            </p>
                            <ul>
                                <li><strong>Unmatched Stacking Strength:</strong> The two-ply side walls significantly increase the box's load-bearing capacity, making it perfect for products that must be stacked high on retail shelves or in warehouse pallets without losing their geometric form. This prevents the "bowing" effect common in cheaper alternatives.</li>
                                <li><strong>Enhanced Impact Absorption:</strong> The air gap between the double-folded walls acts as a natural cushion, dampening vibrations and absorbing the energy from accidental drops or rough handling during courier transit.</li>
                                <li><strong>Premium Tactile Brand Perception:</strong> When a customer picks up a double-wall box, they immediately feel the weight and rigidity. This tactile feedback communicates that the item inside is valuable and has been packaged with extreme care, justifying a higher price point.</li>
                                <li><strong>Clean Exterior Lines:</strong> Despite its internal reinforcement, the exterior surface remains smooth and seamless, providing the perfect canvas for high-definition branding, complex finishing techniques, and specialized coatings.</li>
                            </ul>

                            <h3>Ideal Product Categories for Reinforced Double Wall Packaging</h3>
                            <p>
                                If your product falls into any of the following categories, the Double Wall Tuck Front structure is highly recommended by our structural packaging engineers for its superior safety and presentation:
                            </p>
                            <ul>
                                <li><strong>Luxury Beauty & Glass Fragrances:</strong> Protecting heavy glass bottles while maintaining a premium unboxing ritual is essential for fragrance brands that want to minimize breakages.</li>
                                <li><strong>Consumer Electronics & Accessories:</strong> For smartphones, smartwatches, and high-end chargers where both protection and a sophisticated, multi-layered reveal are required.</li>
                                <li><strong>Premium Spirits & Glassware:</strong> Items with high weight-to-volume ratios need the extra side-wall support to prevent the packaging from deforming under the product's center of gravity.</li>
                                <li><strong>Industrial Hardware & Specialized Tools:</strong> Dense metal components or precision instruments require a box that won't tear or puncture under high internal pressure.</li>
                            </ul>

                            <h3>Advanced Materials and Printing Tech</h3>
                            <p>
                                Modern commerce demands a marriage of strength and aesthetic brilliance. Our double wall tuck front boxes are manufactured using 100% FSC-certified cardstock, ranging from 16pt to 24pt thickness depending on the required level of protection. We utilize high-speed offset lithography to ensure that your brand's colors are reproduced with absolute fidelity, maintaining consistency across every single unit in a 10,000+ run.
                            </p>
                            <p>
                                Beyond standard printing, we offer a vast array of sensory finishes. Matte aqueous coatings provide a sophisticated, non-reflective surface, while gloss UV coatings can be used to add brilliance to specific design elements. For brands that want to push the boundaries of luxury, we offer gold and silver foil stamping, which, when combined with the rigid double-wall structure, creates a product experience that is truly world-class.
                            </p>

                            <h3>The CustomPackMakers Manufacturing Advantage</h3>
                            <p>
                                Every order of double wall tuck front boxes at CustomPackMakers begins with precise digital engineering. We provide exact dielines so your design team can map artwork with 100% accuracy, ensuring no bleed issues or alignment errors. Once the design is approved, our state-of-the-art offset and digital presses ensure vibrant color reproduction, followed by precision die-cutting and automated folding.
                            </p>
                            <p>
                                We understand the importance of speed in the retail world. That's why we offer industry-leading turnaround times, with standard orders ready in 8-10 business days. Our local North American manufacturing footprint means you spend less time waiting for ocean freight and more time getting your products onto the shelves. With low minimum order quantities and competitive wholesale pricing, we make it possible for brands of all sizes to access world-class reinforced packaging solutions. Our commitment to quality is backed by a 98% satisfaction rate across over 500 active retail brands.
                            </p>
                            <p>
                                In conclusion, the Double Wall Tuck Front configuration is more than just a box—it is a statement of quality. It tells your customer that you value the craftsmanship of your product enough to house it in the finest structural engineering available. By choosing CustomPackMakers, you are partnering with a team of experts dedicated to elevating your brand through precision, speed, and uncompromising material standards. Let us help you design the last box your product will ever need.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* RELATED PRODUCTS CAROUSEL */}
            <RelatedProductTuckBoxes />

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
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Uncompromising Quality</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Every <strong>double wall box</strong> we produce is built from rigid chipboard, premium SBS cardstock, and specialty textured stocks, materials selected for structural integrity and tactile luxury. Our rigorous QC process ensures each unit meets the durability standards your wholesale operation and retail partners demand, shipment after shipment. Your brand's reputation is supported by the physical quality of the box itself.
                                    </p>
                                </div>
                            </div>
                            <div className="w-full h-px bg-slate-100" />
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Tailored Perfection</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        No two products are identical, and neither are our solutions. We engineer <strong>custom branded footwear packaging</strong> to your exact SKU dimensions, with precision-cut tissue inserts, heel cradles, and bespoke structural forms that eliminate movement and protect finish. Your brand's packaging spec, executed flawlessly at scale.
                                    </p>
                                </div>
                            </div>
                            <div className="w-full h-px bg-slate-100" />
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300">
                                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Eco-Friendly Elegance</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        Today's buyers expect sustainability without sacrificing premium aesthetics. Our FSC-certified, recyclable <strong>wholesale apparel boxes</strong> deliver the same luxury look and structural performance, while reducing your brand's environmental footprint and meeting the ESG expectations of modern retail partners and conscious consumers.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-center py-8">
                            <div className="relative w-full max-w-[480px] rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '1/1' }}>
                                <img src={heroImg} alt="Premium Custom Tuck Box Packaging" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-7">
                                    <p className="text-white font-bold text-lg leading-snug mb-1">Trusted by 500+ Brands</p>
                                    <p className="text-white/75 text-sm">Delivering premium packaging across North America</p>
                                </div>
                            </div>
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

            {/* DIFFERENTIATE YOUR BOXES SECTION */}
            <section className="py-10 lg:py-12 bg-white overflow-hidden relative">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="relative group">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-primary/20 shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]">
                                <img src={heroImg} alt="Differentiate Your Tuck Boxes" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none" />
                            </div>
                            <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-60" />
                            <div className="absolute -z-10 -top-8 -right-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-60" />
                        </div>
                        <div className="space-y-6 lg:pl-10">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                                Differentiate Your <span className="text-primary">Double Wall</span> From Others
                            </h2>
                            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                                At CustomPackMakers, we understand that your packaging is the first physical touchpoint for your customers. To ensure your brand stands out, we utilize state-of-the-art manufacturing processes combined with premium offset and digital printing techniques. Our team of experts works closely with you to determine the perfect box dimensions, ensuring a snug fit and maximum protection. By integrating distinctive features like custom textures, high-end finishes, and sustainable materials, we help you create a world-class unboxing experience that builds lasting brand loyalty and drives repeat purchases.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="py-6 bg-slate-50">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
                                <p className="text-base text-muted-foreground">We're confident that you will love our products and service.</p>
                            </div>
                            <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-2">
                                {[
                                    { id: "item-1", q: "How Much Stronger Is A Double Wall Box?", a: "A double wall box provides approximately 2x the lateral wall rigidity and significantly greater crush resistance compared to a single wall of the same substrate. The exact improvement depends on the board weight and structure, but the difference is immediately noticeable to the touch." },
                                    { id: "item-2", q: "Does Double Wall Cost More Than Single Wall?", a: "Yes, double wall boxes require more raw material and take slightly longer to die-cut and fold correctly. However, the per-unit cost premium is typically 15–25% over a single-wall equivalent—a worthwhile investment for premium product launches." },
                                    { id: "item-3", q: "Can I Still Add Windows Or Cutouts?", a: "Yes, window die-cuts are compatible with double wall tuck front boxes. The PET film is affixed to the inner wall layer, maintaining structural integrity around the window opening." },
                                    { id: "item-4", q: "What Is The The Minimum Order?", a: "Minimum orders for double wall tuck front boxes begin at 250 units due to the manufacturing complexity involved in the double wall die lines." },
                                    { id: "item-5", q: "How Long Does Production Take?", a: "Standard production is 10–12 business days after design approval. Rush options are available depending on order volume." },
                                ].map((faq) => (
                                    <AccordionItem key={faq.id} value={faq.id} className="border border-slate-200 rounded-lg bg-white overflow-hidden data-[state=open]:border-primary data-[state=open]:ring-1 data-[state=open]:ring-primary/20 data-[state=open]:bg-primary/5 transition-all duration-300">
                                        <AccordionTrigger className="px-5 py-3 hover:no-underline [&>svg]:hidden group">
                                            <span className="text-left font-semibold text-foreground text-base">{faq.q}</span>
                                            <div className="shrink-0 ml-4 p-1 rounded-full bg-slate-100 group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-colors duration-200">
                                                <Plus className="h-3 w-3 group-data-[state=open]:hidden" />
                                                <Minus className="h-3 w-3 hidden group-data-[state=open]:block" />
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-5 pb-5 pt-0 text-slate-600 leading-relaxed text-sm">{faq.a}</AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                        <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden">
                            <img src={FAQimage} alt="Custom Boxes FAQ" className="absolute inset-0 w-full h-full object-cover" />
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

export default DoubleWallTuckFront;

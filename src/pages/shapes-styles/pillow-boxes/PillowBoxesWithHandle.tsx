import galleryExample1 from "@/assets/product-gallery/pillow-boxes-with-handle-1.webp";
import galleryExample2 from "@/assets/product-gallery/pillow-boxes-with-handle-2.webp";
import galleryExample3 from "@/assets/product-gallery/pillow-boxes-with-handle-3.webp";
import galleryExample4 from "@/assets/product-gallery/pillow-boxes-with-handle-4.webp";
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
import { RelatedProductPillowBoxes } from "@/components/RelatedProductPillowBoxes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, Minus } from "lucide-react";
import heroImg from "@/assets/shape-style/pillow-boxes/pillow_boxes_with_handle.webp";
import FAQimage from "@/assets/FAQ-image.webp";

const productName = "Custom Pillow Boxes With Handle";
const overviewTitle = "Curved Pillow Packaging With Built-In Carrying Handle for Retail Convenience";

const PillowBoxesWithHandle = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const imageGallery = [
        { src: heroImg, alt: "Pillow Boxes With Handle - Main View" },
        { src: galleryExample1, alt: "Pillow boxes with handle design 1" },
        { src: galleryExample2, alt: "Pillow boxes with handle design 2" },
        { src: galleryExample3, alt: "Pillow boxes with handle design 3" },
        { src: galleryExample4, alt: "Pillow boxes with handle design 4" },
    ];

    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>Custom Pillow Boxes With Handle | Retail Gift Packaging | CustomPackMakers</title>
                <meta name="description" content="Order custom pillow boxes with handle wholesale. Convenient carrying handles for retail gift shops. Premium cardstock, full-color printing, self-locking design." />
            </Helmet>
            <Header />
            <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-[70px] md:mt-[70px]">
                <div className="container mx-auto px-[30px] py-4">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/shapes-styles">All Shapes & Styles</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link to="/shapes-styles/pillow-boxes">Pillow Boxes</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbPage>Pillow Boxes With Handle</BreadcrumbPage></BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </div>
            <section className="py-8 bg-background">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="w-20 h-1.5 bg-primary rounded-full"></div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
                                <span className="text-primary">Pillow Boxes</span> With Handle
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-loose max-w-2xl catalog-intro">
                                Pack a small gift in a curved box with a handle. Pick the card and print to match what goes inside.
                            </p>
                            <div className="pt-2">
                                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })}>
                                    Get a Quote
                                </Button>
                            </div>
                        </div>
                        <div className="lg:col-span-5 relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-2xl bg-muted group">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
                                <img src={heroImg} alt={`${productName} Hero`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-8 bg-slate-50">
                <div className="container mx-auto px-[5vw]">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-1 bg-primary rounded-full" />
                        <span className="text-xs font-semibold tracking-widest text-primary uppercase">Product Overview</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 max-w-3xl">{overviewTitle}</h2>
                    <div className="text-muted-foreground leading-relaxed text-[15px] space-y-4 max-w-5xl">
                        <p>Our <strong className="text-foreground">custom pillow boxes with handle</strong> elevate the classic pillow box design by integrating a die-cut handle opening into the top arc, creating a fully portable gift package that customers can carry effortlessly from the store to the recipient. Manufactured from premium SBS cardstock and natural kraft board, these handle-equipped pillow boxes combine the distinctive curved silhouette with genuine retail functionality. The handle opening is reinforced to prevent tearing under load, while the self-locking body closure requires no tape or adhesive. Available in all sizes, colors, and finishes with full-color CMYK or Pantone printing. Order from 100 units with an 8–10 day turnaround.</p>
                    </div>
                </div>
            </section>
            <section className="py-10 bg-accent/5" id="quote-form">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-sm border border-border bg-white" style={{ aspectRatio: '4/3' }}>
                                <img src={imageGallery[selectedImage].src} alt={imageGallery[selectedImage].alt} className="w-full h-full object-contain" />
                            </div>
                            {imageGallery.length > 1 && <div className="w-full max-w-lg mx-auto grid grid-cols-5 gap-2">
                                {imageGallery.map((image, index) => (
                                    <button key={image.src} type="button" aria-label={image.alt} aria-pressed={selectedImage === index} onClick={() => setSelectedImage(index)} className={`relative w-full aspect-square overflow-hidden rounded-md border transition-all duration-200 ${selectedImage === index ? 'border-primary shadow-md ring-2 ring-primary/20' : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'}`}>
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
                                            <div className="space-y-1.5"><Label htmlFor="length" className="text-xs font-semibold text-muted-foreground">L (in)</Label><Input id="length" type="number" placeholder="8" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="width" className="text-xs font-semibold text-muted-foreground">W (in)</Label><Input id="width" type="number" placeholder="4" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="depth" className="text-xs font-semibold text-muted-foreground">D (in)</Label><Input id="depth" type="number" placeholder="3" className="h-9 bg-white" /></div>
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
            <section className="py-8 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-[5vw]">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight">Pillow Boxes With Handle: Retail Convenience Meets Gifting Elegance</h2>
                    <div className="h-[480px] overflow-y-auto border border-gray-200 bg-white rounded-lg shadow-sm p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary [&::-webkit-scrollbar-thumb]:rounded-full">
                        <div className="[&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:first:mt-0 [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-slate-600 [&>p]:mb-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-2 [&>ul>li]:text-[15px] [&>ul>li]:text-slate-600">
                            <p>Retail gift packaging faces a practical challenge that pure aesthetics alone cannot solve: the gift must travel from the store to the recipient, and that journey requires convenient portability. Pillow boxes with handle solve this fundamental requirement elegantly by integrating a die-cut carrying handle directly into the characteristic curved silhouette, creating a package that is both visually delightful and genuinely easy to carry. For boutique retailers, gift shops, luxury food boutiques, and pharmacy gift sections, pillow boxes with handles eliminate the need for separate carrier bags, reducing packaging waste and material cost while delivering a smarter, more complete customer experience.</p>
                            <p>At CustomPackMakers, we engineer the handle opening with reinforced perforation and an optional smooth edge finish to prevent tearing even when the box is loaded with moderately heavy contents. The handle width and finger clearance are optimized for comfortable carrying across multiple size formats from small jewelry-sized boxes to large apparel pillow boxes.</p>
                            <h3>Engineering the Handle for Strength & Comfort</h3>
                            <ul>
                                <li><strong>Reinforced Die-Cut Edges:</strong> The handle opening uses beveled die-cutting with a clean, smooth edge that prevents the cardboard from crumpling or tearing during normal carrying loads.</li>
                                <li><strong>Optimal Finger Clearance:</strong> Handle width is engineered to accommodate two-finger grip comfortably, distributing load evenly across the corrugated arc for carrying stability.</li>
                                <li><strong>Board Weight Selection:</strong> We select board calipers based on the expected content weight, ensuring the pillow box body supports the load without warping or sagging during carry.</li>
                            </ul>
                            <h3>Handle Style Options</h3>
                            <ul>
                                <li><strong>Die-Cut Cardboard Handle:</strong> The most cost-effective and eco-friendly option, cut directly into the box material as an integral carrying feature without additional attachments.</li>
                                <li><strong>Ribbon Handle:</strong> A length of satin or grosgrain ribbon threaded through two punched holes creates a luxuriously soft handle that enhances the premium gift aesthetic significantly.</li>
                                <li><strong>Twisted Paper Handle:</strong> Sturdy twisted kraft paper handles provide a rustic, artisan feel suited to natural and eco-branded packaging lines.</li>
                            </ul>
                            <h3>Retail Applications for Pillow Boxes With Handle</h3>
                            <ul>
                                <li>Boutique gift shops requiring bag-free retail gift packaging</li>
                                <li>Floral and gift set retailers for carry-away bouquet and product bundles</li>
                                <li>Luxury food producers for take-away confection and hamper gifting</li>
                                <li>Pharmacy and wellness stores for health supplement and beauty gift bundles</li>
                                <li>Corporate gifting programs requiring portable branded gift packaging</li>
                            </ul>
                            <h3>Printing & Customization for Handle Pillow Boxes</h3>
                            <p>Handle pillow boxes support the full range of our premium printing and finishing options including full-color CMYK printing, Pantone color matching, foil stamping, spot UV, soft-touch lamination, and embossing. The larger surface area of handle-pillow formats provides abundant space for brand storytelling, product information, and decorative artwork that creates a complete brand experience. Interior printing with a contrasting color adds surprise and delight to the unboxing moment when recipients look inside after lifting the handle.</p>
                            <h3>Minimum Order & Production Timeline</h3>
                            <p>Pillow boxes with handle are available from a minimum of 100 units with standard 8–10 business day production following artwork approval. Volume pricing is applied from 1,000 units with further discounts at 5,000 and 10,000 unit thresholds. Contact our packaging team for a custom quote based on your exact size, handle type, and finishing requirements.</p>
                        </div>
                    </div>
                </div>
            </section>
            <RelatedProductPillowBoxes />
            <section className="py-12 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #fafafa 0%, #f4f6ff 60%, #f0fdf8 100%)' }}>
                <div className="absolute top-0 left-0 w-80 h-80 bg-primary/4 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300/8 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />
                <div className="container mx-auto px-[30px] relative z-10">
                    <div className="text-center mb-14">
                        <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-3 bg-primary/10 px-4 py-1.5 rounded-full">Our Promise</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">Why Brands Choose <span className="text-primary">CustomPackMakers</span></h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">We combine craftsmanship, speed, and reliability to deliver packaging that makes your brand unforgettable.</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-start">
                        <div className="space-y-5">
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1"><div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"><svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div></div>
                                <div><h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Unique Aesthetic Appeal</h3><p className="text-sm text-slate-500 leading-relaxed">The curved pillow edges combined with a functional built-in handle create a distinctive retail silhouette that stands out beautifully on display, communicating premium gifting quality while eliminating the need for separate carrier bags.</p></div>
                            </div>
                            <div className="w-full h-px bg-slate-100" />
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1"><div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300"><svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg></div></div>
                                <div><h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Effortless Self-Locking Design</h3><p className="text-sm text-slate-500 leading-relaxed">Beyond the handle, the self-locking body closure assembles in seconds without adhesive or tape, keeping your gift shop staff efficient and ensuring every box reaches the customer looking immaculate and professionally presented.</p></div>
                            </div>
                            <div className="w-full h-px bg-slate-100" />
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1"><div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300"><svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div></div>
                                <div><h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Versatile Across Industries</h3><p className="text-sm text-slate-500 leading-relaxed">From boutique gift shops eliminating plastic bags to luxury food producers needing elegant carry-away packaging, pillow boxes with handles serve a remarkable range of retail and gifting contexts with powerful brand impact.</p></div>
                            </div>
                        </div>
                        <div className="relative flex items-center justify-center py-8">
                            <div className="relative w-full max-w-[480px] rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '1/1' }}>
                                <img src={heroImg} alt="Pillow Boxes With Handle" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-7"><p className="text-white font-bold text-lg leading-snug mb-1">Trusted by 500+ Brands</p><p className="text-white/75 text-sm">Delivering premium packaging across North America</p></div>
                            </div>
                            <div className="absolute top-4 -right-2 lg:-right-6 bg-white rounded-2xl shadow-xl px-5 py-4 border border-slate-100/80 backdrop-blur-sm"><p className="text-2xl font-bold text-primary leading-none">98%</p><p className="text-xs text-slate-400 mt-1 font-medium">Satisfaction Rate</p></div>
                            <div className="absolute bottom-4 -left-2 lg:-left-6 bg-white rounded-2xl shadow-xl px-5 py-4 border border-slate-100/80 backdrop-blur-sm"><p className="text-2xl font-bold text-emerald-500 leading-none">8–10</p><p className="text-xs text-slate-400 mt-1 font-medium">Day Turnaround</p></div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-10 lg:py-12 bg-white overflow-hidden relative">
                <div className="container mx-auto px-[5vw]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="relative group">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-primary/20 shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]">
                                <img src={heroImg} alt="Differentiate Your Pillow Boxes With Handle" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none" />
                            </div>
                            <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-60" />
                            <div className="absolute -z-10 -top-8 -right-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-60" />
                        </div>
                        <div className="space-y-6 lg:pl-10">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">Differentiate Your <span className="text-primary">Pillow Boxes</span> From Others</h2>
                            <p className="text-base text-slate-600 leading-relaxed max-w-xl">Custom printing transforms pillow boxes with handles into complete brand statements. By adding a full-color printed exterior design, a window cutout revealing the product inside, and custom ribbon or twist-paper handles in your brand color, you create a fully integrated retail package that rivals purpose-built rigid gift boxes at a fraction of the cost. Interior printing with contrasting lining paper, tissue, or printed messages creates a layered unboxing experience that strengthens emotional brand connection and encourages social media sharing, extending your packaging's marketing value far beyond the point of sale.</p>
                        </div>
                    </div>
                </div>
            </section>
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
                                    { id: "item-1", question: "How much weight can the die-cut handle support?", answer: "Our standard die-cut handle configuration supports contents up to approximately 500g comfortably. For heavier contents, we recommend upgrading to a ribbon or twisted paper handle, which distributes load across the box body more effectively and can support items up to 1.5kg." },
                                    { id: "item-2", question: "What handle types are available for pillow boxes?", answer: "We offer three handle options: (1) die-cut cardboard handle cut directly from the box arc, (2) satin or grosgrain ribbon handle threaded through punched holes, and (3) twisted paper handle for an artisan eco-friendly aesthetic. All options are fully customizable." },
                                    { id: "item-3", question: "Can I match the ribbon handle color to my brand?", answer: "Absolutely. We source satin and grosgrain ribbons in a comprehensive range of colors and can match to Pantone references for brand-accurate handle colors. Ribbon width options include 6mm, 10mm, 15mm, and 25mm." },
                                    { id: "item-4", question: "Are pillow boxes with handles suitable for heavy products?", answer: "For products under 500g, the die-cut handle works well. For heavier products we recommend using heavier board weights (400+ GSM) combined with a ribbon or paper handle reinforced through metal eyelets for improved durability and carrying comfort." },
                                    { id: "item-5", question: "What is the minimum order for pillow boxes with handles?", answer: "Minimum order quantities start at 100 units. Orders featuring custom ribbon or paper handles may have slightly higher minimum quantities due to the additional assembly steps involved. Contact us for specific pricing based on your configuration." },
                                ].map((faq) => (
                                    <AccordionItem key={faq.id} value={faq.id} className="border border-slate-200 rounded-lg bg-white overflow-hidden data-[state=open]:border-primary data-[state=open]:ring-1 data-[state=open]:ring-primary/20 data-[state=open]:bg-primary/5 transition-all duration-300">
                                        <AccordionTrigger className="px-5 py-3 hover:no-underline [&>svg]:hidden group">
                                            <span className="text-left font-semibold text-foreground text-base">{faq.question}</span>
                                            <div className="shrink-0 ml-4 p-1 rounded-full bg-slate-100 group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-colors duration-200">
                                                <Plus className="h-3 w-3 group-data-[state=open]:hidden" /><Minus className="h-3 w-3 hidden group-data-[state=open]:block" />
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-5 pb-5 pt-0 text-slate-600 leading-relaxed text-sm">{faq.answer}</AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                        <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden">
                            <img src={FAQimage} alt="Pillow Boxes With Handle FAQ" className="absolute inset-0 w-full h-full object-cover" />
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

export default PillowBoxesWithHandle;

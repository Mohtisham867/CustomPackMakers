import galleryExample1 from "@/assets/product-gallery/black-pillow-boxes-1.webp";
import galleryExample2 from "@/assets/product-gallery/black-pillow-boxes-2.webp";
import galleryExample3 from "@/assets/product-gallery/black-pillow-boxes-3.webp";
import galleryExample4 from "@/assets/product-gallery/black-pillow-boxes-4.webp";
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
import heroImg from "@/assets/shape-style/pillow-boxes/black_pillow_boxes.webp";
import FAQimage from "@/assets/FAQ-image.webp";

const productName = "Custom Black Pillow Boxes";
const overviewTitle = "Sophisticated Black Pillow Packaging for Premium Luxury Brands";

const BlackPillowBoxes = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const imageGallery = [
        { src: heroImg, alt: "Black Pillow Boxes - Main View" },
        { src: galleryExample1, alt: "Black pillow boxes design 1" },
        { src: galleryExample2, alt: "Black pillow boxes design 2" },
        { src: galleryExample3, alt: "Black pillow boxes design 3" },
        { src: galleryExample4, alt: "Black pillow boxes design 4" },
    ];

    return (
        <div className="min-h-screen bg-background w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>Custom Black Pillow Boxes | Luxury Gift Packaging | CustomPackMakers</title>
                <meta name="description" content="Order custom black pillow boxes wholesale. Deep matte finish for luxury brands, premium jewelry, and high-end gift packaging. Full-color printing with gold foil options." />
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
                            <BreadcrumbItem><BreadcrumbPage>Black Pillow Boxes</BreadcrumbPage></BreadcrumbItem>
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
                                <span className="text-primary">Custom Black</span> Pillow Boxes
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground leading-loose max-w-2xl catalog-intro">
                                Use black pillow boxes to give small gifts a curved carton with a dark finish. Choose a size with room at both curved ends.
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
                        <p>Our <strong className="text-foreground">custom black pillow boxes</strong> combine the distinctively curved pillow silhouette with a deep, rich black exterior that communicates luxury, exclusivity, and sophisticated taste from the first glance. Manufactured from premium black-dyed SBS cardstock and heavyweight black kraft board available in both deep matte and high-gloss finishes, these boxes offer an ideal foundation for striking metallic foil stamping, white ink printing, and spot UV treatments that create stunning contrast and visual impact. The self-locking arc closure requires no adhesive, enabling clean, fast assembly. Available from 100 units with standard 8–10 day production turnaround.</p>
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
                                            <div className="space-y-1.5"><Label htmlFor="length" className="text-xs font-semibold text-muted-foreground">L (in)</Label><Input id="length" type="number" placeholder="6" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="width" className="text-xs font-semibold text-muted-foreground">W (in)</Label><Input id="width" type="number" placeholder="3" className="h-9 bg-white" /></div>
                                            <div className="space-y-1.5"><Label htmlFor="depth" className="text-xs font-semibold text-muted-foreground">D (in)</Label><Input id="depth" type="number" placeholder="2" className="h-9 bg-white" /></div>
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
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight">Black Pillow Boxes: The Language of Luxury Packaging</h2>
                    <div className="h-[480px] overflow-y-auto border border-gray-200 bg-white rounded-lg shadow-sm p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary [&::-webkit-scrollbar-thumb]:rounded-full">
                        <div className="[&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:first:mt-0 [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-slate-600 [&>p]:mb-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-2 [&>ul>li]:text-[15px] [&>ul>li]:text-slate-600">
                            <p>In the global language of luxury branding, black packaging communicates sophistication, exclusivity, and premium quality more powerfully than almost any other color choice. Custom black pillow boxes leverage this psychological power, combining the distinctively curved pillow silhouette with a deep, rich black surface that projects gravitas and refinement from the first moment of contact. For fine jewelry brands, luxury skincare companies, high-end confectioners, and premium lifestyle brands, black pillow boxes deliver the aspirational visual identity that premium pricing demands.</p>
                            <p>At CustomPackMakers, we produce black pillow boxes using deep-dyed black SBS cardstock and heavyweight black kraft board, each available in deep matte and high-gloss finish options. The matte black finish creates a velvety, tactile surface that absorbs light and communicates understated luxury, while the gloss black finish creates a mirror-like, high-impact visual quality ideal for bold brand statements on premium retail shelves.</p>
                            <h3>Why Black Works So Powerfully in Pillow Box Packaging</h3>
                            <ul>
                                <li><strong>Gold Foil Contrast:</strong> No combination in luxury packaging is more timeless than gold on black. A gold foil-stamped brand name against matte black cardstock creates an immediate visual and tactile luxury signal that resonates across all demographics.</li>
                                <li><strong>White Ink Drama:</strong> White ink printing on black pillow boxes creates a striking, high-contrast graphic quality that makes logos and patterns appear to glow with a subtle luminosity against the dark background.</li>
                                <li><strong>Spot UV on Matte Black:</strong> Applying gloss spot UV varnish to selected elements against a matte black ground creates a sophisticated tactile contrast—visible under angled light—that feels premium without being ostentatious.</li>
                            </ul>
                            <h3>Finishing Treatments That Excel on Black Pillow Boxes</h3>
                            <ul>
                                <li><strong>Gold & Rose Gold Foil Stamping:</strong> The classic luxury treatment that transforms a black pillow box into an immediately recognizable premium product. Available in bright gold, champagne gold, rose gold, and antique bronze.</li>
                                <li><strong>Silver & Holographic Foil:</strong> Modern, fashion-forward silver and holographic foils create a dramatic, contemporary luxury quality on black backgrounds that appeals to younger premium consumers.</li>
                                <li><strong>Soft-Touch Matte Lamination:</strong> The definitive luxury finishing treatment. Soft-touch matte on black creates an almost fabric-like surface quality that communicates high-end fashion brand values through tactile experience alone.</li>
                                <li><strong>Embossing:</strong> Raised logo elements on black surfaces create dramatic three-dimensional quality visible even in very subtle lighting conditions, making brand marks feel permanently impressive.</li>
                            </ul>
                            <h3>Premium Applications for Black Pillow Boxes</h3>
                            <ul>
                                <li>Fine jewelry and luxury watch gifting packaging</li>
                                <li>Premium skincare, fragrance, and cosmetic sets</li>
                                <li>High-end chocolate truffles and luxury confections</li>
                                <li>Exclusive event favors for corporate and VIP functions</li>
                                <li>Limited-edition product launches requiring prestige packaging</li>
                                <li>Men's grooming and fashion accessory gifting</li>
                            </ul>
                            <h3>Wholesale Production & Turnaround</h3>
                            <p>Black pillow boxes are available from a competitive minimum of 100 units, with substantial volume pricing from 1,000 units upward. Our 8–10 business day standard turnaround ensures you can plan seasonal campaigns, product launches, and corporate gifting programs with confidence.</p>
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
                                <div><h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Unique Aesthetic Appeal</h3><p className="text-sm text-slate-500 leading-relaxed">A deep black pillow box with a gold foil-stamped logo creates one of the most powerful luxury statements in retail packaging, instantly communicating exclusivity and premium brand positioning that commands higher perceived value and price tolerance.</p></div>
                            </div>
                            <div className="w-full h-px bg-slate-100" />
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1"><div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300"><svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg></div></div>
                                <div><h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Effortless Self-Locking Design</h3><p className="text-sm text-slate-500 leading-relaxed">The precision die-cut self-locking closure assembles without adhesive in seconds, ensuring the deep black exterior remains pristine and untaped for a flawlessly professional presentation every single time.</p></div>
                            </div>
                            <div className="w-full h-px bg-slate-100" />
                            <div className="flex gap-6 items-start group">
                                <div className="flex-shrink-0 mt-1"><div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300"><svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div></div>
                                <div><h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">Versatile Across Industries</h3><p className="text-sm text-slate-500 leading-relaxed">Black pillow boxes transcend product category boundaries, serving luxury jewelry, premium beauty, high-end confections, exclusive corporate gifts, and limited-edition fashion accessories with equal elegance and impact.</p></div>
                            </div>
                        </div>
                        <div className="relative flex items-center justify-center py-8">
                            <div className="relative w-full max-w-[480px] rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '1/1' }}>
                                <img src={heroImg} alt="Premium Black Pillow Box Packaging" className="w-full h-full object-cover" />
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
                                <img src={heroImg} alt="Differentiate Your Black Pillow Boxes" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none" />
                            </div>
                            <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-60" />
                            <div className="absolute -z-10 -top-8 -right-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-60" />
                        </div>
                        <div className="space-y-6 lg:pl-10">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight">Differentiate Your <span className="text-primary">Pillow Boxes</span> From Others</h2>
                            <p className="text-base text-slate-600 leading-relaxed max-w-xl">Custom printing and window-cutting unlock extraordinary creative possibilities on black pillow boxes. A precision die-cut window covered with clear PET film transforms a black pillow box into a theatrical product display, allowing a piece of jewelry, a truffle, or a beauty product to be seen cradled within a dramatic dark frame. Combine the window with gold foil borders and a soft-touch matte exterior to create packaging that commands retail shelf attention and communicates the highest tier of luxury brand positioning your business can offer.</p>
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
                                    { id: "item-1", question: "What black finishes are available for black pillow boxes?", answer: "We offer two primary black finishes: (1) Soft-Touch Matte Lamination which creates a velvety, anti-fingerprint surface ideal for luxury positioning, and (2) High-Gloss Lamination which delivers a mirror-like, reflective quality for bold, high-impact retail presentations." },
                                    { id: "item-2", question: "Can I print gold or silver text on black pillow boxes?", answer: "Yes. We offer both gold and silver foil stamping on black surfaces, as well as white ink printing for a subtler, yet still striking contrast. Foil stamping provides the most luxurious, high-end result while white ink printing allows for finer detail and more complex artwork." },
                                    { id: "item-3", question: "Do black pillow boxes show fingerprints?", answer: "Glossy black surfaces can show fingerprints more than matte finishes. We strongly recommend soft-touch matte lamination for black pillow boxes in retail environments where boxes will be handled frequently. This finish resists fingerprints and feels premium to the touch." },
                                    { id: "item-4", question: "Can I get a window in a black pillow box?", answer: "Yes. Die-cut windows can be added to black pillow boxes and covered with clear PET film for a dramatic product reveal effect. The contrast of visible product against the dark frame creates a theatrical presentation that reads instantly as luxury." },
                                    { id: "item-5", question: "What is the minimum order for black pillow boxes?", answer: "Our minimum order is 100 units for standard sizes and colors. Black pillow boxes with specialty finishes like foil stamping or soft-touch lamination may have slightly higher minimums due to the additional processing steps required." },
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
                            <img src={FAQimage} alt="Black Pillow Boxes FAQ" className="absolute inset-0 w-full h-full object-cover" />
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

export default BlackPillowBoxes;

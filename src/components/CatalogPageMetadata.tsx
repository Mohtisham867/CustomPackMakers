import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const metadata = {
  "/industries": ["Packaging by Industry", "Browse packaging by industry, from apparel and cosmetics to food, electronics and retail goods."],
  "/industries/jewelry-boxes": ["Custom Jewelry Boxes", "Compare custom boxes, inserts and sleeves for rings, bracelets and other jewelry."],
  "/industries/custom-paper-bags": ["Custom Paper Bags", "Browse paper bags for retail, food, gifts and takeaway orders, including handled and window styles."],
  "/categories/custom-mylar-bags": ["Custom Mylar Bags", "Find pouches with zip closures, clear windows, kraft surfaces and other custom finishes."],
  "/shapes-styles/weed-bags": ["Custom Weed Bags", "Compare packaging bags by capacity, closure and printable surface for your primary pack."],
  "/industries/tea-and-coffee-cups": ["Tea and Coffee Packaging", "Compare coffee cups, sleeves, coffee boxes and tea cartons for retail or takeaway service."],
  "/shapes-styles/stickers-and-labels": ["Custom Stickers and Labels", "Browse stickers and labels by surface, shape and application, from bottle labels to vinyl decals."],
  "/shapes-styles/sleeves-and-trays": ["Packaging Sleeves and Trays", "Explore slide boxes, paper food trays, printed sleeves and inserts that fit your products."],
  "/shapes-styles": ["Packaging Shapes and Styles", "Compare packaging by structure, closure and display style to find a format for your product."],
  "/shapes-styles/hang-tags": ["Custom Hang Tags", "Compare custom tags for apparel, jewelry and gifts, with options for holes, shapes and paper stock."],
  "/shapes-styles/custom-bags": ["Custom Packaging Bags", "Explore paper, kraft and mylar bags with handles, ties, seals and other closures."],
  "/packaging-hub": ["Packaging Hub", "Learn how to measure custom boxes, choose materials and compare printing and finishing options."],
  "/primary-packaging": ["Primary Packaging", "Browse bottles, jars and tubes for fragrances, skincare, candles and other products."],
  "/box-by-materials": ["Custom Packaging by Material", "Compare cardboard, corrugated, kraft, rigid and holographic materials for custom boxes and bags."],
  "/privacy-policy": ["Privacy Policy", "Read the CustomPackMakers privacy policy for details about information collected through the website."],
  "/terms-of-service": ["Terms of Service", "Read the terms that govern your use of the CustomPackMakers website and services."],
} satisfies Record<string, [string, string]>;

export function CatalogPageMetadata() {
  const { pathname } = useLocation();
  const page = metadata[pathname.replace(/\/$/, "").toLowerCase() as keyof typeof metadata];
  if (!page) return null;

  return (
    <Helmet>
      <title>{page[0]} | CustomPackMakers</title>
      <meta name="description" content={page[1]} />
    </Helmet>
  );
}

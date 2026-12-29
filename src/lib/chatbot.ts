import { getCategoryUrl } from "./category-pages";
import { getProductPackaging } from "./product-packaging";
import { products, type Category, type Product } from "./products";
import { hiringApplicationUrl, site, whatsappLink } from "./site";

export type ChatReply = {
  text: string;
  links?: { label: string; href: string }[];
};

const teamLink = {
  label: "Ask the ESCU team",
  href: whatsappLink("Hi ESCU, I have a product enquiry from your website assistant."),
};

function normalize(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
}

function containsPhrase(text: string, phrase: string) {
  return ` ${text} `.includes(` ${normalize(phrase)} `);
}

const shortNames: Record<string, string[]> = {
  "tcca-90": ["tcca"],
  "hand-wash": ["handwash", "hand wash", "shampoo"],
  "liquid-chlorine-pool": ["liquid chlorine", "chlorine"],
  "liquid-chlorine-water": ["liquid chlorine", "chlorine"],
  "crystal-alum": ["alum"],
  "non-ferric-alum": ["alum"],
  "alum-powder": ["alum"],
};

function findProducts(text: string) {
  const matches = products.map((product) => {
    const aliases = [product.name, ...product.alsoKnownAs, ...(shortNames[product.slug] ?? [])];
    const matchedAliases = aliases.filter((alias) => containsPhrase(text, alias));
    const alias = matchedAliases.map(normalize).sort((left, right) => right.length - left.length)[0];
    return { product, alias };
  }).filter(({ alias }) => alias);

  // Keep longer, more specific matches such as "non-ferric alum" ahead of "alum".
  let specificMatches = matches.filter(({ alias }) => !matches.some((other) => other.alias.length > alias.length && containsPhrase(other.alias, alias)));
  const mentionsPool = /\b(pool|pools|swimming)\b/.test(text);
  const mentionsWaterTreatment = containsPhrase(text, "water treatment");
  if (mentionsPool !== mentionsWaterTreatment) {
    const excludedSlug = mentionsPool ? "liquid-chlorine-water" : "liquid-chlorine-pool";
    specificMatches = specificMatches.filter(({ product }) => product.slug !== excludedSlug);
  }
  return specificMatches.map(({ product }) => product);
}

function productLinks(matches: Product[]) {
  return matches.map((product) => ({ label: product.name, href: `/products/${product.slug}` }));
}

function categoryReply(category: Category): ChatReply {
  const names = products.filter((product) => product.category === category).slice(0, 5).map((product) => product.name);
  return {
    text: `Our ${category.toLowerCase()} range includes ${names.join(", ")}. Choose a product or tell the team your application, quantity and delivery town to check the right supply.`,
    links: [{ label: `Browse ${category.toLowerCase()}`, href: getCategoryUrl(category) }, teamLink],
  };
}

export function getChatReply(message: string): ChatReply {
  const text = normalize(message.slice(0, 1000));
  const matches = findProducts(text);
  const links = productLinks(matches);

  if (/\b(mix|mixing|dose|dosage|dosing|dilute|dilution|ratio|safe|safety|spill|swallow|ingest|burn|eyes|skin)\b/.test(text)) {
    return {
      text: "Chemical mixing, dosage and dilution depend on the exact supplied product and your application. Follow the supplied label and SDS, and have your responsible operator confirm the instructions. Keep chemicals separate and never mix chlorine or bleach with acids or other cleaners. For exposure or an active incident, seek urgent local medical or emergency help and use the product's emergency instructions. The ESCU team can help you request the relevant product documents.",
      links: [...links, teamLink],
    };
  }

  if (/\b(job|jobs|hiring|career|careers|vacancy|vacancies|worker|workers|employment|apply)\b/.test(text)) {
    return {
      text: "ESCU is hiring factory workers and delivery workers. Apply on WhatsApp with your name and the role you are interested in. Ask the team about the work location, duties, hours and pay.",
      links: [{ label: "Apply on WhatsApp", href: hiringApplicationUrl }],
    };
  }

  if (/\b(sds|msds|document|documents|certificate|certification|specification|specifications|coa|data sheet)\b/.test(text)) {
    return {
      text: "Send an enquiry identifying the product and its intended use. ESCU provides the relevant SDS and related product documents after enquiry so you can review the proposed supply before confirming your order. Ask the team to confirm any grade, concentration or certification you require.",
      links: [...links, teamLink],
    };
  }

  const contactQuestion = /\b(address|location|located|visit|hours|contact|phone|email|call)\b/.test(text)
    || /\b(where (are|is) (you|escu|the company|the shop)|where to find (you|escu)|opening time|closing time|when (are you|do you) (open|close))\b/.test(text)
    || /^(are you open|are you closed|open|closed)$/.test(text);
  if (contactQuestion) {
    return {
      text: `Customer visits are at ${site.address}. Our hours are ${site.hours}. Call ${site.phone}, WhatsApp ${site.whatsappDisplay} or email ${site.email}. Please call before collecting an order. Our separate registered address is ${site.registeredAddress}.`,
      links: [{ label: "Contact and map", href: "/contact" }, teamLink],
    };
  }

  if (matches.length > 1) {
    return {
      text: `There are several catalogue matches. ${matches.some((product) => product.slug.startsWith("liquid-chlorine")) ? "Is your liquid-chlorine enquiry for a swimming pool or water treatment?" : "Which product or form do you need?"} Check the product pages below or ask the team to confirm the required specification.`,
      links: [...links, teamLink],
    };
  }

  if (matches.length === 1) {
    const product = matches[0];
    const packaging = getProductPackaging(product.slug);
    return {
      text: `${product.description}\n\nListed packs are ${packaging.label}.${packaging.smallerQuantities ? " Smaller quantities are available on request." : ""} For current pricing, stock and delivery, send the team your required quantity, application and delivery town. They will confirm the offered product and quotation.`,
      links: [...links, teamLink],
    };
  }

  if (/\b(price|prices|pricing|cost|rate|rates|quote|quotation|stock|available|availability|order|buy|purchase|bulk|wholesale)\b/.test(text)) {
    return {
      text: "Tell us the product, required quantity, preferred pack size and delivery town. The ESCU team confirms current pricing, stock and delivery for your enquiry. You can request a quote or send your requirements on WhatsApp.",
      links: [{ label: "Request a quote", href: "/quote" }, teamLink],
    };
  }

  if (/\b(deliver|delivery|shipping|freight|pickup|collect|collection)\b/.test(text)) {
    return {
      text: "ESCU handles supply enquiries across Nepal from Kathmandu. Delivery timing and freight are confirmed for your product, quantity and destination. For collection at Banshidhar Marg, call the team before visiting to confirm the order and pickup arrangements.",
      links: [teamLink, { label: "Contact and pickup location", href: "/contact" }],
    };
  }

  if (/\b(pool|pools|swimming)\b/.test(text)) return categoryReply("Swimming Pool Chemicals");
  if (/\b(water|treatment|plant|plants|ro)\b/.test(text)) return categoryReply("Water Treatment Chemicals");
  if (/\b(cleaning|cleaner|cleaners|housekeeping|hygiene|washroom)\b/.test(text)) return categoryReply("Housekeeping & Cleaning Chemicals");

  if (/\b(review|reviews|feedback|rating)\b/.test(text)) {
    return {
      text: "Already ordered from ESCU? Share your honest experience on Google. Your feedback helps our team improve and helps other buyers choose their supplier.",
      links: [{ label: "Write a Google review", href: site.googleReviewUrl }],
    };
  }

  if (/^(find (a )?product|help me find (a )?product)$/.test(text)) {
    return {
      text: "What product are you looking for? Send its name, such as PAC, TCCA or handwash, or tell me what you need to clean or treat. You can also browse the complete catalogue or ask our team for help choosing.",
      links: [{ label: "Browse all products", href: "/products" }, teamLink],
    };
  }

  if (/^(hi|hello|hey|namaste|नमस्ते)( escu| bot| there)?$/.test(text)) {
    return {
      text: "Namaste! I’m ESCU’s automated catalogue assistant. What can I help you find today? Ask about a product, pack sizes, delivery or job openings.",
      links: [{ label: "Browse all products", href: "/products" }, teamLink],
    };
  }

  return {
    text: "I’m ESCU’s automated catalogue assistant. Ask me about a product, pack sizes, delivery, product documents or job openings. For a recommendation or a question I cannot answer, our team can help on WhatsApp.",
    links: [{ label: "Browse all products", href: "/products" }, teamLink],
  };
}

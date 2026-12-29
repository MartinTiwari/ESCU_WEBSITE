import { getCategoryUrl } from "./category-pages";
import { getProductPackaging } from "./product-packaging";
import { products, type Category, type Product } from "./products";
import { hiringApplicationUrl, site, whatsappLink } from "./site";

export type ChatReply = {
  text: string;
  links?: { label: string; href: string }[];
  context?: string;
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

export function getChatReply(message: string, previousMessage?: string): ChatReply {
  const text = normalize(message.slice(0, 1000));
  const matchesPhrase = (phrases: string[]) => phrases.some((phrase) => containsPhrase(text, phrase));
  const priceQuestion = /\b(price|prices|pricing|cost|rate|rates|quote|quotation|stock|available|availability|order|buy|purchase|bulk|wholesale)\b/.test(text)
    || matchesPhrase(["मूल्य", "दाम", "भाउ", "कति पर्छ", "kati parcha"]);
  const packagingQuestion = /\b(pack|packs|packaging|size|sizes|weight|drum|drums|bag|bags|quantity|quantities)\b/.test(text)
    || matchesPhrase(["प्याक", "प्याकिङ", "साइज", "तौल", "ड्रम", "बोरा"]);
  const documentQuestion = /\b(sds|msds|document|documents|certificate|certification|specification|specifications|coa|data sheet)\b/.test(text);
  const deliveryQuestion = /\b(deliver|delivery|shipping|freight|pickup|collect|collection)\b/.test(text)
    || matchesPhrase(["डेलिभरी", "ढुवानी", "पठाउनु", "delivery huncha"]);
  const jobQuestion = /\b(job|jobs|hiring|career|careers|vacancy|vacancies|worker|workers|employment|apply)\b/.test(text)
    || matchesPhrase(["जागिर", "रोजगारी", "कामदार", "काम चाहियो", "काम चाहिन्छ"]);
  const contactQuestion = /\b(address|location|located|visit|hours|contact|phone|email|call)\b/.test(text)
    || /\b(where (are|is) (you|escu|the company|the shop)|where to find (you|escu)|opening time|closing time|when (are you|do you) (open|close))\b/.test(text)
    || /^(are you open|are you closed|open|closed)$/.test(text)
    || matchesPhrase(["कहाँ", "ठेगाना", "सम्पर्क", "फोन", "खुल्ने समय", "kata cha"]);
  let matches = findProducts(text);

  // Only explicit, short follow-ups inherit a product from the preceding query.
  // A new topic such as a location or job question starts its own answer.
  const followupWords = /^(what|s|is|are|the|its|it|this|that|for|of|and|please|can|you|share|send|tell|me|a|any|request|get|about|current|available|availability|stock|price|prices|pricing|cost|rate|rates|quote|quotation|pack|packs|packaging|size|sizes|weight|drum|drums|bag|bags|quantity|quantities|sds|msds|document|documents|certificate|certification|specification|specifications|coa|data|sheet)$/;
  const detailFollowup = text.split(" ").every((word) => followupWords.test(word))
    || /^(मूल्य|दाम|भाउ|कति पर्छ|kati parcha|प्याक|प्याकिङ|साइज|तौल|ड्रम|बोरा)$/.test(text);
  const deliveryFollowup = /^(?:(?:do you|can you|what about|and) )?(?:deliver|delivery|shipping|freight|pickup|collection)(?: available| possible)?(?: to [\p{L}\p{M} ]+)?$/u.test(text)
    || /^(डेलिभरी|ढुवानी|पठाउनु|delivery huncha)$/.test(text);
  const shortFollowup = text.split(" ").length <= 8 && !jobQuestion && !contactQuestion
    && (((priceQuestion || packagingQuestion || documentQuestion) && detailFollowup) || (deliveryQuestion && deliveryFollowup));
  const chlorineChoice = /^(for )?(the )?(swimming pool|pool|water treatment|water)$/.test(text);
  if (matches.length === 0 && previousMessage && (shortFollowup || chlorineChoice)) {
    const previousProducts = findProducts(normalize(previousMessage.slice(0, 1000)));
    if (chlorineChoice) {
      const slug = text.includes("pool") ? "liquid-chlorine-pool" : "liquid-chlorine-water";
      matches = previousProducts.filter((product) => product.slug === slug);
    } else {
      matches = previousProducts;
    }
  }
  const links = productLinks(matches);
  const productNames = matches.map((product) => product.name).join(" or ");

  if (/\b(mix|mixing|dose|dosage|dosing|dilute|dilution|ratio|safe|safety|spill|swallow|ingest|burn|eyes|skin)\b/.test(text)) {
    return {
      text: "Follow the supplied label and SDS for mixing, dosage and dilution, and have your responsible operator confirm the instructions for your application. Never mix chlorine or bleach with acids or other cleaners. For exposure or an active incident, seek urgent local medical or emergency help and follow the product's emergency instructions.",
      links: [...links, teamLink],
      context: productNames || undefined,
    };
  }

  if (jobQuestion) {
    return {
      text: "ESCU is hiring factory workers and delivery workers. Apply on WhatsApp with your name and the role you are interested in. Ask the team about the work location, duties, hours and pay.",
      links: [{ label: "Apply on WhatsApp", href: hiringApplicationUrl }],
    };
  }

  if (documentQuestion) {
    return {
      text: `ESCU provides the relevant SDS and related product documents after enquiry${productNames ? ` for ${productNames}` : ""}. Send the product and intended use to the team so you can review the proposed supply before confirming an order. Ask them to confirm any required grade or certification.`,
      links: [...links, teamLink],
      context: productNames || undefined,
    };
  }

  if (contactQuestion && !(matches.length > 0 && containsPhrase(text, "कहाँ"))) {
    return {
      text: `Visit us at ${site.address}. Hours are ${site.hours}. Call ${site.phone} or WhatsApp ${site.whatsappDisplay}.${/\bemail\b/.test(text) ? ` Email ${site.email}.` : ""} Please call before collecting an order.`,
      links: [{ label: "Contact and map", href: "/contact" }, teamLink],
    };
  }

  if (deliveryQuestion) {
    return {
      text: `ESCU handles supply enquiries across Nepal from Kathmandu${productNames ? `, including ${productNames}` : ""}. Send your quantity and delivery town for confirmed freight and timing. For collection at Banshidhar Marg, call before visiting to confirm your order.`,
      links: [...links, teamLink, { label: "Contact and pickup location", href: "/contact" }],
      context: productNames || undefined,
    };
  }

  if (matches.length > 1) {
    return {
      text: `There are several catalogue matches. ${matches.some((product) => product.slug.startsWith("liquid-chlorine")) ? "Is your liquid-chlorine enquiry for a swimming pool or water treatment?" : "Which product or form do you need?"} Check the product pages below or ask the team to confirm the required specification.`,
      links: [...links, teamLink],
      context: productNames,
    };
  }

  if (matches.length === 1) {
    const product = matches[0];
    const packaging = getProductPackaging(product.slug);
    const packs = `${product.name} comes in ${packaging.label}.${packaging.smallerQuantities ? " Smaller quantities are available on request." : ""}`;
    const quote = "Send your required quantity and delivery town to the team for current pricing and stock.";
    return {
      text: packagingQuestion ? `${packs}${priceQuestion ? ` ${quote}` : ""}` : priceQuestion ? `${quote} ${packs}` : `${product.description}\n\n${packs} ${quote}`,
      links: [...links, teamLink],
      context: product.name,
    };
  }

  if (priceQuestion) {
    return {
      text: "Tell us the product, required quantity, preferred pack size and delivery town. The ESCU team confirms current pricing, stock and delivery for your enquiry. You can request a quote or send your requirements on WhatsApp.",
      links: [{ label: "Request a quote", href: "/quote" }, teamLink],
    };
  }

  if (packagingQuestion) {
    return {
      text: "Which product do you need pack sizes for? Send its name, such as PAC, TCCA or handwash. Listed weights are in kg. Our team can confirm the supply format for your order.",
      links: [{ label: "Browse all products", href: "/products" }, teamLink],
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

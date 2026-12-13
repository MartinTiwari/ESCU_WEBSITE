import { getProductBySlug } from "./products";
import { getProductEditorial } from "./product-editorial";
import { getProductPackaging } from "./product-packaging";

export interface ProductBuyingContent {
  title: string;
  description: string;
  nepaliName?: string;
  questions: { question: string; answer: string }[];
}

// Focused buying information for products with relevant search demand.
// Specifications and prices must be confirmed by the team, not inferred here.
const productBuyingContent: Partial<Record<string, ProductBuyingContent>> = {
  "bleaching-powder": {
    title: "Bleaching Powder Price & Supply in Nepal",
    description:
      `Bleaching powder in ${getProductPackaging("bleaching-powder").label} for water-disinfection enquiries. Request pricing from ESCU in Kathmandu, Nepal; confirm grade and suitability.`,
    nepaliName: "ब्लिचिङ पाउडर",
    questions: [
      {
        question: "What is the price of bleaching powder in Nepal?",
        answer:
          `ESCU lists bleaching powder in ${getProductPackaging("bleaching-powder").label} and quotes prices for each order. Send the number of bags or total kg, required grade and delivery town. Ask the quotation to identify the supplied specification and delivery charges so you can compare the complete order rather than an unsupported online price.`,
      },
      {
        question: "What should I confirm before buying bleaching powder for water treatment?",
        answer:
          "Tell the team whether the powder is for a water supply, storage tank or another treatment application. Confirm the product grade, available chlorine specification and suitability for that use, and request the specification sheet before ordering.",
      },
    ],
  },
  "floor-cleaner": {
    title: "Floor Cleaner Supplier in Kathmandu, Nepal",
    description:
      `Floor cleaner in ${getProductPackaging("floor-cleaner").label} for commercial housekeeping. Request pricing from ESCU in Kathmandu, Nepal; smaller quantities on request.`,
    questions: [
      {
        question: "Can I order floor cleaner in bulk for a hotel or commercial building?",
        answer:
          "Request a quotation with the quantity you need and your delivery location. The team can confirm the available pack sizes and current floor cleaner price for your housekeeping order.",
      },
      {
        question: "How do I choose floor cleaner for tile, marble or vinyl?",
        answer:
          "Share the floor material, finish and cleaning method, including whether you use a mop or machine. Confirm the offered formulation, suitability and product instructions for your specific flooring before ordering; a general floor-cleaner name does not establish compatibility.",
      },
    ],
  },
  "hcl-acid": {
    title: "Hydrochloric Acid (HCL) Price & Supply in Nepal",
    description:
      `HCL acid in ${getProductPackaging("hcl-acid").label} for descaling and pH-control enquiries. Request pricing from ESCU in Kathmandu, Nepal; confirm concentration and suitability.`,
    questions: [
      {
        question: "How can I get a hydrochloric acid price in Nepal?",
        answer:
          "Ask ESCU for an HCL acid quotation with your required quantity, concentration and delivery location. Prices are quoted for the order; this page does not publish a fixed rate.",
      },
      {
        question: "What details are needed when ordering HCL acid for descaling?",
        answer:
          "Describe the equipment, its materials and the maintenance task. For pH reduction or resin regeneration, name the treatment process instead. Confirm the concentration, grade and application suitability with the team and request the specification sheet.",
      },
    ],
  },
  "caustic-soda-flakes": {
    title: "Caustic Soda Flakes Price & Supply in Nepal",
    description:
      `Caustic soda flakes in ${getProductPackaging("caustic-soda-flakes").label} for treatment and industrial-cleaning enquiries. Request pricing from ESCU in Kathmandu, Nepal; confirm the required grade.`,
    questions: [
      {
        question: "What is the price of caustic soda flakes in Nepal?",
        answer:
          `The listed pack is ${getProductPackaging("caustic-soda-flakes").label}. Request a quotation for sodium hydroxide flakes with the bag count or total kg, required grade and delivery location. For repeat procurement, include the approved specification or existing label so the team can quote against the same requirement. No fixed price or current stock level is published here.`,
      },
      {
        question: "Are caustic soda flakes the form I need for my process?",
        answer:
          "This product is sodium hydroxide in flake form. State whether you need it for pH adjustment, effluent neutralisation or industrial cleaning, and confirm the required grade and specification for your process before ordering.",
      },
    ],
  },
  "liquid-chlorine-water": {
    title: "Liquid Chlorine for Water Treatment in Nepal",
    description:
      `Liquid chlorine in ${getProductPackaging("liquid-chlorine-water").label} for water and tank disinfection enquiries. Request pricing from ESCU in Kathmandu, Nepal; confirm concentration and suitability.`,
    questions: [
      {
        question: "How do I request a price for liquid chlorine for water treatment?",
        answer:
          "Send the quantity required, delivery location and whether the order is for a water supply or storage tank. ESCU quotes on request and will confirm available pack sizes and the supplied concentration.",
      },
      {
        question: "Is this liquid chlorine suitable for my water treatment system?",
        answer:
          "This listing is sodium hypochlorite solution for water and tank disinfection. Describe your system and intended use so the team can confirm the grade, concentration and product specification. For swimming pool orders, use the separate pool liquid chlorine listing.",
      },
    ],
  },
  "liquid-chlorine-pool": {
    title: "Liquid Chlorine for Swimming Pools in Nepal",
    description:
      `Liquid pool chlorine in ${getProductPackaging("liquid-chlorine-pool").label} for swimming-pool treatment enquiries. Request pricing from ESCU in Kathmandu, Nepal; confirm concentration and suitability.`,
    questions: [
      {
        question: "Can I get a quotation for regular pool chlorine supply?",
        answer:
          "Share your required quantity, ordering frequency and delivery location to request a liquid pool chlorine quotation. The team can confirm current pricing, available packaging and supply arrangements.",
      },
      {
        question: "What should I check before buying liquid chlorine for a swimming pool?",
        answer:
          "Confirm the sodium hypochlorite concentration and product specification against your pool's treatment requirements. Tell the team about your pool and dosing equipment before ordering. Water supply and tank orders have a separate liquid chlorine listing.",
      },
    ],
  },
  "ceramic-cleaner": {
    title: "Ceramic Cleaner Supplier & Bulk Quotes in Nepal",
    description: `Ceramic cleaner in ${getProductPackaging("ceramic-cleaner").label} from ESCU in Kathmandu. Smaller quantities on request; confirm tile compatibility and delivery.`,
    questions: [
      { question: "How do I get a ceramic-cleaner price in Kathmandu?", answer: "Send your preferred drum size, total kg, delivery town and the tile-cleaning task. Mention whether this is routine housekeeping or a particular deposit-removal enquiry. ESCU confirms the offered formulation, current quotation and delivery arrangements before an order is agreed; a catalogue listing is not a live-stock guarantee." },
      { question: "What should I include when replacing our existing ceramic cleaner?", answer: "Share the current product label or purchasing specification, the tile finish and the cleaning method used by staff. Ask the quotation to identify the proposed replacement and its instructions for review. A matching product name does not establish matching chemistry, compatibility or dilution." },
    ],
  },
  "glass-cleaner": {
    title: "Glass Cleaner Supplier & Bulk Quotes in Nepal",
    description: `Glass cleaner in ${getProductPackaging("glass-cleaner").label} for window and mirror cleaning enquiries. Request ESCU pricing in Kathmandu; smaller quantities on request.`,
    questions: [
      { question: "How can I request a bulk glass-cleaner price in Nepal?", answer: "State the drum size, total quantity and delivery location, then describe the windows, mirrors or partitions to be cleaned. Include any formulation or fragrance requirement in your purchasing brief. ESCU confirms the offered product, availability and quotation for your order rather than publishing a fixed online rate." },
      { question: "Can one enquiry cover glass cleaner for several hotel or office locations?", answer: "Yes. List the quantity and receiving location for each site and say whether you need one collection or separate deliveries. Include any different coatings or cleaning arrangements at the sites. The team can then confirm the proposed product and delivery options for the complete requirement without assuming identical surfaces at every location." },
    ],
  },
  "multi-cleaner-liquid": {
    title: "Multi Cleaner Liquid Supplier in Nepal | Bulk Quotes",
    description: `Multi Cleaner Liquid in ${getProductPackaging("multi-cleaner-liquid").label} for housekeeping enquiries. Ask ESCU in Kathmandu for pricing; smaller quantities on request.`,
    questions: [
      { question: "How do I get a Multi Cleaner Liquid quotation in Nepal?", answer: "Send the preferred drum size, total kg, delivery location and a short list of cleaning tasks. Identify the surface materials and any purchasing restrictions. ESCU confirms the proposed formulation, current price and delivery arrangements for the order; the general product name does not establish a universal cleaning specification." },
      { question: "What should a repeat Multi Cleaner Liquid order identify?", answer: "Include the previous product label or invoice reference, the quantity needed and any changes to the surfaces or cleaning equipment. Ask for the offered product to be identified on the quotation. Repeat purchasing should still confirm current availability and instructions rather than treating every general-purpose cleaner as an equivalent refill." },
    ],
  },
  "copper-sulphate": {
    title: "Copper Sulphate Supplier & Price Quotation in Nepal",
    description: `Copper sulphate in ${getProductPackaging("copper-sulphate").label} from ESCU in Kathmandu. Request a quotation with the required grade, application and delivery location.`,
    questions: [
      { question: "How can I get a copper-sulphate price in Nepal?", answer: `Request a quotation with the number of ${getProductPackaging("copper-sulphate").label}, required specification and delivery town. Identify the intended water system and its approved purchasing requirement. ESCU confirms the offered material, current availability and delivery terms; no fixed price, concentration or treatment dose is published here.` },
      { question: "What should I compare between copper-sulphate quotations?", answer: "Compare the exact product identification, documented grade, total quantity, packaging and delivered cost against your approved specification. Ask for relevant product documents after enquiry before accepting a replacement. A blue appearance, a trade synonym or a lower bag price is not evidence that two supplied materials meet the same requirement." },
    ],
  },
  "soda-ash-powder": {
    title: "Soda Ash Powder Supplier & Price Quotation in Nepal",
    description: `Soda ash powder in ${getProductPackaging("soda-ash-powder").label} from ESCU in Kathmandu. Request pricing for sodium carbonate and confirm grade and delivery.`,
    questions: [
      { question: "How do I request the price of soda ash powder in Nepal?", answer: `Choose from the listed ${getProductPackaging("soda-ash-powder").label} and send the bag count or total kg, required specification and delivery town. Identify sodium carbonate on the enquiry so it is not confused with another pool-treatment chemical. ESCU confirms the offered grade, availability and quotation for the actual order.` },
      { question: "Does this listing confirm light or dense soda ash?", answer: "No. The catalogue identifies Soda Ash Powder as sodium carbonate and lists confirmed pack sizes; it does not establish a light or dense grade. If your process or procurement specification requires a particular grade or physical form, state that requirement and have the offered product documents reviewed before ordering." },
    ],
  },
  "wax-fuel": {
    title: "Wax Fuel Supplier in Nepal | Buffet Fuel Quotes",
    description: "Wax fuel in tins for compatible buffet and catering warmers. Request pricing from ESCU in Kathmandu; confirm tin weight, dimensions, instructions and delivery.",
    questions: [
      { question: "How can I request a wax-fuel price for our catering business?", answer: "Send the number of tins needed, your warmer details, event date and delivery location. Wax Fuel is listed in tins, with the tin weight confirmed on enquiry. Ask the quotation to identify the actual container and any outer-pack quantity so prices are compared for the same supply format." },
      { question: "Can a wax-fuel quotation confirm supply before a scheduled event?", answer: "Include the date you need the fuel on site and whether you plan to collect it or request delivery. Ask the team to confirm availability, the proposed receiving date and the supplied product instructions before committing the order. The catalogue does not promise immediate stock, a fixed lead time or a particular burn duration." },
    ],
  },
  antiscalant: {
    title: "RO Antiscalant Supplier in Kathmandu, Nepal",
    description:
      `RO antiscalant in ${getProductPackaging("antiscalant").label} from ESCU in Kathmandu, Nepal. Share your feed-water report and system details to request pricing and check compatibility.`,
    questions: [
      {
        question: "What information is needed for an RO antiscalant quotation?",
        answer:
          "Send your required quantity and delivery location together with the RO system details and feed water analysis. The team can confirm the appropriate product and current price; this page does not publish a fixed antiscalant rate.",
      },
      {
        question: "How do I confirm which antiscalant suits my RO system?",
        answer:
          "Antiscalant selection depends on the feed water and system recovery rate. Share the water report, recovery rate and membrane requirements with the team to confirm product compatibility and obtain the specification sheet before ordering.",
      },
    ],
  },
};

export function getProductBuyingContent(slug: string) {
  const product = getProductBySlug(slug);
  if (!product) return undefined;
  const editorial = getProductEditorial(slug);
  const packaging = getProductPackaging(slug);
  const existing = productBuyingContent[slug];
  const seenQuestions = new Set<string>();
  const targetedMetadata: Record<string, { title: string; description: string }> = {
    "pac-powder": {
      title: "PAC Powder Supplier in Nepal | Poly Aluminium Chloride",
      description: `PAC powder (Poly Aluminium Chloride) in ${packaging.label} for water clarification. Request pricing from ESCU in Kathmandu, Nepal; confirm the required grade.`,
    },
    "tcca-90": {
      title: "TCCA Supplier & Price Quotation in Nepal",
      description: `TCCA pool chlorine in ${packaging.label} from ESCU in Kathmandu, Nepal. Request a quotation and confirm product form, specification and delivery for your pool.`,
    },
  };
  return {
    title: targetedMetadata[slug]?.title ?? existing?.title ?? `${product.name} Supplier in Kathmandu, Nepal`,
    description: targetedMetadata[slug]?.description ?? existing?.description ?? `${product.name} for ${product.useCase.toLowerCase()}. Packs: ${packaging.label}. Request wholesale pricing and delivery details from ESCU in Kathmandu, Nepal.`,
    nepaliName: existing?.nepaliName,
    questions: [
      {
        question: `How can I order ${product.name} from ESCU?`,
        answer: `Pack sizes: ${packaging.label}.${packaging.smallerQuantities ? " Smaller quantities are available on request." : ""} Send the product name, intended application, required quantity and delivery town. Include any purchasing specification or existing product label. ESCU confirms the offered product, current quotation and delivery arrangements before the order is agreed; this page does not guarantee live stock.`,
      },
      {
        question: `When will I receive the SDS and documents for ${product.name}?`,
        answer: `Send an enquiry identifying the required product and application. ESCU provides the relevant SDS and related product documents after enquiry so your purchasing or operating team can review them. Tell us which documents your procedure requires; no unverified certification or product-specific numerical dose is implied by this catalogue page.`,
      },
      ...(existing?.questions ?? []),
      ...editorial.questions,
    ].filter(({ question }) => {
      const key = question.trim().replace(/\s+/g, " ").toLocaleLowerCase();
      if (seenQuestions.has(key)) return false;
      seenQuestions.add(key);
      return true;
    }).slice(0, 6),
  } satisfies ProductBuyingContent;
}

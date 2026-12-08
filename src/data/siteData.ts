// Brand logo & generated architectural / studio interior photography
import mainLogoImg from '../assets/images/main-logo.png';
import heroKitchenImg from '../assets/images/hero_bespoke_kitchen_1796206469246.jpg';
import heroBedroomImg from '../assets/images/hero_fitted_bedroom_1796206470360.jpg';
import heroWardrobeImg from '../assets/images/hero_walkin_wardrobe_1796206470366.jpg';
import heroMediaWallImg from '../assets/images/hero_media_wall_1796206471669.jpg';
import craftKitchenImg from '../assets/images/showcase_kitchen_craft_1796206471071.jpg';
import craftWardrobeImg from '../assets/images/showcase_wardrobe_joinery_1796206473813.jpg';
import mediaWallFireplaceImg from '../assets/images/gallery_media_wall_fireplace_1796217209389.jpg';
import mediaWallBookcaseImg from '../assets/images/gallery_media_wall_bookcase_1796217209997.jpg';
import bedroomLinenImg from '../assets/images/gallery_bedroom_alcove_linen_1796217211355.jpg';
import bedroomLoftEavesImg from '../assets/images/gallery_bedroom_loft_eaves_1796217210647.jpg';
import wardrobeDressingImg from '../assets/images/gallery_wardrobe_walkin_dressing_1796217212162.jpg';
import kitchenPantryImg from '../assets/images/gallery_kitchen_corner_pantry_1796217211210.jpg';

// User-supplied real product & installation photographs in /assets/images/
import assetAboutImg from '../../assets/images/about.jpg';
import assetImage1 from '../../assets/images/image1.jpg';
import assetImage2 from '../../assets/images/image2.jpg';
import assetImage3 from '../../assets/images/image3.jpg';
import assetImage7 from '../../assets/images/image7.jpg';
import assetImage8 from '../../assets/images/image8.jpg';
import assetImage9 from '../../assets/images/image9.jpg';
import assetImage10 from '../../assets/images/image10.jpg';
import assetImage11 from '../../assets/images/image11.jpg';
import assetImage12 from '../../assets/images/image12.jpg';
import assetImage13 from '../../assets/images/image13.jpg';
import assetImage15 from '../../assets/images/image15.jpg';
import assetPortfolio4 from '../../assets/images/portfolio4.jpg';
import assetPortfolio5 from '../../assets/images/portfolio5.jpg';
import assetPortfolio6 from '../../assets/images/portfolio6.jpg';
import assetBedroom1 from '../../assets/images/bedroom1.jpg';
import assetBedroom2 from '../../assets/images/bedroom2.jpg';
import assetBedroom3 from '../../assets/images/bedroom3.jpg';
import assetBedroom4 from '../../assets/images/bedroom4.jpg';
import assetBedroom5 from '../../assets/images/bedroom5.jpg';
import assetKitchenAnthracite from '../../assets/images/kitchen-anthracite-handleless.jpg';
import assetKitchenTaupeVaulted from '../../assets/images/kitchen-taupe-vaulted.jpg';
import assetKitchenSageShaker from '../../assets/images/kitchen-sage-shaker.jpg';
import assetKitchenSageShakerAlt from '../../assets/images/kitchen-sage-shaker-alt.jpg';
import assetKitchenGreyUtility from '../../assets/images/kitchen-grey-utility-run.jpg';
import assetKitchenConcreteL from '../../assets/images/kitchen-concrete-lshape.jpg';
import assetBedroomCreamBridge from '../../assets/images/bedroom-cream-corner-bridge.jpg';
import assetBedroomCreamNeutral from '../../assets/images/bedroom-cream-corner-neutral.jpg';
import assetWardrobeDressingTv from '../../assets/images/wardrobe-open-dressing-tv.jpg';
import assetWardrobeThreeBay from '../../assets/images/wardrobe-three-bay-drawers.jpg';
import assetMediaWallSlattedVitrine from '../../assets/images/media-wall-slatted-vitrine.jpg';
import assetAzaBirminghamPoster from '../../assets/images/aza-birmingham-showcase.jpg';

// Real installation video walkthroughs in /assets/videos/ (video10 mid-install plaster excluded from public portfolio)
import video2Url from '../../assets/videos/video2.mp4';
import video3Url from '../../assets/videos/video3.mp4';
import video4Url from '../../assets/videos/video4.mp4';
import video5Url from '../../assets/videos/video5.mp4';
import video6Url from '../../assets/videos/video6.mp4';
import video7Url from '../../assets/videos/video7.mp4';
import video8Url from '../../assets/videos/video8.mp4';
import video9Url from '../../assets/videos/video9.mp4';
import video11Url from '../../assets/videos/video11.mp4';
import video12Url from '../../assets/videos/video12.mp4';
import video13Url from '../../assets/videos/video13.mp4';
import video14Url from '../../assets/videos/video14.mp4';

import type {
  BrandInstallationRoute,
  FaqItem,
  HeroSlide,
  PageRoute,
  PageSEO,
  ProductGalleryItem,
  ProjectCaseStudy,
  ProjectShowcaseItem,
  ServiceDetail,
  VideoShowcaseItem,
} from '../types';

export const BRAND_NAME = 'AZA Kitchens & Bedrooms';
export const MAIN_LOGO_IMG = mainLogoImg;

export const CONTACT_INFO = {
  heading: 'Connect.',
  intro: "We're based in Birmingham and serve clients across the Midlands. Reach out for a consultation.",
  studioLabel: 'Birmingham Studio',
  studioLocation: 'Birmingham',
  serviceArea: 'Birmingham & across the Midlands',
  directContactLabel: 'Direct Contact',
  phoneDisplay: '07883 758995',
  phoneHref: 'tel:+447883758995',
  emailLabel: 'Email',
  email: 'Info@azakitchens.uk',
  emailHref: 'mailto:Info@azakitchens.uk',
  whatsappUrl: 'https://api.whatsapp.com/send/?phone=447883758995&text&type=phone_number&app_absent=0',
};

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/abuzaid_2222/reels/',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://web.facebook.com/profile.php?id=61575408584038',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@aza_kitchen.bedroom',
  },
] as const;

export const STUDIO_IMAGES = {
  installationCraft: assetAboutImg,
  kitchenEditorial: craftKitchenImg,
  kitchenPantry: kitchenPantryImg,
  wardrobeEditorial: craftWardrobeImg,
  bedroomInteriorOpen: assetBedroom4,
  wardrobeWalnutDetail: wardrobeDressingImg,
  commercialJoinery: assetImage15,
  birminghamPoster: assetAzaBirminghamPoster,
};

export const KITCHEN_MEDIA = {
  heroOakKitchen: heroKitchenImg,
  craftReedDresser: craftKitchenImg,
  pocketPantry: kitchenPantryImg,
  installationAbout: assetAboutImg,
  cashmereUShape: assetImage1,
  graphiteGlossGalley: assetImage2,
  stoneShakerLarder: assetImage3,
  ivoryTimberPeninsula: assetImage7,
  whiteGlossOakIsland: assetImage8,
  lightGreyTwinOvens: assetImage9,
  compactWhiteTimber: assetImage10,
  doveGreyGlazed: assetImage11,
  greyShakerPendant: assetImage12,
  utilityOpenShelving: assetImage13,
  matteSlateBlue: assetPortfolio4,
  concreteTextured: assetPortfolio5,
  pebbleGlossSubway: assetPortfolio6,
  anthraciteHandleless: assetKitchenAnthracite,
  taupeVaulted: assetKitchenTaupeVaulted,
  sageShaker: assetKitchenSageShaker,
  greyUtilityRun: assetKitchenGreyUtility,
  concreteLShape: assetKitchenConcreteL,
};

export const HOME_FEATURED_PRODUCTS: (ProductGalleryItem & { route: PageRoute })[] = [
  {
    id: 'home-prod-kitchen-shaker',
    title: 'Cashmere Shaker & Tall Larder Kitchen',
    styleTag: 'Kitchens · Shaker Cabinetry',
    filterGroup: 'Kitchens',
    finishSummary: 'Warm Cashmere Matte · Herringbone Splashback · Black Hardware',
    description:
      'Full-height larder towers alongside deep pan drawers, an angled black extractor, and natural timber-tone flooring.',
    image: assetImage3,
    imageAlt: 'Cashmere shaker fitted kitchen with tall larder cupboards and herringbone tile splashback',
    route: '/kitchens',
  },
  {
    id: 'home-prod-kitchen-pantry',
    title: 'Pocket-Door Breakfast & Coffee Pantry',
    styleTag: 'Kitchens · Internal Joinery',
    filterGroup: 'Kitchens',
    finishSummary: 'Cream Shaker Exterior · Warm Oak Interior · Honed Marble Shelf',
    description:
      'Tall twin pocket doors opening to reveal illuminated oak spice racks, deep storage drawers, and a dedicated espresso zone.',
    image: kitchenPantryImg,
    imageAlt: 'Open pocket-door breakfast pantry cupboard with oak drawers and spice shelves',
    route: '/kitchens',
  },
  {
    id: 'home-prod-kitchen-oak-island',
    title: 'White Gloss & Butcher-Block Island Kitchen',
    styleTag: 'Kitchens · Island Layout',
    filterGroup: 'Kitchens',
    finishSummary: 'High-Gloss White · Solid Timber Island · Stainless Appliances',
    description:
      'Bright reflective cabinetry contrasted with dark perimeter surfaces and a generous solid-wood preparation island.',
    image: assetImage8,
    imageAlt: 'White gloss U-shaped fitted kitchen centred around a natural wood butcher-block island',
    route: '/kitchens',
  },
  {
    id: 'home-prod-kitchen-slate',
    title: 'Matte Slate Blue & Marble-Veined Run',
    styleTag: 'Kitchens · Contemporary Matte',
    filterGroup: 'Kitchens',
    finishSummary: 'Matte Slate Blue · Marble-Veined Worktop · 5-Burner Hob',
    description:
      'Muted slate blue doors paired with brushed bar pulls, a curved glass cooker hood, and bright marble-effect surfaces.',
    image: assetPortfolio4,
    imageAlt: 'Matte slate blue fitted kitchen cabinets with marble-veined countertop and gas hob',
    route: '/kitchens',
  },
  {
    id: 'home-prod-bedroom-bridging',
    title: 'Over-Bed Bridging & Flanking Robes',
    styleTag: 'Bedrooms · Matte Graphite',
    filterGroup: 'Bedrooms',
    finishSummary: 'Smooth Matte Grey · Overhead Lockers · Flush Slab Doors',
    description:
      'Floor-to-ceiling flanking wardrobes linked by high-level bridging cupboards to frame a double bed alcove cleanly.',
    image: assetBedroom3,
    imageAlt: 'Matte grey over-bed bridging wardrobe system with flanking floor-to-ceiling cupboards',
    route: '/bedrooms',
  },
  {
    id: 'home-prod-bedroom-loft',
    title: 'Angled Loft-Eaves Fitted Wardrobes',
    styleTag: 'Bedrooms · Sloped Ceilings',
    filterGroup: 'Bedrooms',
    finishSummary: 'Cashmere Matte · Pitched Ceiling Scribe · Brushed Brass Pulls',
    description:
      'Custom-angled door frames scribed tightly along attic roof slopes so low eaves walls deliver full-height storage.',
    image: bedroomLoftEavesImg,
    imageAlt: 'Attic loft bedroom with cashmere matte wardrobes angled to match the sloped ceiling',
    route: '/bedrooms',
  },
  {
    id: 'home-prod-wardrobe-mirrored',
    title: 'Charcoal & Mirrored Sliding Wardrobe',
    styleTag: 'Wardrobes · Sliding System',
    filterGroup: 'Wardrobes',
    finishSummary: 'Matte Charcoal Frame · Central Full Mirror · Compact Footprint',
    description:
      'Full-height sliding door system combining matte charcoal panels and a central mirror to save floor space in bedrooms.',
    image: assetBedroom1,
    imageAlt: 'Charcoal sliding bedroom wardrobe with central mirrored door beside a bed',
    route: '/wardrobes',
  },
  {
    id: 'home-prod-wardrobe-walnut',
    title: 'Walnut Pull-Out Trays & Illuminated Shoe Bays',
    styleTag: 'Wardrobes · Internal Fit-Out',
    filterGroup: 'Wardrobes',
    finishSummary: 'Honey Walnut Veneer · Divided Accessory Drawers · Angled Shelving',
    description:
      'Tailored internal cabinetry combining brass-handled watch and belt trays, double garment rails, and warm shoe display lighting.',
    image: wardrobeDressingImg,
    imageAlt: 'Inside view of walnut dressing room drawers and backlit footwear display shelves',
    route: '/wardrobes',
  },
  {
    id: 'home-prod-media-wall',
    title: 'Fluted Walnut & Limestone Media Wall',
    styleTag: 'Media Walls · Fireplace Elevation',
    filterGroup: 'Media Walls',
    finishSummary: 'Fluted Walnut Accents · Recessed Hearth · Backlit Niches',
    description:
      'Architectural living room elevation pairing honed stone television framing, linear fireplace, and floating slatted storage.',
    image: mediaWallFireplaceImg,
    imageAlt: 'Bright living room with asymmetric fluted walnut and limestone fireplace media wall',
    route: '/media-walls',
  },
  {
    id: 'home-prod-sage-shaker',
    title: 'Sage Green Shaker & American Fridge Run',
    styleTag: 'Kitchens · Shaker Range',
    filterGroup: 'Kitchens',
    finishSummary: 'Matte Sage Shaker · Matte Black Hardware · Marble-Effect Tops',
    description:
      'L-shaped sage green shaker kitchen housing a tall American fridge-freezer, oven & microwave tower, and sliding patio doors. Toggle below to preview under-cabinet LEDs.',
    image: assetKitchenSageShaker,
    imageAlt: 'Sage green fitted shaker kitchen in natural daylight with under-cabinet LED lights off',
    primaryLabel: 'Lights Off · Day',
    alternateImage: assetKitchenSageShakerAlt,
    alternateImageAlt: 'Sage green fitted shaker kitchen with warm under-cabinet LED strip lighting and ceiling spotlights switched on',
    alternateLabel: 'Lights On · LEDs',
    catalogBadge: 'Customisable in 20+ colours & finishes',
    route: '/kitchens',
  },
  {
    id: 'home-prod-wardrobe-dressing-tv',
    title: 'Backlit Open Dressing Suite & TV Alcove',
    styleTag: 'Wardrobes · Dressing Room Fit-Out',
    filterGroup: 'Wardrobes',
    finishSummary: 'Warm Backlit Hanging Bays · Soft-Close Drawers · Integrated TV',
    description:
      'Full-wall bespoke dressing cabinetry featuring illuminated garment bays, open folded-knitwear niches, lower drawers, and central TV space.',
    image: assetWardrobeDressingTv,
    imageAlt: 'Custom backlit open wardrobe wall with hanging bays, drawers, and recessed TV niche',
    route: '/wardrobes',
  },
  {
    id: 'home-prod-media-slatted-vitrine',
    title: 'Slatted Timber Media Wall & Dark Bronze Vitrine',
    styleTag: 'Media Walls · Illuminated Display',
    filterGroup: 'Media Walls',
    finishSummary: 'Vertical Oak Slats · Tinted Glass Vitrine · Low Handleless Base',
    description:
      'Vertical backlit slatted panelling integrated seamlessly beside a tinted glazed display cabinet and clean handleless low base storage.',
    image: assetMediaWallSlattedVitrine,
    imageAlt: 'Living room media wall with illuminated slatted timber panelling and dark glazed vitrine cabinet',
    route: '/media-walls',
  },
];

export const PLACEHOLDER_BUSINESS_INFO = {
  legalEntity: '[Placeholder: Legal Business Name & Registration Number]',
  showroomAddress: 'Birmingham (Full Street Address: [Placeholder: Street Address])',
  serviceRegion: 'Birmingham & across the Midlands',
  email: 'Info@azakitchens.uk',
  phone: '07883 758995',
  openingHours: 'Monday – Friday, 9:00 AM – 5:00 PM',
  dataProtectionOfficer: '[Placeholder: Data Protection Contact Name / Info@azakitchens.uk]',
  warrantyDuration: '[Placeholder: Confirmed Cabinetry & Workmanship Warranty Period]',
  hardwareWarrantyNote: '[Placeholder: Hardware Manufacturer Warranty Terms]',
  effectiveDate: '[Placeholder: Policy Effective Date]',
};

export const PAGE_SEO: Record<Exclude<PageRoute, BrandInstallationRoute>, PageSEO> = {
  '/': {
    title: 'AZA Kitchens & Bedrooms | Bespoke Fitted Interiors',
    description:
      'Made-to-measure fitted kitchens, tranquil bedrooms, custom wardrobes, and bespoke media walls designed around your home by AZA Kitchens & Bedrooms.',
    schemaType: 'WebPage',
  },
  '/kitchens': {
    title: 'Bespoke Fitted Kitchens | AZA Kitchens & Bedrooms',
    description:
      'Explore custom shaker, handleless, gloss, pantry, and concrete-effect fitted kitchens tailored to your floorplan, cooking workflow, and preferred materials.',
    schemaType: 'CollectionPage',
  },
  '/bedrooms': {
    title: 'Fitted Bedroom Interiors | AZA Kitchens & Bedrooms',
    description:
      'Calm, made-to-measure fitted bedrooms with over-bed bridging units, loft-eaves robes, alcove cabinetry, and coordinated storage.',
    schemaType: 'CollectionPage',
  },
  '/wardrobes': {
    title: 'Custom Wardrobes & Dressing Rooms | AZA Kitchens & Bedrooms',
    description:
      'Floor-to-ceiling hinged, mirrored sliding, and walk-in wardrobes engineered around your exact ceiling heights, drawer towers, and garment storage needs.',
    schemaType: 'CollectionPage',
  },
  '/media-walls': {
    title: 'Architectural Media Walls | AZA Kitchens & Bedrooms',
    description:
      'Bespoke living room media walls featuring concealed cabling, recessed hearths, fluted timber panelling, library bookcases, and illuminated joinery.',
    schemaType: 'CollectionPage',
  },
  '/projects': {
    title: 'Completed Spaces & Products | AZA Kitchens & Bedrooms',
    description:
      'Browse real kitchen, bedroom, wardrobe, utility, commercial fit-out, and media wall product photography from AZA Kitchens & Bedrooms.',
    schemaType: 'CollectionPage',
  },
  '/about': {
    title: 'About Our Approach | AZA Kitchens & Bedrooms',
    description:
      'Learn how AZA Kitchens & Bedrooms approaches spatial design, technical site surveys, cabinetry construction, and made-to-measure installation.',
    schemaType: 'AboutPage',
  },
  '/faqs': {
    title: 'Frequently Asked Questions | AZA Kitchens & Bedrooms',
    description:
      'Answers to common questions about consultations, site surveys, custom cabinetry finishes, wardrobe internals, media walls, and care guidance.',
    schemaType: 'FAQPage',
  },
  '/blogs': {
    title: 'Planning Guides & Blog | AZA Kitchens & Bedrooms',
    description:
      'Practical homeowner guides on kitchen installation preparation, choosing UK & European cabinet brands, bedroom bridging storage, media walls, and finish aftercare.',
    schemaType: 'CollectionPage',
  },
  '/contact': {
    title: 'Contact & Design Consultation | AZA Kitchens & Bedrooms',
    description:
      'Request a kitchen, bedroom, wardrobe, or media wall design consultation with AZA Kitchens & Bedrooms using our enquiry form.',
    schemaType: 'ContactPage',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | AZA Kitchens & Bedrooms',
    description:
      'Privacy policy framework explaining how consultation and contact enquiry information is handled by AZA Kitchens & Bedrooms.',
    schemaType: 'WebPage',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | AZA Kitchens & Bedrooms',
    description:
      'Cookie policy explaining essential storage, site preferences, and consent management on the AZA Kitchens & Bedrooms website.',
    schemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | AZA Kitchens & Bedrooms',
    description:
      'General website terms and consultation enquiry framework for AZA Kitchens & Bedrooms with placeholders for unconfirmed legal terms.',
    schemaType: 'WebPage',
  },
  '/warranty': {
    title: 'Warranty & Aftercare | AZA Kitchens & Bedrooms',
    description:
      'Cabinetry, worktop, and hardware care guidance alongside structured warranty placeholders pending confirmed terms.',
    schemaType: 'WebPage',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchens',
    categoryLabel: '01 · Bespoke Kitchens',
    headline: 'Warm, sunlit kitchens tailored to how you gather.',
    summary:
      'From architectural islands and tall larder cupboards to slim shaker and modern handleless runs, every cabinet is proportioned around your room.',
    image: heroKitchenImg,
    imageAlt: 'Sunlit bespoke kitchen with natural oak island and honed limestone counters',
    ctaLabel: 'Explore Kitchens',
    targetRoute: '/kitchens',
  },
  {
    id: 'slide-bedrooms',
    categoryLabel: '02 · Fitted Bedrooms',
    headline: 'Restful bedrooms shaped by calm, continuous joinery.',
    summary:
      'Coordinated over-bed bridging cabinetry, loft-eaves framing, and bedside storage designed to keep everyday clutter peacefully out of sight.',
    image: heroBedroomImg,
    imageAlt: 'Bright fitted bedroom with floor-to-ceiling parchment cabinetry and oak bedside joinery',
    ctaLabel: 'Explore Bedrooms',
    targetRoute: '/bedrooms',
  },
  {
    id: 'slide-wardrobes',
    categoryLabel: '03 · Custom Wardrobes',
    headline: 'Every millimetre considered from floor to ceiling.',
    summary:
      'Hinged, mirrored sliding, and walk-in dressing suites configured around your garment heights, drawer towers, and natural daylight.',
    image: heroWardrobeImg,
    imageAlt: 'Bespoke walk-in wardrobe in honey oak with warm illuminated open shelving',
    ctaLabel: 'Explore Wardrobes',
    targetRoute: '/wardrobes',
  },
  {
    id: 'slide-media-walls',
    categoryLabel: '04 · Media Walls',
    headline: 'Living rooms anchored by architectural media walls.',
    summary:
      'Fluted timber panelling, concealed cable routing, recessed hearths, and integrated library shelving built cleanly into your wall.',
    image: heroMediaWallImg,
    imageAlt: 'Bright contemporary living room with bespoke fluted oak media wall and fireplace',
    ctaLabel: 'Explore Media Walls',
    targetRoute: '/media-walls',
  },
];

const KITCHEN_GALLERY_ITEMS: ProductGalleryItem[] = [
  {
    id: 'kit-cashmere-ushape',
    title: 'Cashmere U-Shaped Shaker Kitchen',
    styleTag: 'Shaker · Warm Cashmere · Black Hardware',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'U-Shape Ergonomic Layout · Tall Oven Housing · Window Sink Run',
    description:
      'Wrap-around shaker cabinetry maximizing storage beneath the window with tall built-in oven and microwave towers, black bar pulls, and a flush black sink.',
    image: assetImage1,
    imageAlt: 'Cashmere U-shaped fitted shaker kitchen with tall oven tower and window sink',
  },
  {
    id: 'kit-herringbone-larder',
    title: 'Stone Shaker & Triple Tall Larder Run',
    styleTag: 'Shaker · Warm Stone · Herringbone Splashback',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'Triple Full-Height Larder Cupboards · Angled Extractor · Gas Hob',
    description:
      'Seamless three-column full-height larder wall paired with wide pan drawer banks, black pulls, and crisp white herringbone tiling.',
    image: assetImage3,
    imageAlt: 'Stone shaker fitted kitchen with three full-height larder cupboards and gas hob',
  },
  {
    id: 'kit-pocket-pantry',
    title: 'Pocket-Door Breakfast & Coffee Pantry',
    styleTag: 'Shaker · Cream & Oak Interior · Pocket Doors',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'Oak Spice Racks · Honed Marble Prep Shelf · Integrated Strip Lighting',
    description:
      'Dedicated breakfast station tucked behind tall pocket doors with solid-look oak spice shelving, marble splashback, and deep storage drawers.',
    image: kitchenPantryImg,
    imageAlt: 'Open tall pocket-door kitchen pantry revealing oak shelves and coffee prep station',
  },
  {
    id: 'kit-reeded-glass-pantry',
    title: 'Cream Shaker & Reeded Glass Dresser',
    styleTag: 'Shaker · Warm Chalk · Travertine Counter',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'Fluted Glass Display Tower · Honed Travertine · Brass Pulls',
    description:
      'Warm cream shaker cabinets paired with a full-height reeded oak glassware dresser and veined travertine worktops and upstands.',
    image: craftKitchenImg,
    imageAlt: 'Cream shaker cabinetry beside a reeded glass oak pantry cupboard and travertine stone top',
  },
  {
    id: 'kit-slate-blue',
    title: 'Matte Slate Blue & Marble-Veined Run',
    styleTag: 'Contemporary Slab · Matte Slate Blue · Brushed Metal',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Marble-Veined Worktop · 5-Burner Gas Hob · Curved Glass Hood',
    description:
      'Calm slate-blue flat doors complemented by stainless bar handles, bright grey wall tiling, and an integrated multi-drawer stack beside the oven.',
    image: assetPortfolio4,
    imageAlt: 'Matte slate blue kitchen cabinetry with marble-veined countertop and five-burner gas hob',
  },
  {
    id: 'kit-dove-grey-glazed',
    title: 'Dove Grey Glazed Dresser & Range Kitchen',
    styleTag: 'Traditional Shaker · Dove Grey · Glazed Cabinets',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'Clear Glass Display Doors · Range Cooker · Veined Stone Tops',
    description:
      'Detailed raised-panel shaker doors paired with tall glazed crockery cabinets, classic metallic knobs, and continuous marble-effect splashbacks.',
    image: assetImage11,
    imageAlt: 'Dove grey traditional shaker kitchen with glass-fronted wall cupboards and range cooker',
  },
  {
    id: 'kit-oak-island-gloss',
    title: 'White High-Gloss & Oak Island Kitchen',
    styleTag: 'High-Gloss · Bright White · Butcher-Block Island',
    filterGroup: 'Islands & Utility',
    finishSummary: 'Central Solid Timber Prep Island · Dark Contrasting Perimeter',
    description:
      'Reflective white wall and base cabinets arranged in an expansive U-shape framing a thick oak-block island and stainless chimney extractor.',
    image: assetImage8,
    imageAlt: 'White high-gloss kitchen featuring a central wood butcher-block island',
  },
  {
    id: 'kit-cream-timber-shaker',
    title: 'Ivory Shaker with Timber Worktops',
    styleTag: 'Shaker · Warm Ivory · Oak-Tone Counters',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'Curved Peninsula Edge · Double Tall Pantry · Black Sink & Tap',
    description:
      'Warm cream shaker cabinets with rounded peninsula oak-effect worktops, tall double larder units, and black matte handles.',
    image: assetImage7,
    imageAlt: 'Warm ivory shaker kitchen with oak worktops, rounded peninsula, and black handles',
  },
  {
    id: 'kit-grey-peninsula',
    title: 'Grey Shaker Peninsula & Pendant Suite',
    styleTag: 'Shaker · Mid-Grey · Integrated Breakfast Return',
    filterGroup: 'Islands & Utility',
    finishSummary: 'Triple Glass Pendants · Tall Oven Tower · Cornice Trim',
    description:
      'Framed shaker cabinetry extending into a social dining peninsula beneath three glass pendant lights, complete with full-height fridge framing.',
    image: assetImage12,
    imageAlt: 'Grey shaker fitted kitchen with island peninsula and three hanging glass pendant lights',
  },
  {
    id: 'kit-concrete-slab',
    title: 'Concrete-Effect Matte Kitchen',
    styleTag: 'Industrial Modern · Concrete Texture · Black Hardware',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Single-Wall Galley Run · Induction Hob · Under-Counter Space',
    description:
      'Textured concrete-look slab fronts paired with matte black handles, marbled laminate worktop, and a black composite sink.',
    image: assetPortfolio5,
    imageAlt: 'Concrete-effect textured modern fitted kitchen with black tap and induction hob',
  },
  {
    id: 'kit-marble-handleless',
    title: 'Matte Light Grey & Full Marble Kitchen',
    styleTag: 'Modern Flush · Light Grey · Twin Wall Ovens',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Twin Built-In Ovens · Appliance Space · Floor-to-Wall Marble Finish',
    description:
      'Clean matte grey L-shaped run housing twin eye-level stainless ovens alongside seamless marble-veined wall and floor tiling.',
    image: assetImage9,
    imageAlt: 'Light grey modern kitchen with twin built-in eye-level ovens and marble tiling',
  },
  {
    id: 'kit-grey-gloss-galley',
    title: 'Graphite High-Gloss Galley Kitchen',
    styleTag: 'High-Gloss · Charcoal Grey · Contrasting Stone Tops',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Dual-Sided Worktops · Laundry Alcove · Gloss Flooring',
    description:
      'Sleek reflective grey wall and base units paired with dark worktops, matching stone splashback, and recessed laundry space beneath the sink run.',
    image: assetImage2,
    imageAlt: 'Charcoal grey high-gloss galley kitchen with dark worktops and marble floor tiles',
  },
  {
    id: 'kit-stone-gloss-subway',
    title: 'Light Stone Gloss & Slate Brick Run',
    styleTag: 'High-Gloss · Warm Pebble · Slate Ceramic Tiling',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Marble-Effect Counters · Compact Hob & Oven Stack · Brushed Pulls',
    description:
      'Bright gloss pebble doors accented by dark glazed brick splashback tiles, brushed stainless bar handles, and built-in gas hob.',
    image: assetPortfolio6,
    imageAlt: 'Warm pebble gloss kitchen cabinets with slate subway tiles and marble worktop',
  },
  {
    id: 'kit-compact-utility',
    title: 'Compact White Gloss & Timber Run',
    styleTag: 'Space-Efficient · Gloss White · Wood-Grain Tops',
    filterGroup: 'Islands & Utility',
    finishSummary: 'Warm Timber Counters · Classic Subway Tile · Laundry Integration',
    description:
      'Compact U-shaped kitchen layout fitting full cooking, washing, and food prep capacity neatly within a smaller room footprint.',
    image: assetImage10,
    imageAlt: 'Compact white gloss U-shaped kitchen with wooden worktops and white brick tiles',
  },
  {
    id: 'kit-utility-shelving',
    title: 'Utility & Open-Shelving Kitchenette',
    styleTag: 'Utility Room · Open Display Shelving · Walnut-Tone Top',
    filterGroup: 'Islands & Utility',
    finishSummary: 'Two-Tone Framing · Integrated Microwave Niche · Prep Sink',
    description:
      'Practical fitted utility wall combining grey-framed open storage bays, microwave alcove, dark timber counter, and deep clean-up sink.',
    image: assetImage13,
    imageAlt: 'Utility kitchenette with grey framed upper open shelving and white base doors',
  },
  {
    id: 'kit-anthracite-handleless',
    title: 'Modern Charcoal Handleless Kitchen',
    styleTag: 'Handleless J-Pull · Matte Charcoal · Under-Cabinet LED',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Warm Under-Cabinet LEDs · Integrated Fridge Housing · Herringbone Oak Floor',
    description:
      'Matte anthracite handleless L-shaped range combining a tall integrated fridge-freezer housing, white marble-effect surfaces, induction hob, built-in oven, and freestanding laundry bay.',
    image: assetKitchenAnthracite,
    imageAlt: 'Matte charcoal handleless L-shaped kitchen with warm under-cabinet LED strip lighting and herringbone oak floor',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
  {
    id: 'kit-taupe-vaulted',
    title: 'Cashmere & Concrete Handleless Kitchen',
    styleTag: 'Handleless Profile · Warm Cashmere · Dark Grey Rails',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Vaulted Skylight Ceiling · Concrete-Grey Tops · Navy Accent Wall',
    description:
      'Taupe/cashmere handleless profile range beneath a vaulted spotlight ceiling with dark grey grip rails, concrete-grey worktops, gas hob, chimney hood, and herringbone floor.',
    image: assetKitchenTaupeVaulted,
    imageAlt: 'Cashmere taupe handleless kitchen with dark grey rail profiles and concrete worktops in a vaulted extension',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
  {
    id: 'kit-sage-shaker',
    title: 'Sage Green Shaker Kitchen',
    styleTag: 'Shaker Range · Matte Sage Green · Matte Black Hardware',
    filterGroup: 'Shaker & Pantry',
    finishSummary: 'American Fridge Housing · Eye-Level Oven Stack · Marble-Effect Tops',
    description:
      'L-shaped sage green shaker kitchen with tall oven and microwave housing, 4-burner gas hob, integrated extractor, and patio garden doors. Use the toggle to compare natural daylight against evening LED lighting.',
    image: assetKitchenSageShaker,
    imageAlt: 'Sage green fitted shaker kitchen in ambient natural daylight without under-cabinet lighting',
    primaryLabel: 'Lights Off · Day',
    alternateImage: assetKitchenSageShakerAlt,
    alternateImageAlt: 'Sage green fitted shaker kitchen with warm under-cabinet LEDs and recessed ceiling spotlights turned on',
    alternateLabel: 'Lights On · LEDs',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
  {
    id: 'kit-concrete-lshape',
    title: 'Urban Concrete-Grey Matte Kitchen',
    styleTag: 'Textured Slab · Concrete Grey · Black Bar Handles',
    filterGroup: 'Modern & Gloss',
    finishSummary: 'Marble-Effect Worktop · Black Composite Sink · Electric Hob',
    description:
      'Clean-lined L-shaped concrete-grey matte slab range paired with bright veined marble-effect worktops, black tapware, built-in oven, black angled hood, and light oak flooring.',
    image: assetKitchenConcreteL,
    imageAlt: 'Urban concrete-grey matte L-shaped kitchen with black bar handles, veined worktop, and angled extractor',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
  {
    id: 'kit-grey-utility-run',
    title: 'Compact Straight-Run Grey Shaker Kitchen',
    styleTag: 'Shaker Range · Light Matte Grey · Black Granite Top',
    filterGroup: 'Islands & Utility',
    finishSummary: 'Single-Wall Galley · Breakfast Bar Return · Freestanding Cooker',
    description:
      'Space-efficient light grey shaker kitchen run designed for compact homes, rentals, or utility rooms with black granite-effect tops, breakfast bar leg overhang, and wood flooring.',
    image: assetKitchenGreyUtility,
    imageAlt: 'Single-wall light grey shaker kitchen with black hardware and granite-effect breakfast bar top',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
];

const BEDROOM_GALLERY_ITEMS: ProductGalleryItem[] = [
  {
    id: 'bed-bridging-suite',
    title: 'Over-Bed Bridging & Flanking Robes',
    styleTag: 'Fitted Bedroom · Smooth Matte Grey · Bridge Unit',
    filterGroup: 'Over-Bed & Alcoves',
    finishSummary: 'Full-Width Architectural Wall · Clean Slab Fronts · Herringbone Floor',
    description:
      'Symmetrical full-height left and right wardrobe bays linked seamlessly by four overhead bridging cupboards above the headboard zone.',
    image: assetBedroom3,
    imageAlt: 'Matte grey over-bed bridging wardrobe system built seamlessly across bedroom wall',
  },
  {
    id: 'bed-alcove-flush',
    title: 'Four-Door Floor-to-Ceiling Alcove Robe',
    styleTag: 'Alcove Fit · Matte Graphite · Zero-Gap Scribe',
    filterGroup: 'Over-Bed & Alcoves',
    finishSummary: 'Wall-to-Wall Recess Fit · Handleless Vertical Alignment',
    description:
      'Four tall slab doors cleanly scribed between plaster walls and ceiling line so awkward alcove depth becomes calm hidden storage.',
    image: assetBedroom2,
    imageAlt: 'Four-door matte graphite fitted wardrobe scribed tightly into bedroom alcove',
  },
  {
    id: 'bed-oatmeal-linen',
    title: 'Warm Oatmeal Suite & Fluted Glass End Tower',
    styleTag: 'Master Suite · Warm Oatmeal · Fluted Bronze Glass',
    filterGroup: 'Over-Bed & Alcoves',
    finishSummary: 'Warm Linear Lighting · Floating Oak Nightstands · Full-Height Fit',
    description:
      'Wall-spanning matte oatmeal fitted cabinetry paired with an illuminated fluted bronze glass display corner and solid oak floating nightstands.',
    image: bedroomLinenImg,
    imageAlt: 'Sunlit master bedroom with oatmeal matte wardrobes, fluted glass display tower, and oak bedside tables',
  },
  {
    id: 'bed-loft-eaves',
    title: 'Angled Cashmere Loft-Eaves Fitted Robes',
    styleTag: 'Loft Conversion · Pitched Ceiling · Cashmere Matte',
    filterGroup: 'Loft & Sliding',
    finishSummary: 'Custom Pitch-Angle Doors · Brushed Brass Edge Pulls · Scribed Infill',
    description:
      'Made-to-measure angled wardrobe doors cut precisely to match dual roof slopes beneath a skylight, maximizing storage across awkward eaves.',
    image: bedroomLoftEavesImg,
    imageAlt: 'Bright attic bedroom with cashmere wardrobes tailored directly to angled loft ceiling',
  },
  {
    id: 'bed-mirrored-sliding',
    title: 'Charcoal & Central Mirror Sliding Suite',
    styleTag: 'Sliding System · Matte Charcoal · Full Mirror Centre',
    filterGroup: 'Loft & Sliding',
    finishSummary: 'Compact Bedside Clearance · Three-Panel Floor-to-Ceiling Doors',
    description:
      'Space-saving sliding doors built right beside the bed frame, reflecting window daylight to brighten smaller bedrooms.',
    image: assetBedroom1,
    imageAlt: 'Charcoal sliding bedroom wardrobe with central mirrored panel next to upholstered bed',
  },
  {
    id: 'bed-almond-vanity',
    title: 'Matte Almond Cabinetry & Lit Vanity Niche',
    styleTag: 'Editorial Suite · Matte Almond · Vertical Timber Pulls',
    filterGroup: 'Over-Bed & Alcoves',
    finishSummary: 'Integrated Dressing Desk · Recessed LED Mirror · Top Lockers',
    description:
      'Full-wall fitted bedroom storage integrating an illuminated dressing table alcove cleanly between matching wardrobe towers.',
    image: craftWardrobeImg,
    imageAlt: 'Matte almond fitted bedroom cabinetry with vertical timber handles and lit dressing alcove',
  },
  {
    id: 'bed-cream-corner-neutral',
    title: 'Ivory Classic Fitted Bedroom & Over-Bed Storage',
    styleTag: 'Fitted Hinged & Bridge · Warm Ivory/Cream · Monochrome Styling',
    filterGroup: 'Over-Bed & Alcoves',
    finishSummary: 'L-Shaped Corner Fit · Continuous Bridge Cupboards · Bedside Pedestals',
    description:
      'Clean monochrome fitted bedroom suite uniting floor-to-ceiling ivory hinged wardrobes, seamless over-bed bridge storage, brushed silver handles, and matching bedside chest drawers.',
    image: assetBedroomCreamNeutral,
    imageAlt: 'Ivory and cream classic fitted bedroom wardrobe with overhead bridge cupboards and matching beige bedspread',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
];

const WARDROBE_GALLERY_ITEMS: ProductGalleryItem[] = [
  {
    id: 'ward-mirrored-slide',
    title: 'Charcoal Matte & Mirror Sliding Door System',
    styleTag: 'Sliding Wardrobe · Space-Saving Track · Charcoal Frame',
    filterGroup: 'Exterior Doors',
    finishSummary: '3-Door Track Assembly · Integrated Dressing Mirror · Soft-Close Feel',
    description:
      'Ideal where bed placement narrows walkway clearance, combining two broad matte panels with a bright full-height central mirror.',
    image: assetBedroom1,
    imageAlt: 'Charcoal and mirrored three-door sliding bedroom wardrobe',
  },
  {
    id: 'ward-interior-hinged',
    title: 'Hinged Interior Bays: Rails, Shelves & Drawers',
    styleTag: 'Internal Architecture · Hinged Access · Soft-Close Hardware',
    filterGroup: 'Internal Fit-Outs',
    finishSummary: 'Double Hanging Zones · Central Folding Tower · Recessed Drawers',
    description:
      'Inside view demonstrating multi-height metal hanging rails, five-tier central shelving column, upper luggage bays, and clean lower drawer stacks.',
    image: assetBedroom4,
    imageAlt: 'Open fitted hinged wardrobe showing internal hanging rails, vertical shelves, and drawers',
  },
  {
    id: 'ward-walnut-trays',
    title: 'Walnut Pull-Out Accessory Drawers & Shoe Racks',
    styleTag: 'Dressing Room Detail · Honey Walnut · Brass Pulls',
    filterGroup: 'Internal Fit-Outs',
    finishSummary: 'Divided Watch & Belt Trays · Angled Lit Shoe Shelves · Double Rails',
    description:
      'Close-up craftsmanship featuring compartmentalized walnut trays on full-extension runners, illuminated sloped shoe bays, and double-tier shirt rails.',
    image: wardrobeDressingImg,
    imageAlt: 'Honey walnut wardrobe pull-out drawer tray with illuminated angled shoe shelves',
  },
  {
    id: 'ward-triple-carcass',
    title: 'Triple-Bay Sliding Internal Frame Build',
    styleTag: 'Carcass Engineering · Deep Lower Drawers · Overhead Shelving',
    filterGroup: 'Internal Fit-Outs',
    finishSummary: '3 Dedicated Zones · Dual Drawer Banks · Full Top Shelf Run',
    description:
      'Structured three-compartment wardrobe carcass built on site with deep handleless lower drawers and open middle shelving ready for sliding doors.',
    image: assetBedroom5,
    imageAlt: 'Three-bay internal fitted wardrobe carcass with white interior shelving and lower drawer banks',
  },
  {
    id: 'ward-flush-alcove',
    title: 'Seamless 4-Door Flush Slab Installation',
    styleTag: 'Hinged Flush · Matte Graphite · Perimeter Scribed',
    filterGroup: 'Exterior Doors',
    finishSummary: 'Edge-to-Edge Alcove Cabinetry · Shadow-Line Gaps',
    description:
      'Clean minimalist four-door elevation custom scribed to walls and ceiling soffit for an uninterrupted contemporary bedroom facade.',
    image: assetBedroom2,
    imageAlt: 'Flush four-door matte graphite fitted wardrobe filling full width of bedroom alcove',
  },
  {
    id: 'ward-overbed-bridge',
    title: 'Over-Bed Wardrobe & Bridging Configuration',
    styleTag: 'Room-Spanning Fit · Matte Grey · Overhead Cupboards',
    filterGroup: 'Exterior Doors',
    finishSummary: '7-Door Wrap Layout · Recessed Bed Alcove',
    description:
      'Maximizes full wall width by wrapping tall hanging cupboards around the bed zone with generous overhead bridging compartments.',
    image: assetBedroom3,
    imageAlt: 'Over-bed wardrobe run in matte grey wrapping neatly around a bedroom headboard wall',
  },
  {
    id: 'ward-walkin-oak',
    title: 'Honey Oak Walk-In Dressing Suite',
    styleTag: 'Walk-In Suite · Honey Oak · Illuminated Shelving',
    filterGroup: 'Internal Fit-Outs',
    finishSummary: 'Glass-Top Central Island · Double Hanging · Vertical LED Channels',
    description:
      'Open architectural dressing room combining warm oak open shelving, upper closed doors, and a central drawer island.',
    image: heroWardrobeImg,
    imageAlt: 'Walk-in honey oak wardrobe with warm illuminated open shelves and drawer island',
  },
  {
    id: 'ward-open-dressing-tv',
    title: 'Bespoke Walk-In Wardrobe & Dressing Room + TV',
    styleTag: 'Design & Supply · Walk-In Dressing Room · LED Illumination',
    filterGroup: 'Internal Fit-Outs',
    finishSummary: 'Symmetrical Hanging Rails · Bottom Drawers · Central TV Console',
    description:
      'Custom open walk-in dressing room configuration pairing warm cream/off-white joinery with integrated vertical and shelf LED strips, hanging columns, folded-clothes cubbies, and a central TV wall.',
    image: assetWardrobeDressingTv,
    imageAlt: 'Bespoke open walk-in wardrobe and dressing room with backlit hanging bays, bottom drawers, and central TV console',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
  {
    id: 'ward-three-bay-drawers',
    title: 'Open Modular 3-Bay Fitted Wardrobe System',
    styleTag: 'Design & Supply · Modular Open Closet · Crisp White',
    filterGroup: 'Internal Fit-Outs',
    finishSummary: 'Top Luggage Shelves · Chrome Hanging Rails · Twin 3-Drawer Banks',
    description:
      'Structured 3-bay open wardrobe build in crisp white offering top luggage shelves, double chrome hanging rails, central open shelving, and twin stacks of 3 recessed-handle drawers.',
    image: assetWardrobeThreeBay,
    imageAlt: 'Crisp white 3-bay open modular wardrobe system with chrome rails, shelving, and twin 3-drawer stacks',
    catalogBadge: 'Customisable in 20+ colours & finishes',
  },
];

const MEDIA_WALL_GALLERY_ITEMS: ProductGalleryItem[] = [
  {
    id: 'mw-fluted-hearth',
    title: 'Fluted European Oak Media & Hearth Elevation',
    styleTag: 'Media Wall · Fluted Oak · Recessed Screen',
    filterGroup: 'Hearth & Fluted',
    finishSummary: 'Symmetrical Backlit Alcoves · Concealed Conduit · Base Cupboards',
    description:
      'Floor-to-ceiling vertical timber slatting framing a flush screen recess above a wide linear hearth, balanced with illuminated bookcases and hidden equipment cupboards.',
    image: heroMediaWallImg,
    imageAlt: 'Bright contemporary living room with fluted oak media wall and backlit alcoves',
  },
  {
    id: 'mw-walnut-limestone',
    title: 'Asymmetric Walnut & Limestone Fireplace Media Wall',
    styleTag: 'Media Wall · Fluted Walnut · Honed Stone Slab',
    filterGroup: 'Hearth & Fluted',
    finishSummary: 'Linear Panoramic Hearth · Floating Slatted Base · Tall Alcove Bays',
    description:
      'Architectural stone surround framing television and wide hearth above continuous fluted walnut low cabinets and warm-lit display bays.',
    image: mediaWallFireplaceImg,
    imageAlt: 'Sunlit open-plan lounge with asymmetric walnut slat and limestone fireplace media wall',
  },
  {
    id: 'mw-chalk-library',
    title: 'Full-Wall Chalk Library Bookcase & Media Recess',
    styleTag: 'Library Media Wall · Chalk Matte · Warm Oak Backing',
    filterGroup: 'Library & Shelving',
    finishSummary: '8-Door Low Drawer Run · Backlit Book Bays · Acoustic Balance',
    description:
      'Expansive floor-to-ceiling living room library framing a central screen niche amidst warm oak-backed illuminated display shelving and handleless base drawers.',
    image: mediaWallBookcaseImg,
    imageAlt: 'Chalk matte wall-to-wall library media wall with warm oak shelf backing and concealed drawers',
  },
  {
    id: 'mw-bedroom-joinery',
    title: 'Continuous Matte Cabinetry & Alcove Wall',
    styleTag: 'Flush Wall Joinery · Warm Parchment · Integrated Lighting',
    filterGroup: 'Library & Shelving',
    finishSummary: 'Floor-to-Ceiling Scribe · Concealed Wiring Channels · Soft Matte Surfaces',
    description:
      'Smooth matte cabinetry and warm oak shelving modules illustrating how living, lounge, and suite walls integrate cleanly into surrounding plasterwork.',
    image: heroBedroomImg,
    imageAlt: 'Warm matte floor-to-ceiling fitted wall cabinetry with oak open shelving alcove',
  },
  {
    id: 'mw-slatted-fitout',
    title: 'Bespoke Slatted Feature Panelling & Wall Shelving',
    styleTag: 'Custom Architectural Joinery · Charcoal Slats · Precision Shelving',
    filterGroup: 'Hearth & Fluted',
    finishSummary: 'Full-Wall Structural Shelving · Acoustic Slatted Fronts',
    description:
      'Custom slatted architectural panelling paired with multi-bay wall shelving—adaptable for expansive media walls, study libraries, or commercial fit-outs.',
    image: assetImage15,
    imageAlt: 'Bespoke slatted front panelling and extensive white fitted wall shelving installation',
  },
  {
    id: 'mw-slatted-vitrine',
    title: 'Backlit Slatted TV Wall & Dark Bronze Vitrine',
    styleTag: 'Media Wall · Vertical Slats · Tinted Glass Display',
    filterGroup: 'Hearth & Fluted',
    finishSummary: 'Recessed Wall Lighting · Soundbar Niche · Handleless Low Cupboards',
    description:
      'Architectural living room media wall uniting vertical slatted oak panelling, concealed vertical LED channels, a dark bronze glazed display vitrine, and sleek low base storage.',
    image: assetMediaWallSlattedVitrine,
    imageAlt: 'Living room media wall with backlit slatted timber slats, soundbar bay, and dark bronze glass cabinet',
  },
];

export const SERVICE_PAGES: Record<'kitchens' | 'bedrooms' | 'wardrobes' | 'media-walls', ServiceDetail> = {
  kitchens: {
    route: '/kitchens',
    title: 'Kitchens',
    eyebrow: 'Bespoke Kitchen Architecture',
    headline: 'Kitchens designed around movement, light, and daily life.',
    lead: 'Whether planning an open-plan kitchen with a social island or maximizing storage inside a compact galley or U-shaped room, our made-to-measure cabinetry adapts cleanly to your architecture.',
    heroImage: heroKitchenImg,
    heroAlt: 'Sunlit open-plan bespoke kitchen featuring white oak island and stone counters',
    secondaryImage: assetAboutImg,
    secondaryAlt: 'On-site craftsman installing custom woodgrain upper cabinets and a fluted island',
    overviewHeading: 'Thoughtful proportions, structural precision, and hardworking interiors',
    overviewParagraphs: [
      'A well-planned kitchen balances calm external lines with intuitive daily movement between sink, hob, oven, and chilled storage zones. Rather than leaving awkward filler strips around standard widths, made-to-measure cabinetry fills corners and ceiling heights purposefully.',
      'From cashmere and dove-grey shaker kitchens with glazed display cupboards and pocket-door breakfast pantries to matte slate, concrete-textured, and high-gloss finishes, every run can be tailored with tall larder towers, pan drawer stacks, integrated laundry niches, and durable stone or timber-tone surfaces.',
    ],
    planningGuideHeading: 'Key Architectural & Functional Considerations',
    planningGuidePoints: [
      {
        title: 'Layout Geometry & Work Triangle',
        detail: 'U-shaped, L-shaped, single-wall galley, or peninsula and island configurations planned around natural window light and doorway walkways.',
      },
      {
        title: 'Tall Storage & Boiler / Appliance Housing',
        detail: 'Built-in eye-level double oven stacks, concealed fridge-freezer surrounds, full-height pocket-door pantries, and neat boiler framing.',
      },
      {
        title: 'Surface & Splashback Pairings',
        detail: 'Matching or contrasting veined marble-effect counters, honed travertine upstands, solid timber island blocks, or glazed subway and herringbone tilework.',
      },
      {
        title: 'Utility & Laundry Integration',
        detail: 'Dedicated recesses for washing machines, concealed bins, microwave niches, and open utility wall shelving in matching finishes.',
      },
    ],
    styles: [
      {
        number: '01',
        title: 'Modern Handleless & Gloss Slab',
        summary: 'Smooth flat doors in high-gloss white, pebble, charcoal grey, slate blue, or textured concrete finishes for bright contemporary rooms.',
        highlights: ['Clean flush alignment across base and wall runs', 'Built-in eye-level oven and hob housing', 'Easy-wipe non-porous surfaces'],
      },
      {
        number: '02',
        title: 'Contemporary Shaker & Breakfast Pantries',
        summary: 'Crisp framed doors in warm cashmere, ivory, and dove grey paired with glazed wall dressers or pocket-door coffee pantries.',
        highlights: ['Optional clear or reeded glazed wall dressers', 'Deep multi-drawer pan storage beside hobs', 'Coordinated cornice and plinth finishing'],
      },
      {
        number: '03',
        title: 'Islands, Peninsulas & Utility Rooms',
        summary: 'Social preparation islands with timber worktops, dining returns beneath pendant lighting, and dedicated utility kitchenettes.',
        highlights: ['Solid butcher-block or veined stone overhangs', 'Open upper shelving and microwave bays', 'Full-height larder and laundry integration'],
      },
    ],
    galleryHeading: 'Installed Kitchen Styles, Pantries & Finishes',
    galleryIntro:
      'Filter across shaker & pantry cabinetry, modern gloss & matte slab runs, or island & utility spaces. Click any photograph to inspect full detail.',
    galleryFilters: ['All', 'Shaker & Pantry', 'Modern & Gloss', 'Islands & Utility'],
    galleryItems: KITCHEN_GALLERY_ITEMS,
    materialConsiderations: [
      { label: 'Cabinetry Finishes', detail: 'Matte cashmere, dove grey, slate blue, concrete-effect, high-gloss white/grey, and natural timber tones.' },
      { label: 'Worktop Pairings', detail: 'Marble-veined quartz/laminate surfaces, honed travertine tones, dark slate-look slabs, and butcher-block oak.' },
      { label: 'Internal Hardware', detail: 'Soft-close wide pan drawers, concealed cabinet hinges, pocket-door pantry gears, and tall larder pull-outs.' },
      { label: 'Lighting & Extraction', detail: 'Under-cabinet LED strip lighting, island pendant placement, and angled or chimney cooker extraction.' },
    ],
    ctaHeading: 'Plan your bespoke kitchen layout',
    ctaBody: 'Share your room dimensions, preferred door styles, or renovation stage to arrange an initial design consultation.',
  },
  bedrooms: {
    route: '/bedrooms',
    title: 'Bedroom Wardrobes',
    eyebrow: 'Bedroom Wardrobes & Over-Bed Storage',
    headline: 'Calm, cohesive fitted bedrooms tailored to your room architecture.',
    lead: 'Create an uncluttered retreat where floor-to-ceiling hinged wardrobes, over-bed bridging cupboards, sloped loft-eaves joinery, and matching bedside chests share one harmonious finish.',
    heroImage: heroBedroomImg,
    heroAlt: 'Serene sunlit fitted bedroom with warm parchment cabinetry and floating oak nightstands',
    secondaryImage: bedroomLinenImg,
    secondaryAlt: 'Oatmeal matte floor-to-ceiling fitted bedroom wardrobes with fluted bronze glass display bay',
    overviewHeading: 'Built around chimney breasts, bay windows, and natural light',
    overviewParagraphs: [
      'Freestanding furniture rarely uses full ceiling height and frequently leaves narrow dust-catching gaps beside chimney breasts, loft eaves, or alcoves. Made-to-measure bedroom cabinetry scribes cleanly to walls, sloping ceilings, skirting lines, and coving.',
      'Whether maximising an entire bedroom wall with over-bed bridging lockers, building tailored angled doors beneath attic pitched ceilings, or pairing mirrored sliding robes with fluted glass display bays, every millimetre works quietly in the background.',
    ],
    planningGuideHeading: 'Bedroom Storage & Spatial Planning',
    planningGuidePoints: [
      {
        title: 'Floor-to-Ceiling & Loft-Pitch Scribing',
        detail: 'Top infill panels and angled cut doors bridge subtle wall or ceiling variations—even along sloped attic eaves.',
      },
      {
        title: 'Over-Bed & Alcove Framing',
        detail: 'Double flanking robes connected by high-level bridging cupboards frame standard double or king beds while capturing wasted overhead space.',
      },
      {
        title: 'Clearance-Friendly Door Selection',
        detail: 'Sliding mirrored doors preserve narrow bedside walkways, while matte hinged slab doors deliver unobstructed full-width access.',
      },
      {
        title: 'Dressing, Glass & Nightstand Integration',
        detail: 'Recessed vanity alcoves, backlit mirrors, fluted bronze glass cabinets, and floating bedside drawers share the same material batch.',
      },
    ],
    styles: [
      {
        number: '01',
        title: 'Over-Bed & Alcove Systems',
        summary: 'Tall left and right wardrobes paired with overhead bridging storage or full wall-to-wall alcove framing.',
        highlights: ['Continuous matte flush slab alignment', 'Generous overhead seasonal storage', 'Zero wasted gaps at walls or ceiling'],
      },
      {
        number: '02',
        title: 'Sloped Ceiling & Loft Eaves Suites',
        summary: 'Angled doors custom fabricated to match attic roof pitches seamlessly down to skirting level.',
        highlights: ['Precision angle-cut hinged doors', 'Minimal brass edge pulls or flush fronts', 'Maximized floor space under skylights'],
      },
      {
        number: '03',
        title: 'Mirrored Sliding & Dressing Suites',
        summary: 'Matte charcoal or warm-toned sliding wardrobes with full-length mirrors and dedicated illuminated vanity niches.',
        highlights: ['Daylight reflection for brighter rooms', 'Smooth quiet floor-and-ceiling tracking', 'Integrated recessed dressing mirror lighting'],
      },
    ],
    galleryHeading: 'Bedroom Wardrobe Style Catalog',
    galleryIntro:
      'Customisable in 20+ colours & finishes — filter across over-bed & hinged alcove systems or loft-eaves and sliding suites.',
    galleryFilters: ['All', 'Over-Bed & Alcoves', 'Loft & Sliding'],
    galleryItems: BEDROOM_GALLERY_ITEMS,
    materialConsiderations: [
      { label: 'Calm Palette', detail: 'Matte graphite, parchment, warm oatmeal, ivory cream, cashmere, charcoal, and light oak.' },
      { label: 'Low-Glare Matte Finishes', detail: 'Soft-touch matte surfaces diffuse natural daylight without harsh bedroom reflections.' },
      { label: 'Mirrored & Glazed Light Bounce', detail: 'Central mirror panels or fluted bronze glass displays expand daylight across the room.' },
      { label: 'Warm Accent Lighting', detail: 'Discreet LED bridge spotlights, vanity niche strips, and backlit perimeter wardrobe lighting.' },
    ],
    ctaHeading: 'Book a free home measure in Birmingham',
    ctaBody: 'Arrange an on-site bedroom measurement in Birmingham or across the Midlands to explore calm finishes and custom storage internals.',
  },
  wardrobes: {
    route: '/wardrobes',
    title: 'Walk-In Wardrobes',
    eyebrow: 'Walk-In Wardrobes & Dressing Rooms · Design & Supply Services',
    headline: 'Walk-in wardrobes & dressing rooms engineered around what you wear.',
    lead: 'From compact mirrored sliding wardrobes and flush matte alcove fronts to walnut pull-out accessory drawers and custom-partitioned interiors, every bay matches your belongings.',
    heroImage: heroWardrobeImg,
    heroAlt: 'Luxury fitted walk-in wardrobe with honey oak interior shelving and central island drawers',
    secondaryImage: wardrobeDressingImg,
    secondaryAlt: 'Honey walnut wardrobe pull-out accessory drawer tray with illuminated angled shoe shelves',
    overviewHeading: 'Exterior elegance paired with custom internal compartments',
    overviewParagraphs: [
      'A truly practical wardrobe is designed from the inside out. Instead of one standard rail running across empty air, internal carcasses are partitioned into full-length hanging bays, double-tier shirt sections, central folded knitwear towers, illuminated angled footwear racks, and walnut or white drawer stacks.',
      'As shown in both our finished hinged exterior builds and open internal carcasses, upper compartments keep spare bedding and luggage tidy above everyday clothing height—whether enclosed behind flush matte hinged doors, mirrored sliders, or walk-in oak framing.',
    ],
    planningGuideHeading: 'How We Configure Wardrobe Internals & Doors',
    planningGuidePoints: [
      {
        title: 'Triple-Bay & Multi-Zone Carcassing',
        detail: 'Separate vertical bays prevent heavy coats from crowding folded jumpers and allow multiple rail and drawer heights inside one wardrobe.',
      },
      {
        title: 'Divided Drawers & Accessory Trays',
        detail: 'Integrated handleless drawers and compartmentalized walnut trays organize belts, watches, cufflinks, and folded essentials.',
      },
      {
        title: 'Illuminated Footwear & Overhead Shelves',
        detail: 'Angled LED-lit shoe racks keep pairs visible at eye level while high top compartments store seasonal luggage.',
      },
      {
        title: 'Hinged, Sliding, or Open Walk-In',
        detail: 'Select hinged access for unobstructed full-width viewing, sliding frames for tight rooms, or open timber shelving for dressing rooms.',
      },
    ],
    styles: [
      {
        number: '01',
        title: 'Custom Hinged Interior Suites',
        summary: 'Full-height hinged doors revealing tailored combinations of double hanging rails, narrow shelving columns, and soft-close drawers.',
        highlights: ['Concealed soft-close European hinges', 'Adjustable vertical shelving positions', 'Neat recessed or handleless drawer banks'],
      },
      {
        number: '02',
        title: 'Sliding & Mirrored Track Wardrobes',
        summary: 'Matte charcoal or neutral panels paired with full central mirror doors running on sturdy upper and lower tracks.',
        highlights: ['Zero door-swing clearance required', 'Built-in multi-bay internal drawer frames', 'Clean black or tonal perimeter framing'],
      },
      {
        number: '03',
        title: 'Walk-In Dressing Rooms',
        summary: 'Floor-to-ceiling open timber shelving, walnut jewellery trays, illuminated shoe racks, and central island drawer chests.',
        highlights: ['Glass-top & walnut accessory dividers', 'Illuminated open knitwear & shoe towers', 'Dedicated dressing table or seating bench'],
      },
    ],
    galleryHeading: 'Wardrobe Exteriors, Interiors & Carcass Builds',
    galleryIntro:
      'Switch between finished exterior door runs and open internal carcass, drawer, and dressing room details.',
    galleryFilters: ['All', 'Exterior Doors', 'Internal Fit-Outs'],
    galleryItems: WARDROBE_GALLERY_ITEMS,
    materialConsiderations: [
      { label: 'Internal Carcasses', detail: 'Crisp white, soft grey, warm linen-weave, walnut, or honey oak interior panels.' },
      { label: 'Hanging & Drawer Hardware', detail: 'Heavy-duty rails, divided walnut trays, bevel-pull drawer stacks, and soft-close hinges.' },
      { label: 'Exterior Door Styles', detail: 'Flush matte graphite, matte charcoal, mirrored glass panels, and recessed timber pulls.' },
      { label: 'Ceiling & Wall Scribing', detail: 'Exact site-measured scribes ensuring snug fitting along uneven floors and walls.' },
    ],
    ctaHeading: 'Design your tailored wardrobe',
    ctaBody: 'Tell us about your bedroom wall dimensions or walk-in room plan to start designing your ideal configuration.',
  },
  'media-walls': {
    route: '/media-walls',
    title: 'Media Walls',
    eyebrow: 'Bespoke Living Room Media Walls · Design & Supply Services',
    headline: 'Bespoke media walls that conceal clutter and anchor the room.',
    lead: 'Designed to frame your screen, accommodate linear hearths or full-wall bookcases, and house generous low-level storage without visible cables.',
    heroImage: mediaWallFireplaceImg,
    heroAlt: 'Bright modern living room with asymmetric walnut and limestone fireplace media wall',
    secondaryImage: mediaWallBookcaseImg,
    secondaryAlt: 'Wall-to-wall matte chalk library bookcase and media wall with oak backing and warm shelf LEDs',
    overviewHeading: 'Clean architectural focal points with hidden practicality',
    overviewParagraphs: [
      'A television wall often dominates a living room with trailing wires, mismatched consoles, and wasted wall height. A custom-built media wall integrates screen recesses, linear fireplaces, acoustic slatted panelling, and illuminated library bookcases into a balanced architectural elevation.',
      'From asymmetric fluted walnut and honed limestone fireplace designs to chalk-white full-wall library storage and commercial slatted joinery, our cabinetry maintains discreet cable ducts and generous hidden storage.',
    ],
    planningGuideHeading: 'Media Wall Engineering & Layout Essentials',
    planningGuidePoints: [
      {
        title: 'Screen Recess & Sightline Calibration',
        detail: 'Sized around your exact television diagonal and seated viewing height, with ventilation clearance and concealed structural backing.',
      },
      {
        title: 'Internal Conduit & Service Hatches',
        detail: 'Hidden vertical cable channels route HDMI, optical, and mains leads neatly down into ventilated base storage cupboards.',
      },
      {
        title: 'Fluted Timber Slats & Limestone Surrounds',
        detail: 'Vertical oak or walnut slatting and mineral stone panels add warmth, acoustic softness, and tactile depth around screens and hearths.',
      },
      {
        title: 'Library Bookcases & Slatted Fit-Outs',
        detail: 'Full-width open shelving with warm oak backing, dimmable shelf LEDs, and seamless lower drawers or bespoke slatted counters.',
      },
    ],
    styles: [
      {
        number: '01',
        title: 'Fluted Timber & Limestone Hearths',
        summary: 'Vertical oak or walnut slatting paired with recessed screen bays, linear hearths, and floating matte base cabinets.',
        highlights: ['Acoustic-friendly slatted timber accents', 'Heat-clearance aware hearth & TV recesses', 'Ventilated hidden equipment cupboards'],
      },
      {
        number: '02',
        title: 'Full-Wall Library & Bookcase Elevations',
        summary: 'Floor-to-ceiling matte shelving towers framed around a central screen niche above deep push-to-open drawer banks.',
        highlights: ['Warm timber backing & recessed 2700K LEDs', 'Continuous low-level living room storage', 'Adjustable display bays for art and books'],
      },
      {
        number: '03',
        title: 'Bespoke Shelving & Slatted Fit-Outs',
        summary: 'Custom architectural slatted panelling and wall-to-wall shelving adapted for home offices, studies, or commercial interiors.',
        highlights: ['Dimmable warm shelf lighting channels', 'Custom-fitted perimeter storage bays', 'Heavy-duty continuous counter & display finishes'],
      },
    ],
    galleryHeading: 'Media Wall, Library & Slatted Joinery Elevations',
    galleryIntro:
      'Filter across fluted fireplace media walls and full-wall chalk library shelving installations.',
    galleryFilters: ['All', 'Hearth & Fluted', 'Library & Shelving'],
    galleryItems: MEDIA_WALL_GALLERY_ITEMS,
    materialConsiderations: [
      { label: 'Wall Panelling', detail: 'Fluted oak and walnut veneers, charcoal vertical slats, limestone-look slabs, and chalk matte.' },
      { label: 'Cable Management', detail: 'Dedicated vertical brush ducts and removable service hatches behind base drawers.' },
      { label: 'Display Lighting', detail: 'Recessed warm LED channels angled inward to eliminate glare on screens.' },
      { label: 'Ventilation', detail: 'Hidden airflow cutouts for amplifiers, consoles, and streaming hardware.' },
    ],
    ctaHeading: 'Commission a living room media wall',
    ctaBody: 'Share your wall width, ceiling height, and equipment setup for a tailored architectural elevation proposal.',
  },
};

export const PROJECT_ITEMS: ProjectShowcaseItem[] = [
  {
    id: 'proj-sunlit-oak-kitchen',
    title: 'Warm Oak Island & Limestone Kitchen',
    category: 'Kitchens',
    summary: 'Open-plan culinary space centred around a fluted timber island with honed stone waterfall surfaces and tall larder cabinetry.',
    layoutNote: 'Island + Full-Height Wall Run',
    finishPalette: 'Natural White Oak · Honed Cream Stone · Brushed Brass',
    joineryHighlights: [
      'Fluted oak island end-panels with integrated breakfast seating',
      'Full-height concealed larder and glazed display cabinet',
      'Continuous stone splashback with under-mounted sink',
    ],
    image: heroKitchenImg,
    imageAlt: 'Sunlit bespoke kitchen with white oak island and limestone surfaces',
  },
  {
    id: 'proj-pocket-pantry',
    title: 'Pocket-Door Breakfast & Coffee Pantry',
    category: 'Kitchens',
    summary: 'Tall cream shaker pantry cupboard with retractable pocket doors opening onto warm oak shelving, marble prep counter, and spice racks.',
    layoutNote: 'Concealed Pantry + Prep Bay',
    finishPalette: 'Cream Shaker Exterior · Warm Oak Interior · Veined Marble',
    joineryHighlights: [
      'Full-height pocket doors tuck cleanly alongside inner cabinet walls',
      'Three wide solid oak-look drawers and open basket bay',
      'Integrated warm strip lighting illuminating espresso zone',
    ],
    image: kitchenPantryImg,
    imageAlt: 'Opened bespoke pocket-door breakfast pantry cupboard in bright kitchen',
  },
  {
    id: 'proj-reeded-glass-kitchen',
    title: 'Cream Shaker & Reeded Glass Dresser',
    category: 'Kitchens',
    summary: 'Tactile slim-shaker preparation run paired with a warm illuminated oak dresser featuring reeded architectural glass and travertine stone.',
    layoutNote: 'Galley Run + Tall Pantry Dresser',
    finishPalette: 'Warm Chalk Cream · Reeded Oak · Travertine Stone',
    joineryHighlights: [
      'Reeded glass tall cupboard with internal warm shelf lighting',
      'Deep triple-drawer pan banks with brass cup pulls',
      'Honed travertine upstand matching countertop',
    ],
    image: craftKitchenImg,
    imageAlt: 'Cream shaker kitchen cabinetry beside a fluted glass oak pantry',
  },
  {
    id: 'proj-cashmere-ushape',
    title: 'Cashmere U-Shaped Shaker Kitchen',
    category: 'Kitchens',
    summary: 'Wrap-around warm cashmere shaker units featuring tall oven housing, gas hob run, window sink, and matte black handles.',
    layoutNote: 'U-Shaped Ergonomic Layout',
    finishPalette: 'Warm Cashmere · Light Marble-Look Worktop · Black Hardware',
    joineryHighlights: [
      'Tall oven and microwave tower flanking the main prep run',
      'Flush black sink beneath wide horizontal window',
      'Dedicated upper boiler enclosure matching shaker doors',
    ],
    image: assetImage1,
    imageAlt: 'Warm cashmere U-shaped fitted shaker kitchen with tall oven tower',
  },
  {
    id: 'proj-herringbone-larder',
    title: 'Stone Shaker & Triple Tall Larder Run',
    category: 'Kitchens',
    summary: 'Three full-height pantry doors alongside wide triple-drawer pan banks, angled black extractor, and crisp herringbone tiling.',
    layoutNote: 'Straight Run + Triple Larder Bank',
    finishPalette: 'Stone Matte Shaker · White Herringbone Tile · Black Pulls',
    joineryHighlights: [
      'Three continuous floor-to-ceiling pantry storage towers',
      'Deep pan drawer stack centered directly below the hob',
      'Clean upstand transition to white herringbone splashback',
    ],
    image: assetImage3,
    imageAlt: 'Stone shaker kitchen with triple full-height larder cupboards and herringbone tiles',
  },
  {
    id: 'proj-slate-blue-kitchen',
    title: 'Slate Blue Matte & Marble-Effect Kitchen',
    category: 'Kitchens',
    summary: 'Contemporary flat matte slate blue cabinets contrasted with white marble-veined worktops and brushed stainless bar handles.',
    layoutNote: 'L-Shaped Cooking & Prep Zone',
    finishPalette: 'Matte Slate Blue · White Veined Countertop · Stainless Trim',
    joineryHighlights: [
      '5-burner black gas hob centered above integrated stainless oven',
      'Curved glass chimney hood over glossy light wall tiles',
      'Three-tier pan and utensil drawer stack',
    ],
    image: assetPortfolio4,
    imageAlt: 'Matte slate blue kitchen with five-burner hob and marble-effect countertops',
  },
  {
    id: 'proj-oak-island-gloss',
    title: 'White Gloss & Butcher-Block Island Suite',
    category: 'Kitchens',
    summary: 'Expansive U-shaped reflective white cabinetry wrapping a warm solid timber preparation island and wide stainless cooker zone.',
    layoutNote: 'U-Shape Perimeter + Central Timber Island',
    finishPalette: 'High-Gloss White · Solid Timber Block · Dark Worktop',
    joineryHighlights: [
      'Central thick butcher-block island for social food preparation',
      'Full-width white gloss overhead cupboards with under-lighting',
      'Contrasting dark perimeter worktop and stainless splashback',
    ],
    image: assetImage8,
    imageAlt: 'White gloss U-shaped kitchen with solid wood butcher-block island',
  },
  {
    id: 'proj-dove-grey-shaker',
    title: 'Dove Grey Glazed Dresser & Range Kitchen',
    category: 'Kitchens',
    summary: 'Traditional grey shaker cabinetry incorporating glazed display wall units, veined stone worktops, and range cooking bay.',
    layoutNote: 'Extended Galley + Glazed Upper Run',
    finishPalette: 'Dove Grey Shaker · Marble-Veined Quartz · Aged Pewter Knobs',
    joineryHighlights: [
      'Twin-bay glazed wall cabinets for stemware and tableware display',
      'Matching marble-veined countertop and full-height splashback',
      'Stepped cornice and traditional shaker panelling',
    ],
    image: assetImage11,
    imageAlt: 'Dove grey shaker kitchen with clear glazed wall cabinets and veined stone tops',
  },
  {
    id: 'proj-grey-peninsula',
    title: 'Grey Shaker Peninsula & Pendant Kitchen',
    category: 'Kitchens',
    summary: 'Social peninsula dining layout in mid-grey shaker paired with triple glass pendants and full-height oven and fridge housing.',
    layoutNote: 'Peninsula Return + Tall Appliance Wall',
    finishPalette: 'Mid-Grey Shaker · White Veined Worktop · Clear Glass Pendants',
    joineryHighlights: [
      'Peninsula overhang designed for casual breakfast seating',
      'Tall oven stack and framed American-style fridge recess',
      'Classic cornice detailing meeting ceiling height cleanly',
    ],
    image: assetImage12,
    imageAlt: 'Mid-grey shaker kitchen peninsula beneath three clear glass pendant lights',
  },
  {
    id: 'proj-concrete-slab',
    title: 'Concrete-Effect Matte Kitchen',
    category: 'Kitchens',
    summary: 'Minimalist concrete-textured doors paired with matte black handles, black composite sink, and marble-look countertop.',
    layoutNote: 'Single-Wall Open Run',
    finishPalette: 'Concrete Matte Texture · Black Hardware · Light Marble Top',
    joineryHighlights: [
      'Open under-counter appliance bay neatly beneath worktop overhang',
      'Matte black sink and swan-neck mixer tap alignment',
      'Clean induction hob and curved glass extractor setup',
    ],
    image: assetPortfolio5,
    imageAlt: 'Concrete-effect modern kitchen with black sink and induction hob',
  },
  {
    id: 'proj-cream-timber-shaker',
    title: 'Ivory Shaker & Rounded Oak Peninsula',
    category: 'Kitchens',
    summary: 'Warm cream shaker doors matched with timber-tone worktops, curved peninsula end, and tall double pantry cupboard.',
    layoutNote: 'Wrap-Around Peninsula + Tall Pantry',
    finishPalette: 'Cream Shaker · Oak-Tone Worktops · Matte Black Bar Pulls',
    joineryHighlights: [
      'Radius-curved timber worktop corner softening traffic flow',
      'Floor-to-ceiling four-door corner larder unit',
      'Black matte tap and sink contrasting warmly with wood tones',
    ],
    image: assetImage7,
    imageAlt: 'Cream shaker kitchen with oak-tone rounded peninsula worktop and double tall pantry',
  },
  {
    id: 'proj-marble-handleless',
    title: 'Light Grey Flush & Twin Oven Kitchen',
    category: 'Kitchens',
    summary: 'Clean light-grey flush doors paired with twin eye-level stainless ovens and cohesive marble-veined wall and floor surfaces.',
    layoutNote: 'L-Shape with Twin Oven Tower',
    finishPalette: 'Light Matte Grey · Veined Marble Tiles · Brushed Pulls',
    joineryHighlights: [
      'Eye-level twin oven housing flanked by full-height larders',
      'Integrated under-counter laundry bay next to window sink',
      'Wide central drawer bank below 5-burner gas hob',
    ],
    image: assetImage9,
    imageAlt: 'Light grey flush fitted kitchen with twin built-in ovens and marble tiling',
  },
  {
    id: 'proj-grey-gloss-galley',
    title: 'Graphite High-Gloss Galley Kitchen',
    category: 'Kitchens',
    summary: 'High-gloss grey wall and base units contrasted with dark countertops, tiled splashback, and generous twin-sided prep depth.',
    layoutNote: 'Narrow U-Shaped Galley',
    finishPalette: 'Graphite High Gloss · Dark Granite-Look Top · Dark Tile Floor',
    joineryHighlights: [
      'Extended left-hand breakfast and prep counter along window',
      'Seamless mirror-shine gloss doors bouncing natural garden light',
      'Recessed laundry bay positioned beside sink base unit',
    ],
    image: assetImage2,
    imageAlt: 'Graphite high-gloss galley kitchen with dark worktops and window sink',
  },
  {
    id: 'proj-stone-gloss-subway',
    title: 'Pebble Gloss & Slate Tile Kitchen',
    category: 'Kitchens',
    summary: 'Warm pebble gloss cabinets framed against slate ceramic brick tiles, brushed bar handles, and marble-effect countertops.',
    layoutNote: 'L-Shape Hob & Sink Corner',
    finishPalette: 'Warm Pebble Gloss · Slate Brick Tile · White Marble Top',
    joineryHighlights: [
      'Gloss brick backsplash contrasting crisply with light doors',
      'Symmetric three-drawer unit beside integrated oven',
      'Corner worktop return connecting sink and cooking zones',
    ],
    image: assetPortfolio6,
    imageAlt: 'Warm pebble high-gloss kitchen with slate brick splashback and gas hob',
  },
  {
    id: 'proj-compact-white-oak',
    title: 'Compact White Gloss & Timber Kitchen',
    category: 'Kitchens',
    summary: 'Space-smart U-shaped white gloss installation with warm oak-look counters and classic white bevelled brick tiles.',
    layoutNote: 'Compact U-Shape',
    finishPalette: 'White High Gloss · Timber-Effect Counter · White Subway Tile',
    joineryHighlights: [
      'Full cooking, sink, and washing machine layout in a compact footprint',
      'Warm timber-effect countertop brightening north-facing window light',
      'Clean upper storage cupboard beside wall-mounted extractor',
    ],
    image: assetImage10,
    imageAlt: 'Compact white gloss U-shaped kitchen with wood-effect worktops',
  },
  {
    id: 'proj-bridging-bedroom',
    title: 'Over-Bed Bridging & Flanking Bedroom Suite',
    category: 'Bedrooms',
    summary: 'Floor-to-ceiling matte grey wardrobes wrapping cleanly around a central bed alcove with four overhead bridging lockers.',
    layoutNote: '7-Door Bridging Wall',
    finishPalette: 'Matte Graphite Grey · Herringbone Oak Floor · Flush Slab',
    joineryHighlights: [
      'Left triple-door and right twin-door hanging towers',
      'Four overhead bridging cupboards maximizing headboard wall space',
      'Uniform minimal vertical shadow lines without bulky trim',
    ],
    image: assetBedroom3,
    imageAlt: 'Matte grey over-bed bridging wardrobe system across bedroom wall',
  },
  {
    id: 'proj-oatmeal-fluted-suite',
    title: 'Warm Oatmeal Suite & Fluted Bronze Glass Cabinet',
    category: 'Bedrooms',
    summary: 'Floor-to-ceiling oatmeal matte wardrobes accented with warm perimeter strip lighting, floating oak nightstands, and a fluted bronze glass end tower.',
    layoutNote: 'Full Wall Run + Illuminated Display End',
    finishPalette: 'Warm Oatmeal Matte · Fluted Bronze Glass · Natural Oak',
    joineryHighlights: [
      'Continuous floor-to-ceiling doors with upper top lockers',
      'Backlit fluted bronze glass accessory & display tower',
      'Cantilevered solid-look oak bedside drawer tables',
    ],
    image: bedroomLinenImg,
    imageAlt: 'Sunlit master bedroom with oatmeal matte wardrobes and fluted bronze glass end cabinet',
  },
  {
    id: 'proj-loft-eaves-suite',
    title: 'Angled Cashmere Loft-Eaves Bedroom Storage',
    category: 'Bedrooms',
    summary: 'Attic bedroom fitted wardrobes precisely bevelled and scribed to match dual roof slopes beneath a skylight.',
    layoutNote: 'Pitched Roofline Built-In Run',
    finishPalette: 'Warm Cashmere Matte · Slim Brushed Brass Pulls · Light Oak',
    joineryHighlights: [
      'Custom pitch-angle doors tailored to uneven attic eaves',
      'Minimal vertical brushed brass pulls emphasizing ceiling height',
      'Zero wasted corner depth beneath sloping rafters',
    ],
    image: bedroomLoftEavesImg,
    imageAlt: 'Loft conversion bedroom with matte cashmere wardrobes scribed along sloped ceiling',
  },
  {
    id: 'proj-parchment-bedroom',
    title: 'Parchment & Floating Oak Bedroom Suite',
    category: 'Bedrooms',
    summary: 'Floor-to-ceiling wardrobe wall integrated seamlessly behind a bespoke headboard divide and cantilevered oak bedside units.',
    layoutNote: 'Partition Headboard + Wall Cabinetry',
    finishPalette: 'Matte Parchment · Natural Oak · Soft Linen',
    joineryHighlights: [
      'Full-height perimeter storage with overhead bridging units',
      'Integrated vanity mirror alcove between cabinetry towers',
      'Floating oak nightstands concealing bedside wiring',
    ],
    image: heroBedroomImg,
    imageAlt: 'Sunlit bedroom with floor-to-ceiling parchment cabinetry and floating oak bedside drawers',
  },
  {
    id: 'proj-almond-dressing',
    title: 'Almond Matte Wardrobe & Vanity Alcove',
    category: 'Bedrooms',
    summary: 'Floor-to-ceiling fitted bedroom run in matte almond with full-height recessed timber pulls and an illuminated dressing niche.',
    layoutNote: 'Full Wall Fitted Run + Vanity Bay',
    finishPalette: 'Matte Almond · Warm Oak Pulls · Brushed Bronze Mirror',
    joineryHighlights: [
      'Custom recessed vertical oak handles spanning door heights',
      'Integrated backlit mirror and single-drawer dressing desk',
      'Flush top lockers maximizing storage right to ceiling line',
    ],
    image: craftWardrobeImg,
    imageAlt: 'Custom almond fitted bedroom wardrobes with timber pulls and dressing niche',
  },
  {
    id: 'proj-mirrored-sliding',
    title: 'Charcoal & Mirrored Sliding Wardrobe',
    category: 'Wardrobes',
    summary: 'Three-panel sliding wardrobe in matte charcoal featuring a full-height central mirror positioned beside a double bed.',
    layoutNote: 'Compact Walkway Sliding System',
    finishPalette: 'Matte Charcoal · Full-Length Mirror · Minimal Track Trim',
    joineryHighlights: [
      'Zero outward door swing preserves tight bedside clearance',
      'Full mirror expands daylight reflection across the bedroom',
      'Clean matte frame housing tall internal rail and drawer bays',
    ],
    image: assetBedroom1,
    imageAlt: 'Charcoal sliding bedroom wardrobe with central mirror beside bed',
  },
  {
    id: 'proj-alcove-graphite-wardrobe',
    title: 'Flush 4-Door Alcove Matte Wardrobe',
    category: 'Wardrobes',
    summary: 'Four-door matte graphite fitted wardrobe scribed edge-to-edge inside a bedroom recess for a seamless flush look.',
    layoutNote: 'Wall-to-Wall Recessed Fit',
    finishPalette: 'Matte Graphite · Recessed Scribe Trim · Flush Slab',
    joineryHighlights: [
      'Exact perimeter scribing along both walls and ceiling line',
      'Handleless aesthetic with crisp even vertical reveals',
      'High-capacity hanging and folded storage inside',
    ],
    image: assetBedroom2,
    imageAlt: 'Four-door matte graphite fitted wardrobe scribed wall-to-wall inside alcove',
  },
  {
    id: 'proj-hinged-interior-build',
    title: 'Hinged Wardrobe Internal Bays & Drawers',
    category: 'Wardrobes',
    summary: 'Open-door internal view showing two hanging rail bays, a central five-shelf folding tower, and integrated bevel-pull drawers.',
    layoutNote: '3-Compartment Custom Interior',
    finishPalette: 'Warm Grey Interior · Soft-Close Metal Rails · Handleless Drawers',
    joineryHighlights: [
      'Central linen shelving stack flanked by hanging bays',
      'Twin recessed soft-close drawers built into left compartment',
      'High top luggage shelf running full width above rails',
    ],
    image: assetBedroom4,
    imageAlt: 'Open fitted hinged wardrobe displaying custom hanging rails, central shelving, and internal drawers',
  },
  {
    id: 'proj-walnut-dressing-trays',
    title: 'Honey Walnut Drawer Trays & Lit Shoe Racks',
    category: 'Wardrobes',
    summary: 'Close-up internal joinery combining brass-handled watch and belt drawers, illuminated sloped footwear shelving, and double shirt rails.',
    layoutNote: 'Dressing Room Internal Architecture',
    finishPalette: 'Honey Walnut · Warm Strip LEDs · Brushed Brass Pulls',
    joineryHighlights: [
      'Compartmentalized pull-out velvet/timber jewellery & belt drawer',
      'Angled stepped shoe shelves with warm concealed overhang lights',
      'Double-tier garment hanging maximizing shirt & jacket storage',
    ],
    image: wardrobeDressingImg,
    imageAlt: 'Walk-in wardrobe walnut pull-out accessory tray with backlit shoe shelves',
  },
  {
    id: 'proj-triple-carcass-frame',
    title: 'Triple-Bay Sliding Carcass & Drawer Banks',
    category: 'Wardrobes',
    summary: 'On-site structural carcass build highlighting three storage columns with twin lower drawer pairs and continuous overhead shelving.',
    layoutNote: 'Triple-Zone Structural Frame',
    finishPalette: 'Crisp White Interior · Dark Outer End Panels · Aluminum Track',
    joineryHighlights: [
      'Four integrated soft-close drawers split across left and right bays',
      'Open shoe and folded storage zone in central bay',
      'Heavy-duty ceiling-to-floor outer track framing',
    ],
    image: assetBedroom5,
    imageAlt: 'Triple-bay fitted wardrobe carcass frame showing white shelving and lower drawer banks',
  },
  {
    id: 'proj-honey-oak-walkin',
    title: 'Honey Oak Walk-In Dressing Room',
    category: 'Wardrobes',
    summary: 'Dedicated dressing suite combining double-tier hanging rails, illuminated knitwear shelving, upper closed cupboards, and a central island.',
    layoutNote: 'U-Shaped Walk-In + Central Drawer Island',
    finishPalette: 'Honey Oak · Soft Chalk Top Doors · Clear Display Glass',
    joineryHighlights: [
      'Central glass-topped island for watches and accessories',
      'Continuous warm vertical LED channels across open bays',
      'Tailored boot, handbag, and folded knitwear compartments',
    ],
    image: heroWardrobeImg,
    imageAlt: 'Walk-in dressing room with honey oak shelving and glass-topped central island',
  },
  {
    id: 'proj-fluted-media-wall',
    title: 'Fluted Oak Hearth & Media Elevation',
    category: 'Media Walls',
    summary: 'Full-wall living room installation framing a recessed screen and wide hearth between backlit display alcoves and hidden base cupboards.',
    layoutNote: 'Full Wall Elevation with Recessed Hearth',
    finishPalette: 'Fluted European Oak · Chalk Matte Doors · Honed Plinth',
    joineryHighlights: [
      'Recessed screen housing with hidden cable ducts and ventilation',
      'Symmetrical backlit alcoves with warm 2700K shelf strips',
      'Push-to-open matte base cabinets concealing media hardware',
    ],
    image: heroMediaWallImg,
    imageAlt: 'Bright living room with fluted oak media wall, recessed hearth, and lit shelves',
  },
  {
    id: 'proj-walnut-limestone-media',
    title: 'Walnut Slat & Limestone Hearth Media Wall',
    category: 'Media Walls',
    summary: 'Floor-to-ceiling asymmetric living room elevation merging honed limestone hearth framing, fluted walnut cabinetry, and glowing side alcoves.',
    layoutNote: 'Asymmetric Fireplace + Floating Plinth',
    finishPalette: 'Fluted Walnut · Honed Limestone Matte · Warm 2700K LED',
    joineryHighlights: [
      'Recessed wide hearth anchored beneath seamless stone surround',
      'Continuous fluted timber low-level cabinetry spanning full wall',
      'Concealed HDMI, soundbar, and router channels',
    ],
    image: mediaWallFireplaceImg,
    imageAlt: 'Modern sunlit living room with walnut and limestone fireplace media wall',
  },
  {
    id: 'proj-chalk-library-media',
    title: 'Chalk Matte Wall-to-Wall Bookcase & Media Recess',
    category: 'Media Walls',
    summary: 'Expansive architectural library wall pairing crisp chalk-white open shelves with warm oak backing and deep handleless base drawers.',
    layoutNote: 'Library Wall + Low Drawer Bank',
    finishPalette: 'Chalk Matte Lacquer · Natural Oak Backing · Warm Shelf LEDs',
    joineryHighlights: [
      'Centered television recess framed organically inside full book wall',
      'Eight push-to-open low storage drawers running floor length',
      'Soft overhead recessed illumination across every shelf bay',
    ],
    image: mediaWallBookcaseImg,
    imageAlt: 'Chalk white architectural wall-to-wall bookcase media wall with warm oak backing',
  },
  {
    id: 'proj-utility-shelving',
    title: 'Utility & Open-Shelving Kitchenette',
    category: 'Utility & Commercial',
    summary: 'Practical utility room installation combining framed upper open storage shelves, microwave housing, walnut-tone worktop, and deep sink.',
    layoutNote: 'Single-Wall Utility Fit-Out',
    finishPalette: 'Grey Structural Framing · White Doors · Walnut-Tone Worktop',
    joineryHighlights: [
      'Multi-tier open wall shelving maximizing vertical wall capacity',
      'Built-in microwave alcove above chilled appliance bay',
      'Hardwearing dark timber-look counter with stainless drainer sink',
    ],
    image: assetImage13,
    imageAlt: 'Utility room kitchenette with grey open wall shelving and walnut-tone worktop',
  },
  {
    id: 'proj-slatted-commercial',
    title: 'Bespoke Slatted Counter & Wall Shelving Fit-Out',
    category: 'Utility & Commercial',
    summary: 'Custom counter with vertical charcoal slatted panelling, framed white front inlay, and precision wall-to-wall storage shelving bays.',
    layoutNote: 'Reception Counter + Full-Perimeter Shelving',
    finishPalette: 'Charcoal Acoustic Slats · Matte White Framing · Grey Trim',
    joineryHighlights: [
      'Slatted vertical architectural panelling along front counter',
      'Full-room perimeter storage shelving measured to ceiling grid',
      'Durable continuous serving and workspace surface',
    ],
    image: assetImage15,
    imageAlt: 'Bespoke slatted front service counter and extensive fitted wall shelving',
  },
  {
    id: 'proj-anthracite-handleless',
    title: 'Anthracite Handleless & Under-Cabinet LED Kitchen',
    category: 'Kitchens',
    summary: 'Flush matte charcoal handleless kitchen featuring warm task strip lighting, black angled chimney extractor, built-in oven, and herringbone oak floor.',
    layoutNote: 'L-Shape Handleless + Laundry Alcove',
    finishPalette: 'Matte Anthracite · Light Veined Worktop · Warm Task LEDs',
    joineryHighlights: [
      'Continuous horizontal handleless shadow lines across base units',
      'Warm recessed LED lighting along entire wall cabinet soffit',
      'Integrated under-counter laundry appliance recess',
    ],
    image: assetKitchenAnthracite,
    imageAlt: 'Anthracite matte handleless L-shaped kitchen with warm under-cabinet LEDs',
  },
  {
    id: 'proj-taupe-vaulted',
    title: 'Taupe Handleless Vaulted Extension Kitchen',
    category: 'Kitchens',
    summary: 'Open-plan rear extension kitchen in warm cashmere taupe handleless fronts set beneath a pitched ceiling and broad sliding garden patio doors.',
    layoutNote: 'Vaulted Extension Wall & Return Run',
    finishPalette: 'Warm Taupe Handleless · Grey Grip Rails · Concrete-Effect Top',
    joineryHighlights: [
      'True handleless rail profiles cut cleanly around corner return',
      '5-burner gas hob centered beneath flush wall extractor',
      'Seamless sightline flow onto rear garden patio sliders',
    ],
    image: assetKitchenTaupeVaulted,
    imageAlt: 'Taupe handleless fitted kitchen installed inside a vaulted ceiling home extension',
  },
  {
    id: 'proj-sage-shaker',
    title: 'Sage Green Shaker & American Fridge Suite',
    category: 'Kitchens',
    summary: 'Muted sage green traditional shaker kitchen tailored around a tall American-style fridge-freezer, microwave/oven stack, and crisp marble-look tops.',
    layoutNote: 'Tall Appliance Housing + Patio Wall',
    finishPalette: 'Matte Sage Green · Matte Black Handles · Light Veined Countertop',
    joineryHighlights: [
      'Top-bridged housing wrapping wide side-by-side fridge-freezer',
      'Eye-level built-in microwave and single oven tower',
      'Coordinated timber-tone herringbone flooring through patio extension',
    ],
    image: assetKitchenSageShaker,
    imageAlt: 'Sage green shaker fitted kitchen wrapping tall American fridge-freezer and built-in oven stack',
  },
  {
    id: 'proj-concrete-lshape',
    title: 'Concrete-Effect L-Shape & Veined Stone Kitchen',
    category: 'Kitchens',
    summary: 'Textured concrete-look slab fronts paired with dramatic marble-veined worktops, induction hob, matte black sink, and angled cooker hood.',
    layoutNote: 'Compact Open-Plan L-Shape',
    finishPalette: 'Textured Concrete Slab · Veined Marble Surface · Matte Black Hood',
    joineryHighlights: [
      'Clean mason’s mitre return connecting sink and cooking walls',
      'Integrated under-counter built-in oven and three-drawer pack',
      'Matched concrete wall cupboards flanking black chimney extractor',
    ],
    image: assetKitchenConcreteL,
    imageAlt: 'Concrete-effect textured L-shaped kitchen with marble-veined countertop and induction hob',
  },
  {
    id: 'proj-grey-utility-run',
    title: 'Compact Matte Grey Shaker Galley & Utility',
    category: 'Utility & Commercial',
    summary: 'Straight matte grey shaker preparation and utility run topped with dark slate-look worktops, drainer sink, and gas cooking bay.',
    layoutNote: 'Single-Wall Galley & Utility Run',
    finishPalette: 'Matte Mid-Grey Shaker · Dark Slate Worktop · Brushed Pulls',
    joineryHighlights: [
      'Clean straight cabinetry alignment along compact utility wall',
      'Full inset stainless steel sink and monobloc tap fitting',
      'Matched upper wall cupboards for pantry and cleaning storage',
    ],
    image: assetKitchenGreyUtility,
    imageAlt: 'Compact matte grey shaker galley kitchen run with dark worktop and stainless sink',
  },
  {
    id: 'proj-cream-corner-bridge',
    title: 'Cream L-Shaped Fitted Bedroom & Over-Bed Storage',
    category: 'Bedrooms',
    summary: 'Full-room cream L-shaped corner fitted bedroom combining seamless overhead bridge lockers with warm recessed LED spotlights above the headboard.',
    layoutNote: 'Corner L-Shape + Over-Bed Bridge',
    finishPalette: 'Warm Satin Cream · Warm Recessed LEDs · Brushed Steel Handles',
    joineryHighlights: [
      'Corner-turning full-height hanging tower beside bay window blinds',
      'Matching bedside drawer chests flanking recessed bed zone',
      'Continuous overhead cupboards capturing full ceiling height',
    ],
    image: assetBedroomCreamBridge,
    imageAlt: 'Warm cream L-shaped fitted bedroom suite with over-bed bridging cupboards and backlit headboard',
  },
  {
    id: 'proj-wardrobe-dressing-tv',
    title: 'Backlit Open Dressing Wall & Recessed TV Niche',
    category: 'Wardrobes',
    summary: 'Custom dressing room elevation pairing illuminated vertical hanging columns, folded-garment cubes, handleless drawers, and a central TV wall.',
    layoutNote: 'Open-Plan Dressing & Media Wall',
    finishPalette: 'Warm Neutral Oak · Concealed Vertical LEDs · Matte Drawers',
    joineryHighlights: [
      'Integrated recessed LED strips illuminating left & right hanging bays',
      'Central multi-tier open shelving columns flanking built-in screen space',
      'Six continuous soft-close drawers along base elevation',
    ],
    image: assetWardrobeDressingTv,
    imageAlt: 'Open-shelving backlit dressing wall with hanging bays, folded shelves, and integrated TV niche',
  },
  {
    id: 'proj-wardrobe-three-bay-drawers',
    title: 'Triple-Bay Open Wardrobe & Six-Drawer Carcass',
    category: 'Wardrobes',
    summary: 'Measured three-compartment wardrobe carcass with chrome hanging rails, six integrated soft-close drawers, central display shelves, and top boxes.',
    layoutNote: 'Three-Bay Internal Build',
    finishPalette: 'Crisp Matte White · Chrome Hanging Rails · Handleless Drawers',
    joineryHighlights: [
      'Two deep three-drawer stacks built cleanly beneath side hanging bays',
      'Full-height top compartments sized for seasonal luggage & bedding',
      'Dedicated central shelf tower for knitwear and footwear boxes',
    ],
    image: assetWardrobeThreeBay,
    imageAlt: 'Three-bay internal fitted wardrobe carcass with chrome hanging rails and six drawers',
  },
  {
    id: 'proj-media-slatted-vitrine',
    title: 'Backlit Slatted Media Wall & Dark Bronze Vitrine',
    category: 'Media Walls',
    summary: 'Refined living room elevation blending vertical backlit oak slatting, soundbar housing, handleless base cupboards, and a dark bronze glass display cabinet.',
    layoutNote: 'Asymmetric Slatted TV Wall + Glazed Tower',
    finishPalette: 'Warm Oak Vertical Slats · Tinted Bronze Glass · White Matte Base',
    joineryHighlights: [
      'Vertical acoustic-look slatting washed with warm edge LEDs',
      'Full-height aluminium-framed smoked glass display vitrine with internal lights',
      'Recessed horizontal soundbar slot and handleless low cupboards',
    ],
    image: assetMediaWallSlattedVitrine,
    imageAlt: 'Living room media wall featuring backlit slatted timber slats and smoked glass vitrine cabinet',
  },
];

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'cs-cream-fitted-bedroom',
    title: 'Cream L-Shaped Fitted Bedroom & Over-Bed Storage — Birmingham',
    subtitleTag: 'Case Study 01 · Bedroom Wardrobes & Over-Bed Bridge System',
    badges: {
      category: 'Bedroom Wardrobes',
      layout: 'L-Shaped Corner + Over-Bed Bridge',
      finish: 'Ivory / Cream Matte Slab · Brushed Steel',
      services: 'Design, Supply & Full Installation',
    },
    challenge:
      'Maximising full-height clothing and bedding storage around a bay-window bedroom without making the central bed zone feel enclosed or tight.',
    solution:
      'We planned a seamless L-shaped run of floor-to-ceiling cream hinged wardrobes connected via high-level over-bed bridging cupboards and matching bedside drawer chests. Soft recessed LED spotlights wash the headboard wall cleanly while keeping floor space open for a storage ottoman.',
    specs: [
      { label: 'Doors / Cabinetry', value: 'Ivory / cream matte slab hinged doors, scribes to walls & ceiling' },
      { label: 'Configuration', value: 'L-shaped full-height corner bay + 4-door overhead bridge unit' },
      { label: 'Handles & Lighting', value: 'Brushed silver bar handles & recessed warm bridge spotlights' },
      { label: 'Storage Additions', value: 'Matching fitted bedside drawer chests & ceiling-height shelving' },
    ],
    coverImage: assetBedroomCreamBridge,
    coverImageAlt:
      'Cream L-shaped fitted wardrobes and over-bed bridge cupboards with warm LED spotlights switched on',
    secondaryCoverImage: assetAzaBirminghamPoster,
    secondaryCoverAlt:
      'AZA Kitchen & Bedroom Birmingham fitted bedroom promotional showcase graphic',
    videos: [
      {
        id: 'cs1-vid-2',
        label: 'Walkthrough Video — Bay-Window & Corner Scale',
        caption: 'On-site walkthrough showing bay-window clearance, brushed steel bar handles, and seamless L-shaped bridging alignment.',
        videoSrc: video9Url,
      },
    ],
  },
  {
    id: 'cs-concrete-grey-kitchen',
    title: 'Compact Concrete-Grey Matte Kitchen (Design-to-Install) — Birmingham',
    subtitleTag: 'Case Study 02 · Urban Concrete Slab Range',
    badges: {
      category: 'Kitchens',
      layout: 'Compact L-Shaped Run',
      finish: 'Concrete-Grey Matte Slab · Black Hardware',
      services: 'Design, Supply & Full Installation',
    },
    challenge:
      'Fitting full cooking, dishwashing, food preparation, and laundry capacity into a narrow compact room without darkening the interior.',
    solution:
      'We paired textured concrete-grey matte slab fronts with bright white marble-effect worktops to reflect natural window light across the worktop. Matte black D-bar handles, a black composite sink, and an angled black cooker hood create crisp cohesion alongside dedicated under-counter space for a washing machine.',
    specs: [
      { label: 'Doors / Cabinetry', value: 'Concrete-grey matte flat slab doors with colour-matched plinths' },
      { label: 'Worktops & Sink', value: 'White veined marble-effect laminate worktops, black composite sink & swan-neck tap' },
      { label: 'Handles & Extraction', value: 'Matte black D-bar handles & black angled chimney cooker hood' },
      { label: 'Appliances Integrated', value: 'Built-in electric oven, 4-zone electric hob & under-counter laundry bay' },
    ],
    coverImage: assetKitchenConcreteL,
    coverImageAlt:
      'Finished vision of the compact concrete-grey matte L-shaped kitchen with light oak flooring and clean walls',
    videos: [
      {
        id: 'cs2-vid-7',
        label: 'Installation Sign-Off Walkthrough (Pre-Flooring Handover)',
        caption: 'Real handover walkthrough recorded right after cabinet fitting prior to finished floor laying.',
        videoSrc: video14Url,
      },
    ],
  },
  {
    id: 'cs-luxury-cashmere-slim-shaker',
    title: 'Luxury Cashmere Slim-Shaker Kitchen with Twin Ovens — Birmingham',
    subtitleTag: 'Case Study 03 · Flagship Luxury Slim Shaker',
    badges: {
      category: 'Kitchens',
      layout: 'Full Appliance Wall + Glazed Uppers',
      finish: 'Cashmere Slim Shaker · Brushed Brass',
      services: 'Design, Supply & Full Installation',
    },
    challenge:
      'Creating a warm, architectural family kitchen offering extensive cold storage, twin cooking elevations, and backlit glassware display without crowding the room.',
    solution:
      'We engineered a floor-to-ceiling tall appliance wall housing twin built-in ovens plus an integrated microwave and coffee unit right beside a side-by-side American fridge-freezer. Upper glass-fronted display units, beige marble-effect worktops with full-height splashback, and a brushed brass swan-neck tap elevate the calm cashmere cabinetry.',
    specs: [
      { label: 'Doors / Cabinetry', value: 'Cashmere slim-frame Shaker doors & glazed wall display cupboards' },
      { label: 'Worktops / Splashback', value: 'Beige marble-effect stone surfaces & continuous full-height splashback' },
      { label: 'Handles & Tapware', value: 'Brushed brass handles & brass swan-neck mixer tap' },
      { label: 'Appliances Integrated', value: 'Twin ovens, integrated microwave/coffee unit, side-by-side fridge-freezer, 5-burner gas hob & black hood' },
    ],
    videos: [
      {
        id: 'cs3-vid-6',
        label: 'Flagship Walkthrough — Tall Appliance Bank & Glazed Cabinets',
        caption: 'Complete walkthrough of the installed tall oven, microwave, and American fridge wall.',
        videoSrc: video13Url,
      },
    ],
  },
  {
    id: 'cs-sage-shaker-kitchen',
    title: 'Sage Green Shaker Kitchen with Brushed Brass — Birmingham',
    subtitleTag: 'Case Study 04 · Traditional & Modern Shaker Styles',
    badges: {
      category: 'Kitchens',
      layout: 'L-Shaped Run + Tall Appliance Tower',
      finish: 'Matte Sage Green Shaker · Brass or Black',
      services: 'Design, Supply & Full Installation',
    },
    challenge:
      'Delivering timeless Shaker warmth in an everyday family room while cleanly housing a wide stainless American fridge-freezer, stacked ovens, and freestanding laundry.',
    solution:
      'Deep sage green Shaker cabinetry frames an eye-level oven and microwave tower beside tall side-by-side refrigeration, paired with marble-effect tops and white square tiling. As shown in our Style Catalog, the same layout can also be specified with matte black hardware and warm under-cabinet LED strips.',
    specs: [
      { label: 'Doors / Cabinetry', value: 'Matte sage green framed Shaker doors with tall fridge bridge framing' },
      { label: 'Worktops / Splashback', value: 'White marble-effect worktops with white square tiled backsplash' },
      { label: 'Handles & Hardware', value: 'Brushed brass bar handles (also available in matte black + under-cabinet LEDs)' },
      { label: 'Appliances Integrated', value: 'Tall stainless American fridge-freezer, eye-level oven & microwave tower, 4-burner gas hob, concealed hood & under-window washing machine' },
    ],
    coverImage: assetKitchenSageShaker,
    coverImageAlt:
      'Sage green Shaker kitchen catalog variation with matte black hardware (toggle shows LED lighting on)',
    alternateToggleImage: assetKitchenSageShakerAlt,
    alternateToggleAlt:
      'Sage green Shaker kitchen variation with warm under-cabinet LED strip lighting and spotlights turned on',
    videos: [
      {
        id: 'cs4-vid-8',
        label: 'Primary Walkthrough — Sage Green & Brushed Brass Fit-Out',
        caption: 'Clean finished room showing American fridge-freezer surround, eye-level oven stack, and brass accents.',
        videoSrc: video7Url,
      },
      {
        id: 'cs4-vid-5',
        label: 'Secondary Real-Home Showcase — Sage Shaker with Silver Handles',
        caption: 'Captured immediately upon fitting completion (note protective film still on the angled extractor hood) showing freestanding laundry and silver bar handles.',
        videoSrc: video12Url,
      },
    ],
  },
  {
    id: 'cs-ushaped-cashmere-feature-kitchens',
    title: 'U-Shaped Cashmere Handleless & Feature-Splashback Kitchens — Birmingham',
    subtitleTag: 'Case Study 05 · Handleless Gloss & Bespoke Glass Splashback',
    badges: {
      category: 'Kitchens',
      layout: 'U-Shaped Peninsula Layouts',
      finish: 'Cashmere High-Gloss / Matte Slab',
      services: 'Design, Supply & Full Installation',
    },
    challenge:
      'Introducing sociable peninsula seating, rich surface contrast, and a distinctive focal point behind the cooker across two U-shaped family rooms.',
    solution:
      'In our cashmere handleless project, dark concrete-effect laminate tops wrap into a breakfast peninsula beneath a bright overhead skylight and split-face stone backsplash. In our matte cashmere bar-handle project, white veined marble counters meet an emerald/teal and gold abstract glass splashback behind the 4-burner hob.',
    specs: [
      { label: 'Doors / Cabinetry', value: 'U-shaped cashmere/stone handleless gloss OR matte cashmere with steel bar handles' },
      { label: 'Worktops / Splashback', value: 'Dark concrete-effect peninsula & split-face stone OR white marble & emerald-gold glass feature splashback' },
      { label: 'Architectural Details', value: 'Skylight ceiling illumination & peninsula overhang seating' },
      { label: 'Appliances Integrated', value: '5-burner or 4-burner gas hobs, black chimney hoods, built-in ovens & stainless steel sink' },
    ],
    videos: [
      {
        id: 'cs5-vid-1',
        label: 'Video Walkthrough A — High-Gloss Cashmere Peninsula & Skylight',
        caption: 'Captured immediately upon fitting completion (protective film still visible on the peninsula end panel).',
        videoSrc: video8Url,
      },
      {
        id: 'cs5-vid-4',
        label: 'Video Walkthrough B — Matte Cashmere & Emerald Glass Splashback',
        caption: 'Real finished U-shaped kitchen pairing brushed steel handles with an emerald/teal and gold hob feature splashback.',
        videoSrc: video11Url,
      },
    ],
  },
];

export const INSTALLATION_VIDEOS: VideoShowcaseItem[] = [
  {
    id: 'vid-6',
    title: 'Luxury Cashmere Slim-Shaker Kitchen & Double Oven Wall',
    category: 'Kitchens',
    duration: '0:15',
    orientation: 'portrait',
    summary: 'Flagship walkthrough of a luxury cashmere slim-shaker kitchen featuring tall double ovens, built-in microwave/coffee unit, side-by-side fridge-freezer, and upper glazed cabinets.',
    finishPalette: 'Cashmere Slim Shaker · Brushed Brass · Beige Marble Surfaces',
    videoSrc: video13Url,
  },
  {
    id: 'vid-8',
    title: 'Sage Green Shaker Kitchen with Brushed Brass Accents',
    category: 'Kitchens',
    duration: '0:45',
    orientation: 'portrait',
    summary: 'Clean finished L-shaped sage green shaker kitchen housing a stainless American fridge-freezer, eye-level oven and microwave tower, gas hob, concealed hood, and under-window washing machine.',
    finishPalette: 'Matte Sage Shaker · Brushed Brass · White Square Tiles',
    videoSrc: video7Url,
  },
  {
    id: 'vid-2',
    title: 'Cream L-Shaped Fitted Bedroom & Over-Bed Bridge System',
    category: 'Bedrooms',
    duration: '0:48',
    orientation: 'landscape',
    summary: 'On-site walkthrough of a floor-to-ceiling cream fitted bedroom with L-shaped robes, over-bed bridging cupboards, brushed silver bar handles, matching bedside chests, and bay window.',
    finishPalette: 'Satin Cream Slab · Brushed Silver Pulls · Bay Window Suite',
    videoSrc: video9Url,
  },
  {
    id: 'vid-4',
    title: 'Matte Cashmere Kitchen & Emerald Glass Feature Splashback',
    category: 'Kitchens',
    duration: '0:50',
    orientation: 'landscape',
    summary: 'U-shaped matte light-grey/cashmere kitchen with brushed steel bar handles, veined marble tops, and a striking emerald/teal and gold glass splashback behind the 4-burner hob.',
    finishPalette: 'Matte Cashmere · Emerald & Gold Glass Splashback · Steel Pulls',
    videoSrc: video11Url,
  },
  {
    id: 'vid-1',
    title: 'High-Gloss Cashmere Handleless Peninsula Kitchen (Freshly Fitted)',
    category: 'Kitchens',
    duration: '0:59',
    orientation: 'portrait',
    summary: 'Captured immediately upon fitting completion (protective film still visible on peninsula end panel). Features dark grey concrete tops, split-face stone splashback, 5-burner hob, and skylight.',
    finishPalette: 'Cashmere High-Gloss Handleless · Dark Concrete Top · Skylight',
    videoSrc: video8Url,
  },
  {
    id: 'vid-5',
    title: 'Sage Green Shaker Lived-In Kitchen & Laundry Space (Handover)',
    category: 'Kitchens',
    duration: '0:38',
    orientation: 'portrait',
    summary: 'Captured immediately upon fitting completion (protective blue wrap still on extractor hood). L-shaped sage Shaker cabinetry with silver bar handles, marble-effect tops, and washing machine.',
    finishPalette: 'Matte Sage Shaker · Silver Bar Handles · Marble-Effect Worktop',
    videoSrc: video12Url,
  },
  {
    id: 'vid-7',
    title: 'Compact Concrete-Grey Matte Kitchen (Before Flooring Handover)',
    category: 'Kitchens',
    duration: '0:07',
    orientation: 'landscape',
    summary: 'Installation sign-off walkthrough paired with our Design-to-Install visualization: concrete-grey matte slab doors, black bar handles, white marble worktops, black sink & electric hob.',
    finishPalette: 'Concrete-Grey Matte Slab · Black Hardware · Pre-Flooring Handover',
    videoSrc: video14Url,
  },
  {
    id: 'vid-port-3',
    title: 'Extended Cashmere Shaker Kitchen & Timber Peninsula',
    category: 'Kitchens',
    duration: '1:51',
    orientation: 'landscape',
    summary: 'End-to-end tour of a generous shaker kitchen featuring curved timber peninsula return, double larder cupboards, American fridge wall, and patterned oak floor.',
    finishPalette: 'Cashmere Shaker · Warm Timber Worktop · Full Larder Run',
    videoSrc: video3Url,
  },
  {
    id: 'vid-port-4',
    title: 'Six-Door Woodgrain Floor-to-Ceiling Wardrobe',
    category: 'Wardrobes',
    duration: '0:49',
    orientation: 'landscape',
    summary: 'Wall-to-wall textured woodgrain six-door hinged wardrobe scribed cleanly across a bedroom alcove with long brushed stainless handles.',
    finishPalette: 'Natural Driftwood Grain · Full-Height Hinged Doors · Steel Handles',
    videoSrc: video4Url,
  },
  {
    id: 'vid-port-5',
    title: 'Cream Gloss L-Shape Kitchen & Tall Oven Stack',
    category: 'Kitchens',
    duration: '0:21',
    orientation: 'landscape',
    summary: 'Walkthrough of a gleaming cream gloss L-shaped kitchen paired with black glass splashbacks, tall integrated oven and microwave tower, and herringbone floor.',
    finishPalette: 'Cream High Gloss · Black Glass Splashback · Dark Stone Tops',
    videoSrc: video5Url,
  },
  {
    id: 'vid-port-6',
    title: 'Charcoal Shaker Island & Tall Oven Kitchen Fit-Out',
    category: 'Kitchens',
    duration: '0:31',
    orientation: 'landscape',
    summary: 'Rich matte charcoal shaker cabinetry with brushed brass hardware, contrasting white marble-effect island, and tall double oven & larder column.',
    finishPalette: 'Matte Charcoal Shaker · Brushed Brass Knobs · White Island',
    videoSrc: video6Url,
  },
  {
    id: 'vid-port-2',
    title: 'High-Gloss Cream & Grey Tiled Galley Kitchen',
    category: 'Kitchens',
    duration: '0:53',
    orientation: 'portrait',
    summary: 'Bright glossy cream wall and drawer units fitted cleanly alongside grey marble wall tiling, matte dark concrete counters, and a curved black glass hood.',
    finishPalette: 'Cream High Gloss · Grey Marbled Wall Tile · Black Glass Hood',
    videoSrc: video2Url,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-consultation',
    category: 'Design & Consultation',
    question: 'How does the initial design consultation work?',
    answer:
      'You start by submitting an enquiry with the room or rooms you are planning, approximate dimensions if known, and your preferred design direction. We then arrange a detailed consultation to discuss layout priorities, storage needs, material options, and next steps for a full site survey.',
  },
  {
    id: 'faq-survey',
    category: 'Design & Consultation',
    question: 'Do you take exact measurements before manufacturing?',
    answer:
      'Yes. Before any cabinetry enters production, a technical site survey records exact wall runs, ceiling heights, floor levels, alcoves, plumbing points, and electrical positions so everything is fabricated to fit your space cleanly.',
  },
  {
    id: 'faq-kitchen-layouts',
    category: 'Kitchens',
    question: 'Can you design kitchens for awkward corners or older properties?',
    answer:
      'Yes. Because cabinetry is planned around your room rather than relying purely on fixed standard gaps, we can design around chimney breasts, uneven walls, angled corners, boiler housings, and varying ceiling heights using custom infill scribers and clever corner mechanisms.',
  },
  {
    id: 'faq-appliances',
    category: 'Kitchens',
    question: 'Can integrated ovens, washing machines, and sinks be factored into the cabinetry design?',
    answer:
      'Yes. During specification, appliance dimensions, ventilation clearances, plumbing cut-outs, and under-mounted or inset sink requirements are mapped directly into the cabinetry drawings before production begins.',
  },
  {
    id: 'faq-wardrobe-internals',
    category: 'Bedrooms & Wardrobes',
    question: 'Can I customize the internal shelving, rails, and drawers inside my wardrobe?',
    answer:
      'Every wardrobe interior is planned around what you store. You can combine full-length dress or coat hanging, double shirt rails, soft-close drawer banks, divided accessory trays, illuminated shoe shelves, and upper seasonal compartments tailored to your daily routine.',
  },
  {
    id: 'faq-sliding-vs-hinged',
    category: 'Bedrooms & Wardrobes',
    question: 'Should I choose sliding or hinged wardrobe doors?',
    answer:
      'Hinged doors let you open the full width of the wardrobe at once and accommodate sloped loft eaves, flush recessed handles, or classic shaker profiles. Mirrored or matte sliding doors work especially well where bed placement leaves tighter clearance in front of the cabinetry.',
  },
  {
    id: 'faq-media-cables',
    category: 'Media Walls',
    question: 'How are TV cables, routers, and consoles hidden in a media wall?',
    answer:
      'Media walls are planned with concealed internal cable ducts running behind the screen recess down into ventilated lower storage cupboards, keeping power bricks, consoles, and streaming hardware accessible yet completely out of sight.',
  },
  {
    id: 'faq-care',
    category: 'Installation & Care',
    question: 'How should matte cabinetry, high-gloss doors, and timber surfaces be cleaned?',
    answer:
      'Day-to-day care simply requires a soft, slightly damp microfibre cloth followed by drying with a clean dry cloth. Avoid abrasive pads, ammonia sprays, or harsh solvent cleaners, which can dull matte finishes, scratch gloss lacquer, or wear timber sealants.',
  },
  {
    id: 'faq-leadtime',
    category: 'Installation & Care',
    question: 'What determines project timelines and warranty coverage?',
    answer:
      'Fabrication and installation schedules depend on project scope, material selection, and site readiness, and are confirmed clearly in writing once your final specification is signed off. Formal warranty terms are detailed in your written project documentation (see our Warranty page for placeholder structure).',
  },
];

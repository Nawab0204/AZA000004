import wrenLogo from '../assets/brands/wren.png';
import wickesLogo from '../assets/brands/wickes.svg';
import bqLogo from '../assets/brands/bq.svg';
import magnetLogo from '../assets/brands/magnet.jpg';
import howdensLogo from '../assets/brands/howdens.svg';
import nobiliaLogo from '../assets/brands/nobilia.svg';
import schmidtLogo from '../assets/brands/schmidt.webp';

import { KITCHEN_MEDIA } from './siteData';
import type {
  BrandInstallationRoute,
  BrandPageData,
  BrandShowcaseItem,
  PageSEO,
} from '../types';

export const BRAND_SHOWCASE_ITEMS: BrandShowcaseItem[] = [
  {
    id: 'wren',
    brandName: 'Wren Kitchens',
    shortName: 'Wren Kitchens',
    route: '/wren-kitchen-installation',
    logoSrc: wrenLogo,
    logoAlt: 'Wren Kitchens logo',
    officialUrl: 'https://www.wrenkitchens.com/',
    originNote: 'Infinity, Infinity Plus & Vogue cabinetry',
    tagline: 'Rigid & flat-pack fitting across Birmingham & the Midlands',
  },
  {
    id: 'wickes',
    brandName: 'Wickes Kitchens',
    shortName: 'Wickes',
    route: '/wickes-kitchen-installation',
    logoSrc: wickesLogo,
    logoAlt: 'Wickes Kitchens logo',
    officialUrl: 'https://www.wickes.co.uk/kitchens',
    originNote: 'Bespoke & Lifestyle showroom ranges',
    tagline: 'Dry-fit carpentry & full room installation service',
  },
  {
    id: 'bandq',
    brandName: 'B&Q',
    shortName: 'B&Q',
    route: '/b-and-q-kitchen-installation',
    logoSrc: bqLogo,
    logoAlt: 'B&Q logo',
    officialUrl: 'https://www.diy.com/',
    originNote: 'GoodHome Caraway & Cooke & Lewis suites',
    tagline: 'Modular assembly, levelling & worktop jointing',
  },
  {
    id: 'magnet',
    brandName: 'Magnet Kitchens',
    shortName: 'Magnet',
    route: '/magnet-kitchen-installation',
    logoSrc: magnetLogo,
    logoAlt: 'Magnet Kitchens logo',
    officialUrl: 'https://www.magnet.co.uk/',
    originNote: 'Showroom & Magnet Trade collections',
    tagline: 'Shaker, slab & handleless kitchen fitting',
  },
  {
    id: 'howdens',
    brandName: 'Howdens',
    shortName: 'Howdens',
    route: '/howdens-kitchen-installation',
    logoSrc: howdensLogo,
    logoAlt: 'Howdens logo',
    officialUrl: 'https://www.howdens.com/',
    originNote: 'Trade rigid cabinets & Lamona appliances',
    tagline: 'Direct fitting for trade-supplied Howdens kitchens',
  },
  {
    id: 'nobilia',
    brandName: 'Nobilia',
    shortName: 'Nobilia',
    route: '/nobilia-kitchen-installation',
    logoSrc: nobiliaLogo,
    logoAlt: 'Nobilia logo',
    officialUrl: 'https://www.nobilia.de/en/',
    originNote: 'German rigid-built Line N & modular suites',
    tagline: 'Laser-levelled European handleless installation',
  },
  {
    id: 'schmidt',
    brandName: 'Schmidt Kitchens',
    shortName: 'Schmidt',
    route: '/schmidt-kitchen-installation',
    logoSrc: schmidtLogo,
    logoAlt: 'Schmidt Kitchens logo',
    officialUrl: 'https://schmidttwickenham.co.uk/',
    originNote: 'Made-to-measure French & European joinery',
    tagline: 'Millimetre-precision cabinetry, islands & storage',
  },
];

export const BRAND_PAGES_BY_ROUTE: Record<BrandInstallationRoute, BrandPageData> = {
  '/wren-kitchen-installation': {
    id: 'wren',
    brandName: 'Wren Kitchens',
    route: '/wren-kitchen-installation',
    logoSrc: wrenLogo,
    logoAlt: 'Wren Kitchens logo',
    officialUrl: 'https://www.wrenkitchens.com/',
    seo: {
      title: 'Wren Kitchen Installers Birmingham | Wren Kitchen Installation | AZA Kitchens',
      description:
        'Independent Wren kitchen installation across Birmingham and the Midlands. Experienced fitting Wren Infinity Plus, Infinity, Vogue, and Milano handleless kitchens.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent Wren Kitchen Fitting · Birmingham & Midlands',
    h1: 'Wren Kitchen Installation Across Birmingham & the Midlands',
    heroLead:
      'Independent, detail-focused fitting for kitchens supplied by Wren Kitchens — from colour-matched Infinity Plus rigid cabinetry and Milano handleless channels to Vogue flat-pack runs.',
    heroImage: KITCHEN_MEDIA.stoneShakerLarder,
    heroImageAlt: 'Stone shaker fitted kitchen with triple full-height larder cupboards installed cleanly to walls',
    introHeading: 'Experienced Fitting for Wren Supplied Kitchens',
    introParagraphs: [
      'Ordered a kitchen from Wren Kitchens or planning to have yours delivered soon? AZA Kitchens & Bedrooms provides independent installation across Birmingham, Solihull, Sutton Coldfield, and the wider Midlands, giving you a dedicated local fitting team familiar with Wren’s delivery manifests, unit codes, and rigid or flat-pack build methods.',
      'We act purely as an independent kitchen installation specialist for products supplied by Wren Kitchens — we are not an official Wren partner or employee. Because your agreement is directly with us for installation, we schedule accurately around your delivery date and focus solely on crisp joinery, level datum lines, and tidy room handover.',
    ],
    brandOverviewHeading: 'Understanding Wren Cabinetry Ranges on Site',
    brandOverviewParagraphs: [
      'Wren supplies several distinct kitchen tiers, each arriving with different structural requirements during installation. Whether your order comes flat-packed from the Vogue range or factory-built with cam-and-dowel precision in Infinity and Infinity Plus, exact levelling of the plinth line determines how cleanly tall larder doors and handleless profiles line through.',
      'Older Midlands properties rarely have plumb corners or flat plasterwork. We laser-level every base run, scribe matching end panels and cornices precisely to brick or stud walls, and verify extractor ducting and tall housing ventilation before locking cabinetry together.',
    ],
    brandRanges: [
      {
        name: 'Infinity & Infinity Plus Rigid Cabinets',
        notes:
          'Factory-assembled carcasses with factory-fitted drawers and custom Spectrum painted finishes requiring careful protection, infill scribing, and accurate gap alignment.',
      },
      {
        name: 'Milano & Milano Shaker Handleless',
        notes:
          'Continuous recessed J-profile trim rails cut cleanly around corners, islands, and tall appliance towers so horizontal shadow lines run unbroken.',
      },
      {
        name: 'Vogue Flat-Pack Ranges',
        notes:
          'Full carcass assembly on site, squared and braced for long-term rigidity alongside soft-close hinges, drawer runners, and adjustable leg levelling.',
      },
    ],
    servicesHeading: 'Wren Kitchen Installation Services We Provide',
    servicesIntro:
      'Every Wren installation is quoted clearly around your existing specification sheet — whether you need dry-fit carpentry only or full coordination.',
    services: [
      {
        title: 'Kitchen Cabinet & Tower Fitting',
        detail:
          'Unboxing, inspection against delivery schedules, rigid positioning or flat-pack build, wall bracing, and laser-levelled tall oven and fridge-freezer housings.',
      },
      {
        title: 'Custom Scribed Filler & End Panels',
        detail:
          'Millimetre-accurate scribing of pelmets, cornices, plinths, and matching decor panels around uneven Birmingham terraces and period bay walls.',
      },
      {
        title: 'Worktop Installation & Sink Cut-Outs',
        detail:
          'Clean mason’s mitres, waterproofed joints, induction hob cut-outs, and ceramic or composite undermount/inset sink fitting (for laminate and timber tops).',
      },
      {
        title: 'Door, Drawer & Milano Trim Calibration',
        detail:
          'Multi-axis hinge and Pan drawer adjustment plus precision mitre-cutting of handleless trim profiles across corners and tall appliance breaks.',
      },
      {
        title: 'Kitchen Island Installation',
        detail:
          'Structural anchoring of island base carcasses, waterfall end panels, overhanging breakfast bars, and integrated downdraft or power pop-up cut-outs.',
      },
      {
        title: 'Integrated Appliance & Strip-Out Prep',
        detail:
          'Existing kitchen removal and neat fitting of integrated ovens, microwaves, dishwashers, washing machines, and wine coolers supplied with your Wren order.',
      },
    ],
    galleryHeading: 'Installed Kitchen Finishes & Real Cabinetry Craftsmanship',
    galleryIntro:
      'Examples from our portfolio showing clean tall larder framing, pocket pantries, peninsula seating, and crisp door reveals.',
    galleryItems: [
      {
        id: 'wren-gal-1',
        title: 'Triple Larder & Shaker Pan Drawer Wall',
        styleTag: 'Shaker Profile · Full-Height Towers',
        filterGroup: 'Wren Style',
        finishSummary: 'Stone Matte Doors · Black Bar Hardware · Herringbone Splashback',
        description:
          'Three full-height tall larder cupboards aligned flush along an uneven plastered wall with scribed top filler trim and even shadow reveals.',
        image: KITCHEN_MEDIA.stoneShakerLarder,
        imageAlt: 'Completed shaker kitchen installation with triple tall larder cupboards and black handles',
      },
      {
        id: 'wren-gal-2',
        title: 'Wrap-Around U-Shape Window Sink Run',
        styleTag: 'Ergonomic U-Shape · Cashmere Finish',
        filterGroup: 'Wren Style',
        finishSummary: 'Integrated Window Sill Worktop · Tall Oven Stack · Black Sink',
        description:
          'Precision-jointed wrap-around worktops sweeping under the window line with aligned base drawers and a tall double oven tower.',
        image: KITCHEN_MEDIA.cashmereUShape,
        imageAlt: 'Cashmere U-shaped fitted kitchen with window sink and tall oven housing',
      },
      {
        id: 'wren-gal-3',
        title: 'Taupe Handleless Vaulted Extension Run',
        styleTag: 'Milano Handleless · Warm Taupe',
        filterGroup: 'Wren Style',
        finishSummary: 'Recessed Grip Rails · Concrete Worktop · Patio Sliders',
        description:
          'Streamlined handleless base cabinetry with recessed grip channels and corner mitre alignment installed inside an open-plan extension.',
        image: KITCHEN_MEDIA.taupeVaulted,
        imageAlt: 'Cashmere taupe handleless fitted kitchen installed inside a vaulted ceiling home extension',
      },
    ],
    processHeading: 'How Your Wren Kitchen Installation Works',
    processIntro:
      'A clear four-step schedule designed around Wren’s delivery paperwork so nothing catches your household off guard.',
    processSteps: [
      {
        step: '01',
        title: 'Share Your Wren Design Pack',
        detail:
          'Send us your Wren floorplan PDF, unit list, and target delivery week by WhatsApp or our enquiry form for an accurate installation estimate.',
      },
      {
        step: '02',
        title: 'Pre-Fit Site Check',
        detail:
          'We verify wall plumbness, consumer unit and plumbing positions, extractor ducting routes, and worktop templates ahead of strip-out.',
      },
      {
        step: '03',
        title: 'Controlled Strip-Out & Carcass Fit',
        detail:
          'Your delivery is checked off on arrival, then base units, tall housings, and wall cabinets are fixed level across a single laser datum.',
      },
      {
        step: '04',
        title: 'Worktops, Doors & Final Handover',
        detail:
          'Worktops are jointed, integrated appliances fitted, every drawer and hinge balanced, and seals neatly finished ready for everyday cooking.',
      },
    ],
    trustHeading: 'Why Midlands Homeowners Book Us for Wren Installations',
    trustPoints: [
      {
        title: 'Birmingham & Midlands Local Specialists',
        detail:
          'Prompt communication, clear arrival times, and direct contact with the installer responsible for your kitchen from day one.',
      },
      {
        title: 'Independent Advice Without Showroom Pressure',
        detail:
          'Because we focus strictly on fitting quality rather than retail sales targets, we spot wall or layout snags early and solve them cleanly.',
      },
      {
        title: 'Meticulous Attention to Reveal Lines & Scribed Edges',
        detail:
          'Uniform 2–3mm door gaps, clean internal appliance ventilation, and tight silicone joints keep your finished Wren kitchen looking showroom-sharp.',
      },
    ],
    faqs: [
      {
        question: 'Can you install a Wren kitchen that has already been delivered to my home?',
        answer:
          'Yes. Many homeowners contact us once their Wren Infinity, Infinity Plus, or Vogue delivery is booked or sitting safely stored. Share your itemised unit schedule and room photos so we can book your installation slot promptly.',
      },
      {
        question: 'Are you an official Wren Kitchens installer or employee?',
        answer:
          'No. AZA Kitchens & Bedrooms is an independent Birmingham kitchen fitting company experienced in installing kitchens supplied by Wren Kitchens, not an authorised agent or subcontractor for Wren.',
      },
      {
        question: 'Do you fit both Wren Infinity Plus rigid units and Vogue flat-pack units?',
        answer:
          'Yes. We regularly assemble Vogue flat-pack cabinetry cleanly on site and handle factory-built Infinity / Infinity Plus carcasses, including colour-matched Spectrum end panels and cornice trims.',
      },
      {
        question: 'What if I am ordering quartz or granite worktops separately through Wren?',
        answer:
          'We level base units, bridge corners, and bolt islands ready for third-party stone templating, then return or coordinate neatly for second-fix sink/tap hook-up where arranged in your quote.',
      },
      {
        question: 'Which areas do you cover for Wren kitchen fitting?',
        answer:
          'We are based in Birmingham and install kitchens across Solihull, Sutton Coldfield, Edgbaston, Moseley, Harborne, Walsall, Wolverhampton, Coventry, and surrounding Midlands towns.',
      },
    ],
    ctaHeading: 'Booked or Planning a Wren Kitchen in the Midlands?',
    ctaBody:
      'Send over your Wren plan or delivery window and we will reply promptly with clear fitting availability and a transparent installation quote.',
  },

  '/wickes-kitchen-installation': {
    id: 'wickes',
    brandName: 'Wickes Kitchens',
    route: '/wickes-kitchen-installation',
    logoSrc: wickesLogo,
    logoAlt: 'Wickes Kitchens logo',
    officialUrl: 'https://www.wickes.co.uk/kitchens',
    seo: {
      title: 'Wickes Kitchen Fitting Birmingham | Wickes Kitchen Installers | AZA Kitchens',
      description:
        'Independent Wickes kitchen installation in Birmingham and the Midlands. Skilled fitting for Wickes Bespoke and Lifestyle Shaker, J-Pull, Slab, and Intelliga ranges.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent Wickes Kitchen Fitting · Birmingham & Midlands',
    h1: 'Wickes Kitchen Installation & Fitting in Birmingham',
    heroLead:
      'Precise local fitting for kitchens supplied by Wickes — covering Bespoke factory-built collections, Lifestyle ready-to-assemble runs, dry-fit carpentry, and full room finishes.',
    heroImage: KITCHEN_MEDIA.cashmereUShape,
    heroImageAlt: 'Completed U-shaped fitted kitchen installation with balanced wall cabinetry and warm stone surfaces',
    introHeading: 'Independent Installation for Wickes Supplied Kitchens',
    introParagraphs: [
      'Wickes designs offer an attractive balance of clean door styling and dependable hardware across both their Bespoke showroom ranges and fast-turnaround Lifestyle kitchens. Selecting an independent Birmingham installer gives you flexibility over booking dates, transparent carpentry pricing, and direct accountability on every detail.',
      'AZA Kitchens & Bedrooms is completely independent of Wickes and provides dedicated installation services for products supplied by Wickes across Birmingham and the Midlands. Whether you need a straightforward dry-fit or a full strip-out and multi-trade kitchen fit, our standards remain uniform across every cabinet.',
    ],
    brandOverviewHeading: 'Working With Wickes Bespoke & Lifestyle Kitchen Ranges',
    brandOverviewParagraphs: [
      'Across more than seventy Wickes door styles — from crisp J-Pull handleless gloss runs to traditional Shaker finishes and contemporary Intelliga cabinetry — clean installation hinges on scribing and support.',
      'Lifestyle units often arrive boxed for rapid assembly, requiring careful glueing, squaring, and cam-lock tightening on site so drawers never bind. Bespoke orders deliver rigid 18mm carcasses with specific cornice and plinth returns that we trim tightly to out-of-true plaster walls.',
    ],
    brandRanges: [
      {
        name: 'Wickes Bespoke Ranges (Shaker, Slab & J-Pull)',
        notes:
          'Rigid-built cabinets with bespoke colourways and glass-sided soft-close drawers fitted cleanly around alcoves, boilers, and island supports.',
      },
      {
        name: 'Wickes Lifestyle Flat-Pack Kitchens',
        notes:
          'Accurate carcass build and alignment of Milton, Madison, and streamlined modern fronts, creating rigid solid runs without racking or twist.',
      },
      {
        name: 'Intelliga & Storage Corner Systems',
        notes:
          'Precision setup of pull-out larder mechanisms, magic corners, and tandem spice racks so weighted baskets glide smoothly without scraping frames.',
      },
    ],
    servicesHeading: 'Wickes Kitchen Installation Services',
    servicesIntro:
      'Tailored fitting packages whether you are replacing tired doors, upgrading an entire kitchen layout, or ordering a dry-fit installation.',
    services: [
      {
        title: 'Rigid & Flat-Pack Carcass Installation',
        detail:
          'Methodical build and wall anchoring of Wickes base, wall, and tall larder units, keeping continuous vertical and horizontal reveal lines.',
      },
      {
        title: 'Integrated Worktop Jointing & Cut-Outs',
        detail:
          'Routered mason’s mitres for laminate and timber worktops, clean aperture sealing around sinks and hobs, and matching upstand scribing.',
      },
      {
        title: 'J-Pull, Handleless & Shaker Door Setup',
        detail:
          'Balanced hinge alignment, handle drilling with jig accuracy, and neatly mitred end-panel returns so finger recesses remain clear and ergonomic.',
      },
      {
        title: 'Internal Pull-Outs & Corner Storage Fitting',
        detail:
          'Setup and tension adjustment for LeMans corners, wirework pull-outs, recycling bins, and heavy pan drawer runners.',
      },
      {
        title: 'Peninsula & Island Assembly',
        detail:
          'Floor-fixed framing and neat back-panel fitting for breakfast bar overhangs, dining islands, and dual-sided storage.',
      },
      {
        title: 'Appliance Integration & Old Kitchen Removal',
        detail:
          'Safe removal of existing units plus tidy fitting of built-in ovens, integrated fridge-freezers, extractors, and laundry machines.',
      },
    ],
    galleryHeading: 'Wickes-Style Shaker, J-Pull & Peninsula Projects',
    galleryIntro:
      'Real kitchen installations illustrating aligned base drawers, corner worktop joints, and warm Shaker and modern finishes.',
    galleryItems: [
      {
        id: 'wickes-gal-1',
        title: 'Ivory Shaker with Rounded Timber Peninsula',
        styleTag: 'Shaker Collection · Warm Ivory & Oak',
        filterGroup: 'Wickes Style',
        finishSummary: 'Curved Peninsula Worktop · Double Tall Larder · Matte Black Handles',
        description:
          'Warm ivory shaker cabinetry fitted cleanly into a curved timber breakfast return with balanced spacing around dual tall cupboards.',
        image: KITCHEN_MEDIA.ivoryTimberPeninsula,
        imageAlt: 'Warm ivory shaker kitchen with oak worktops and rounded breakfast bar peninsula',
      },
      {
        id: 'wickes-gal-2',
        title: 'Matte Slate Blue & Marble-Veined Suite',
        styleTag: 'Modern Slab · Matte Slate Finish',
        filterGroup: 'Wickes Style',
        finishSummary: 'Curved Extractor · 5-Burner Gas Hob · Stacked Deep Drawers',
        description:
          'Smooth matte slab doors paired with brushed metal bar pulls and continuous marble-veined worktops.',
        image: KITCHEN_MEDIA.matteSlateBlue,
        imageAlt: 'Matte slate blue kitchen cabinets with marble-veined countertop and gas hob',
      },
      {
        id: 'wickes-gal-3',
        title: 'Grey Shaker Peninsula & Lighting Elevation',
        styleTag: 'Family Shaker · Mid-Grey Palette',
        filterGroup: 'Wickes Style',
        finishSummary: 'Triple Glass Pendants · Tall Oven Tower · Cornice Trim',
        description:
          'Practical U-shaped shaker layout incorporating a social dining return beneath matching glass pendants.',
        image: KITCHEN_MEDIA.greyShakerPendant,
        imageAlt: 'Grey shaker kitchen with breakfast peninsula and three suspended glass pendant lights',
      },
    ],
    processHeading: 'Your Wickes Kitchen Fitting Timeline',
    processIntro:
      'We keep communication transparent from quotation right through to final hinge calibration.',
    processSteps: [
      {
        step: '01',
        title: 'Review Your Wickes Design Quote',
        detail:
          'Share your Wickes CAD layout and parts breakdown so we can assess cabinetry scope, plumbing alterations, and worktop type.',
      },
      {
        step: '02',
        title: 'On-Site Measurement Verification',
        detail:
          'Before stripping out, we confirm service feeds, wall straightness, extractor run routes, and floor clearances in person.',
      },
      {
        step: '03',
        title: 'Precision Carpentry & Cabinet Fit',
        detail:
          'Carcasses are levelled, walls scribed, tall housings ventilated, and internal corner hardware fitted cleanly.',
      },
      {
        step: '04',
        title: 'Worktop Finishing & Handover',
        detail:
          'Worktops, sinks, hobs, appliances, plinths, and splashback edges are finished and wiped clean ready for daily family life.',
      },
    ],
    trustHeading: 'Why Book Independent Installation With AZA?',
    trustPoints: [
      {
        title: 'Transparent Quotes With Zero Retail Markup',
        detail:
          'Pay solely for experienced installation workmanship tailored cleanly to your exact layout and site conditions.',
      },
      {
        title: 'Experience Across Bespoke & Lifestyle Ranges',
        detail:
          'Comfortable working with both factory-built Bespoke deliveries and flat-pack Lifestyle builds without cutting corners.',
      },
      {
        title: 'Tidy Workmanship Across Midlands Homes',
        detail:
          'Floors are protected during fitting, doorways kept clear where possible, and every unit checked line-by-line at sign-off.',
      },
    ],
    faqs: [
      {
        question: 'Is it cheaper or faster to book an independent installer for a Wickes kitchen?',
        answer:
          'Many homeowners choose independent fitting for greater scheduling flexibility, direct communication with the installer on site, and often more competitive labour pricing on both Bespoke and Lifestyle kitchens.',
      },
      {
        question: 'Can you assemble and fit a Wickes Lifestyle flat-pack kitchen?',
        answer:
          'Yes. We build Lifestyle units accurately on site, ensure every back panel and corner brace sits square, and finish doors and worktops to the same standard as rigid cabinetry.',
      },
      {
        question: 'Are you affiliated with Wickes Building Supplies?',
        answer:
          'No. We are an independent Birmingham kitchen installation business offering installation for kitchens supplied by Wickes.',
      },
      {
        question: 'Do you cut and joint Wickes laminate and solid wood worktops?',
        answer:
          'Yes. We carry precision jigs and routers to cut clean mason’s mitres, clamp joints flush with waterproof biscuits/sealants, and cut neat apertures for hobs and sinks.',
      },
      {
        question: 'What do you need from me to quote a Wickes installation?',
        answer:
          'Simply send your Wickes kitchen layout images or item list plus a couple of quick photographs of your current kitchen space.',
      },
    ],
    ctaHeading: 'Need a Trusted Installer for Your Wickes Kitchen?',
    ctaBody:
      'Get in touch with AZA Kitchens & Bedrooms to discuss your Wickes design plan and secure an installation slot in Birmingham or the Midlands.',
  },

  '/b-and-q-kitchen-installation': {
    id: 'bandq',
    brandName: 'B&Q',
    route: '/b-and-q-kitchen-installation',
    logoSrc: bqLogo,
    logoAlt: 'B&Q logo',
    officialUrl: 'https://www.diy.com/',
    seo: {
      title: 'B&Q Kitchen Installation Birmingham | GoodHome Kitchen Fitters | AZA Kitchens',
      description:
        'Professional B&Q kitchen installation across Birmingham and the Midlands. Experienced assembling and fitting B&Q GoodHome Caraway cabinets and Cooke & Lewis ranges.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent B&Q Kitchen Fitting · Birmingham & Midlands',
    h1: 'B&Q GoodHome Kitchen Installation & Assembly',
    heroLead:
      'Careful on-site build and precision installation for kitchens supplied by B&Q — turning modular GoodHome Caraway and Cooke & Lewis boxes into a rigid, level, long-lasting kitchen.',
    heroImage: KITCHEN_MEDIA.ivoryTimberPeninsula,
    heroImageAlt: 'Fitted shaker kitchen with timber-tone worktops, double tall larders, and clean peninsula curve',
    introHeading: 'Turning Modular B&Q Kitchens Into Showroom-Grade Rooms',
    introParagraphs: [
      'B&Q’s modular GoodHome kitchen architecture makes choosing door styles, drawers, and internal inserts straightforward in store, yet turning dozens of flat-packed cartons into an airtight, aligned kitchen demands patience and proper carpentry setup.',
      'AZA Kitchens & Bedrooms installs B&Q supplied kitchens across Birmingham and the Midlands. We work completely independently of B&Q, reinforcing every modular box, anchoring runs securely to masonry or studwork, and finishing worktop mitres and scribed infills cleanly.',
    ],
    brandOverviewHeading: 'Getting the Best From GoodHome Caraway & Cooke & Lewis',
    brandOverviewParagraphs: [
      'GoodHome Caraway cabinets use click-together carcass joints, pre-installed cam dowels, and universal pre-drilled door fixings designed for modular swaps. On uneven kitchen floors, however, modular legs must be dialled meticulously across a continuous laser datum so tall housings and internal wirework don’t bind.',
      'We pair modular flexibility with traditional installation care — bridging gaps cleanly where UK pipe runs occupy service voids, sealing exposed cut edges against steam around dishwashers and sinks, and achieving crisp handle alignment across every drawer stack.',
    ],
    brandRanges: [
      {
        name: 'GoodHome Caraway Modular Cabinets',
        notes:
          'Accurate carcass assembly, cam-dowel locking, concealed bracket wall hanging, and careful depth management around standard plumbing.',
      },
      {
        name: 'GoodHome Door Collections (Stevia, Ashmead, Balsamita, Garcinia)',
        notes:
          'Precision fitting across smooth handleless gloss, matte slab, and contemporary shaker profiles with balanced soft-close tension.',
      },
      {
        name: 'Cooke & Lewis Heritage & Storage Add-Ons',
        notes:
          'Seamless installation of pull-out pantries, corner carousels, built-under appliance housings, and matching splashback trims.',
      },
    ],
    servicesHeading: 'What Is Included in Our B&Q Kitchen Fitting',
    servicesIntro:
      'Complete support from boxed B&Q GoodHome delivery right through to finished doors, worktops, and sealed splashbacks.',
    services: [
      {
        title: 'Full Boxed Carcass Assembly & Squaring',
        detail:
          'Opening, sorting, and assembling all Caraway wall, base, corner, and tall tower boxes cleanly without chipped edges or loose cam joints.',
      },
      {
        title: 'Wall Bracket Fixing & Plinth Levelling',
        detail:
          'Heavy-duty fixings suited to brick, block, or plasterboard walls plus careful adjustable leg levelling over uneven tiles or floorboards.',
      },
      {
        title: 'Worktop Mitring & Heat/Moisture Protection',
        detail:
          'Flush-clamped laminate or timber joints, foil heat-deflector tape above dishwashers, and watertight sink perimeter sealing.',
      },
      {
        title: 'Drawer Systems, Hinges & Handle Jigging',
        detail:
          'Calibrating GoodHome slow-close drawers, internal cutlery trays, and drilling handle hardware accurately using steel jigs.',
      },
      {
        title: 'Integrated Appliance & Sink Fitting',
        detail:
          'Tidy cut-outs and housing setup for integrated ovens, extractor hoods, ceramic/composite sinks, and concealed washing machines.',
      },
      {
        title: 'End Panels, Pelmets & Cornice Detailing',
        detail:
          'Clean mitred cornice returns and wall-scribed decor panels that give flat-pack modular units a custom-built architectural finish.',
      },
    ],
    galleryHeading: 'Compact, Galley & Gloss B&Q-Style Installations',
    galleryIntro:
      'Examples demonstrating neat high-gloss alignment, wood-grain worktop joints, and space-saving U-shaped layouts.',
    galleryItems: [
      {
        id: 'bq-gal-1',
        title: 'Compact White Gloss & Timber Run',
        styleTag: 'Space-Efficient · High-Gloss White',
        filterGroup: 'B&Q Style',
        finishSummary: 'Wood-Effect Counters · Subway Tiling · Integrated Laundry Space',
        description:
          'Smart U-shaped kitchen maximising prep space and lower laundry storage in a compact footprint with tight worktop corners.',
        image: KITCHEN_MEDIA.compactWhiteTimber,
        imageAlt: 'Compact white gloss U-shaped kitchen installation with timber worktops and white brick tiles',
      },
      {
        id: 'bq-gal-2',
        title: 'Light Pebble Gloss & Slate Tile Kitchen',
        styleTag: 'Modern Slab · Pebble Gloss Finish',
        filterGroup: 'B&Q Style',
        finishSummary: 'Marble-Effect Counters · Built-In Oven Stack · Brushed Handles',
        description:
          'Clean reflective doors aligned evenly alongside brushed stainless pulls and dark brick wall tiling.',
        image: KITCHEN_MEDIA.pebbleGlossSubway,
        imageAlt: 'Pebble high-gloss fitted kitchen units with marble-effect worktops and slate tiling',
      },
      {
        id: 'bq-gal-3',
        title: 'Compact Matte Grey Shaker Galley & Utility',
        styleTag: 'Modular Shaker · Mid-Grey Finish',
        filterGroup: 'B&Q Style',
        finishSummary: 'Dark Slate Worktop · Full Sink Base · Space-Smart Storage',
        description:
          'Straight-run modular shaker kitchen and utility wall with flush countertop alignment and tailored appliance clearance.',
        image: KITCHEN_MEDIA.greyUtilityRun,
        imageAlt: 'Compact matte grey shaker galley kitchen run with dark worktop and stainless sink',
      },
    ],
    processHeading: 'Our B&Q Kitchen Installation Workflow',
    processIntro:
      'Whether you already have boxes stacked in the lounge or are finalising a B&Q store design, our sequence keeps the project stress-free.',
    processSteps: [
      {
        step: '01',
        title: 'Send Your B&Q Design Summary',
        detail:
          'Share your GoodHome layout printouts or store quote so we can tally boxes, tall units, worktops, and appliance connections.',
      },
      {
        step: '02',
        title: 'Room Check & Delivery Inspection',
        detail:
          'We verify room dimensions and check off cartons on arrival so missing handles, hinges, or end panels are spotted early.',
      },
      {
        step: '03',
        title: 'Modular Build & Datum Levelling',
        detail:
          'Every Caraway cabinet is built square, tied securely across adjacent frames, and anchored straight onto a single laser line.',
      },
      {
        step: '04',
        title: 'Worktop Cutting & Precision Alignment',
        detail:
          'Counters, splashbacks, appliances, and doors are fitted and tuned until every reveal lines through smoothly.',
      },
    ],
    trustHeading: 'Why Choose AZA for Your B&Q Kitchen Fit?',
    trustPoints: [
      {
        title: 'Avoid Flat-Pack Fatigue & Wobbly Carcasses',
        detail:
          'GoodHome boxes go together well when built carefully on protective mats, squared before tightening, and fixed rigidly to walls.',
      },
      {
        title: 'True Mason’s Mitre Worktop Joints',
        detail:
          'We never rely on unsightly metal joining strips on corner worktops unless specifically requested — giving a clean, seamless look.',
      },
      {
        title: 'Independent Birmingham Service',
        detail:
          'Prompt quotes, tidy daily wrap-up, and direct installation across Birmingham and surrounding Midlands postcodes.',
      },
    ],
    faqs: [
      {
        question: 'Can you fit a B&Q kitchen even if I bought it off-the-shelf or online myself?',
        answer:
          'Yes. Whether you ordered via a B&Q showroom designer or purchased GoodHome units online, we build and install customer-supplied B&Q kitchens across Birmingham and the Midlands.',
      },
      {
        question: 'Are you an official B&Q approved installer?',
        answer:
          'No. We operate independently and have practical experience installing kitchens supplied by B&Q, including GoodHome and Cooke & Lewis collections.',
      },
      {
        question: 'Should I unpack all the B&Q boxes before you arrive?',
        answer:
          'Please keep the cartons sealed and dry inside until we arrive unless checking off item counts on delivery. Unpacking systematically unit-by-unit helps avoid losing small fittings or scratching door fronts.',
      },
      {
        question: 'Can you adjust standard B&Q units around boilers or pipework?',
        answer:
          'Yes. We neatly notch carcass backs around existing pipe boxing where appropriate, build custom boiler-housing front frames, and scribe infill panels cleanly into tight recesses.',
      },
      {
        question: 'How long does a typical B&Q GoodHome kitchen installation take?',
        answer:
          'Timescales depend on room size, flat-pack assembly volume, tiling, and plumbing changes. We confirm an estimated fitting schedule clearly once we view your layout.',
      },
    ],
    ctaHeading: 'Planning a B&Q Kitchen Installation in Birmingham?',
    ctaBody:
      'Share your B&Q unit list or GoodHome plan with our Birmingham team for a fast, straightforward installation estimate.',
  },

  '/magnet-kitchen-installation': {
    id: 'magnet',
    brandName: 'Magnet Kitchens',
    route: '/magnet-kitchen-installation',
    logoSrc: magnetLogo,
    logoAlt: 'Magnet Kitchens logo',
    officialUrl: 'https://www.magnet.co.uk/',
    seo: {
      title: 'Magnet Kitchen Installers Birmingham | Magnet Kitchen Fitting | AZA Kitchens',
      description:
        'Experienced independent Magnet kitchen installation across Birmingham and the Midlands. Precision fitting for Magnet showroom and Magnet Trade kitchen ranges.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent Magnet Kitchen Fitting · Birmingham & Midlands',
    h1: 'Magnet Kitchen Installation & Fitting Specialists',
    heroLead:
      'Dedicated installation for kitchens supplied by Magnet and Magnet Trade — uniting rigid cabinet calibration, handleless profile alignment, and clean worktop finishing across the Midlands.',
    heroImage: KITCHEN_MEDIA.craftReedDresser,
    heroImageAlt: 'Cream shaker cabinetry beside a reeded glass pantry cupboard and honed travertine worktop',
    introHeading: 'Independent Fitting for Magnet Showroom & Trade Kitchens',
    introParagraphs: [
      'Magnet kitchens are designed around enduring British layouts — from narrow Victorian galleys with clever pull-out larders to generous family kitchen-diners anchored by wide islands. Because Magnet Trade and retail ranges share robust rigid carcasses, installation quality shows immediately in door alignment, worktop joints, and cornice mitres.',
      'AZA Kitchens & Bedrooms provides independent installation for kitchens supplied by Magnet across Birmingham and surrounding Midlands towns. We are not affiliated with or employed by Magnet, allowing us to work directly around your timescale and builders without showroom bottlenecks.',
    ],
    brandOverviewHeading: 'Showroom Quality Finish Across Magnet Ranges',
    brandOverviewParagraphs: [
      'Whether your order uses classic framed Shaker doors, minimalist Integra handleless rails, or contemporary matte slab finishes, Magnet cabinetry includes precision end panels, feature glass dressers, and structured pull-out storage towers.',
      'Our installation process protects factory-finished doors throughout strip-out and plumbing work, sets every carcass on a laser datum, and trims scribing fillets tight to brickwork or fresh skim plaster.',
    ],
    brandRanges: [
      {
        name: 'Shaker & Traditional Glazed Collections',
        notes:
          'Accurate cornice mitring, pelmet continuity under wall cupboards, and crisp alignment across multi-door dressers and mantle hoods.',
      },
      {
        name: 'Integra & Handleless Contemporary Runs',
        notes:
          'Unbroken horizontal grip rail channels carefully levelled across corners, appliance banks, and peninsula returns.',
      },
      {
        name: 'Magnet Trade Rigid Units',
        notes:
          'Efficient fitting for landlord, renovation, and builder-supplied Magnet Trade schedules with clean worktop cut-outs and appliance hook-up.',
      },
    ],
    servicesHeading: 'Magnet Kitchen Installation Capabilities',
    servicesIntro:
      'Comprehensive carpentry and kitchen fitting tailored cleanly around your Magnet design elevation and room layout.',
    services: [
      {
        title: 'Rigid Cabinet Alignment & Tall Towers',
        detail:
          'Plumb fixing of base, larder, fridge-freezer, and glazed wall units with concealed heavy-duty brackets and scribed wall fillers.',
      },
      {
        title: 'Island & Breakfast Peninsula Installation',
        detail:
          'Solid floor-anchored island frames supporting deep overhang breakfast bars, wine coolers, and waterfall side cheeks.',
      },
      {
        title: 'Worktop Fabrication Prep & Laminate/Timber Fit',
        detail:
          'Routered laminate or solid wood worktop joints, upstand returns, undermount prep, and silicone perimeter finishing.',
      },
      {
        title: 'Custom Pantry & Dresser Assembly',
        detail:
          'Pocket-door pantry alignment, bi-fold dresser fit-outs, spice rack hanging, and warm under-cabinet LED cable hiding.',
      },
      {
        title: 'Integrated Appliance & Extractor Fitting',
        detail:
          'Flush integration of ovens, hobs, concealed hoods, dishwashers, and laundry doors balanced smoothly on heavy-duty hinges.',
      },
      {
        title: 'Doors, Cornice & Plinth Refurbishment',
        detail:
          'Clean finishing touches including waterproof plinth sealing, scribed end posts, and accurate handle drill spacing.',
      },
    ],
    galleryHeading: 'Showroom-Inspired Shaker, Glazed & Pantry Craftsmanship',
    galleryIntro:
      'Completed spaces showing balanced glazed wall dressers, pocket-door breakfast pantries, and detailed island trims.',
    galleryItems: [
      {
        id: 'mag-gal-1',
        title: 'Dove Grey Glazed Dresser & Range Kitchen',
        styleTag: 'Traditional Shaker · Glazed Crockery Wall',
        filterGroup: 'Magnet Style',
        finishSummary: 'Clear Glass Wall Units · Range Cooker Framing · Veined Splashbacks',
        description:
          'Balanced glass-fronted wall cabinetry flanking a central range hood with crisp cornice profiles and veined stone surfaces.',
        image: KITCHEN_MEDIA.doveGreyGlazed,
        imageAlt: 'Dove grey traditional shaker kitchen with glazed display cabinets and range cooker',
      },
      {
        id: 'mag-gal-2',
        title: 'Pocket-Door Breakfast & Coffee Pantry',
        styleTag: 'Internal Joinery · Cream & Oak Finish',
        filterGroup: 'Magnet Style',
        finishSummary: 'Retractable Pocket Doors · Oak Spice Shelves · Illuminated Prep Zone',
        description:
          'Tall pocket doors gliding smoothly to open a dedicated warm-oak coffee station and deep internal drawers.',
        image: KITCHEN_MEDIA.pocketPantry,
        imageAlt: 'Open twin pocket-door kitchen pantry revealing oak spice racks and marble prep shelf',
      },
      {
        id: 'mag-gal-3',
        title: 'Cream Shaker & Reeded Glass Tower',
        styleTag: 'Editorial Shaker · Reeded Timber Glassware',
        filterGroup: 'Magnet Style',
        finishSummary: 'Fluted Glass Display · Travertine Worktop · Aged Brass Hardware',
        description:
          'Warm painted shaker doors paired alongside a tall fluted glass dresser tower and softly radiused stone edge.',
        image: KITCHEN_MEDIA.craftReedDresser,
        imageAlt: 'Cream shaker cabinetry beside a reeded glass oak dresser cabinet',
      },
    ],
    processHeading: 'Step-by-Step Magnet Kitchen Fitting',
    processIntro:
      'From initial CAD plan inspection to final hinge balance, every stage is communicated clearly.',
    processSteps: [
      {
        step: '01',
        title: 'Specification & Plan Check',
        detail:
          'Share your Magnet retail or Magnet Trade layout drawings so we can price installation accurately and flag early plumbing or ducting considerations.',
      },
      {
        step: '02',
        title: 'Site Readiness Inspection',
        detail:
          'On-site measurement confirmation before delivery ensures infill widths, cornice drops, and tall ceiling clearances work cleanly.',
      },
      {
        step: '03',
        title: 'Cabinetry, Island & Pantry Fit',
        detail:
          'Base, wall, and larder runs are bolted together level across a single datum line with scribe tolerances kept paper-tight.',
      },
      {
        step: '04',
        title: 'Worktop, Appliances & Final Tune',
        detail:
          'Worktops are cut or templated cleanly, integrated appliances tested, and all doors aligned to crisp uniform reveals.',
      },
    ],
    trustHeading: 'Why Homeowners Trust AZA With Magnet Kitchens',
    trustPoints: [
      {
        title: 'Familiar With Both Retail & Magnet Trade Formats',
        detail:
          'Whether supplied with custom showroom dressers or streamlined trade unit codes, we understand every component on site.',
      },
      {
        title: 'Precision Cornice & Filler Joinery',
        detail:
          'Traditional Shaker profiles and modern handleless rails alike rely on crisp mitred joints and clean wall scribing.',
      },
      {
        title: 'Direct Birmingham & Midlands Accountability',
        detail:
          'Talk directly to your fitting specialist from quote stage through to final room handover.',
      },
    ],
    faqs: [
      {
        question: 'Can you fit a kitchen supplied through Magnet Trade as well as Magnet retail?',
        answer:
          'Yes. We install kitchens supplied through both Magnet high-street showrooms and Magnet Trade branches across Birmingham and the Midlands.',
      },
      {
        question: 'Are you employed by or officially affiliated with Magnet Kitchens?',
        answer:
          'No. AZA Kitchens & Bedrooms is an independent installation business experienced in fitting kitchens supplied by Magnet.',
      },
      {
        question: 'Can you fit Magnet pocket-door pantries and glazed dresser towers cleanly?',
        answer:
          'Yes. Pocket doors and full-height dressers need careful plumb framing and track adjustment so doors retract freely without rubbing side cheeks — we calibrate these meticulously on site.',
      },
      {
        question: 'Do you coordinate with stone worktop templaters if Magnet supplies quartz separately?',
        answer:
          'Yes. We level base runs and bridge appliance gaps securely ready for laser templating, leaving accurate overhangs and support brackets in place.',
      },
      {
        question: 'What areas around Birmingham do you cover?',
        answer:
          'We cover all Birmingham postcodes plus Solihull, Sutton Coldfield, West Bromwich, Wolverhampton, Coventry, Tamworth, and neighbouring Midlands areas.',
      },
    ],
    ctaHeading: 'Need an Installer for Your Magnet Kitchen?',
    ctaBody:
      'Send over your Magnet layout plan today for honest installation advice, transparent pricing, and reliable Midlands booking dates.',
  },

  '/howdens-kitchen-installation': {
    id: 'howdens',
    brandName: 'Howdens',
    route: '/howdens-kitchen-installation',
    logoSrc: howdensLogo,
    logoAlt: 'Howdens logo',
    officialUrl: 'https://www.howdens.com/',
    seo: {
      title: 'Howdens Kitchen Installation Birmingham | Howdens Kitchen Fitters | AZA Kitchens',
      description:
        'Experienced Howdens kitchen installation in Birmingham and the Midlands. Fitting Chelford, Fairford, Clerkenwell, and Lamona integrated appliances cleanly.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent Howdens Kitchen Fitting · Birmingham & Midlands',
    h1: 'Howdens Kitchen Installation Across Birmingham & the Midlands',
    heroLead:
      'Skilled local installation for trade-supplied kitchens from Howdens — including rigid Chelford and Fairford Shaker suites, handleless runs, solid worktops, and Lamona appliances.',
    heroImage: KITCHEN_MEDIA.greyShakerPendant,
    heroImageAlt: 'Grey shaker Howdens-style fitted kitchen with peninsula seating and pendant lights',
    introHeading: 'Dedicated Fitting for Howdens Trade-Supplied Kitchens',
    introParagraphs: [
      'Because Howdens operates exclusively through UK trade depots, homeowners and property renovators often receive rigid carcasses, boxed doors, worktops, and Lamona appliances straight from their local branch before seeking a meticulous fitter to bring it all together.',
      'AZA Kitchens & Bedrooms offers straightforward, high-precision installation for Howdens supplied kitchens across Birmingham and the Midlands. Operating independently of Howdens depots, we work calmly from your Howdens depot elevation, verify hardware packs on arrival, and finish every reveal, plinth, and worktop joint to residential showcase standards.',
    ],
    brandOverviewHeading: 'Installing Popular Howdens Ranges & Lamona Appliances',
    brandOverviewParagraphs: [
      'Howdens rigid cabinets speed up installation compared with flat-pack boxes, yet true craftsmanship lies in scribed infills, tight cornice mitres around chimney breasts, and exact drawer gaps — especially across popular wide-frame Shaker ranges such as Chelford and woodgrain Fairford, or sleek Clerkenwell gloss/matte runs.',
      'Because Howdens depots keep spares local if a late layout tweak arises, we inspect walls and service zones early so any extra corner post, tall end panel, or plumbing offset is identified smoothly without delaying completion.',
    ],
    brandRanges: [
      {
        name: 'Chelford & Fairford Shaker Collections',
        notes:
          'Smooth 19mm wide-frame Chelford doors (including handleless Chelford options) and woodgrain Fairford cabinetry fitted with crisp painted or brushed hardware.',
      },
      {
        name: 'Clerkenwell & Handleless Runs',
        notes:
          'Minimalist J-pull gloss and super-matte doors calibrated to tight 2–3mm spacing across tall fridge housings and corner carousels.',
      },
      {
        name: 'Lamona Integrated Appliances & Depots Parts',
        notes:
          'Flush fitting of Lamona ovens, induction/gas hobs, extractor canopies, dishwashers, and instant boiling-water or mixer taps.',
      },
    ],
    servicesHeading: 'Howdens Kitchen Installation Services',
    servicesIntro:
      'Fast, methodical installation turning rigid Howdens depot deliveries into a clean, daily-ready kitchen.',
    services: [
      {
        title: 'Rigid Cabinet Fixing & Corner Post Scribe',
        detail:
          'Laser-levelled positioning of Howdens 18mm rigid carcasses with neat corner post alignments so adjacent drawers clear handles cleanly.',
      },
      {
        title: 'Worktop Mitring, Cut-Outs & Upstands',
        detail:
          'Flush mason’s mitres on Howdens laminate, compact laminate, or timber tops alongside crisp hob apertures and sealed sink bowls.',
      },
      {
        title: 'Door, Pan Drawer & Corner Unit Calibration',
        detail:
          'Balancing wide pan drawers, sliding bin mechanisms, pull-out larders, and soft-close clip hinges.',
      },
      {
        title: 'Cornice, Pelmet & Plinth Finishing',
        detail:
          'Neat mitred cornice profiles, under-wall pelmets, and sealed floor plinths scribed tightly to undulating floor tiles.',
      },
      {
        title: 'Kitchen Island & Peninsula Builds',
        detail:
          'Sturdy island anchoring with power cut-out preparation, overhang framing, and seamless back panels.',
      },
      {
        title: 'Lamona Appliance & Utility Integration',
        detail:
          'Fitting Lamona built-in ovens, microwaves, hoods, and integrated laundry units alongside utility-room open shelving.',
      },
    ],
    galleryHeading: 'Howdens-Style Shaker, Gloss & Utility Installations',
    galleryIntro:
      'Completed rooms displaying smooth wide-frame Shaker cabinetry, high-gloss peninsula runs, and clean utility kitchens.',
    galleryItems: [
      {
        id: 'how-gal-1',
        title: 'Mid-Grey Shaker Peninsula & Lighting Suite',
        styleTag: 'Wide-Frame Shaker · Mid-Grey',
        filterGroup: 'Howdens Style',
        finishSummary: 'Framed Shaker Doors · Peninsula Bar · Tall Fridge Housing',
        description:
          'Clean shaker layout balancing deep storage banks, cornice trim, and social peninsula seating.',
        image: KITCHEN_MEDIA.greyShakerPendant,
        imageAlt: 'Grey shaker fitted kitchen with island peninsula and pendant lighting',
      },
      {
        id: 'how-gal-2',
        title: 'Sage Green Shaker & American Fridge Framing',
        styleTag: 'Framed Shaker · Matte Sage Finish',
        filterGroup: 'Howdens Style',
        finishSummary: 'Full-Height Fridge Housing · Stacked Oven & Microwave · Marble Top',
        description:
          'Sage green shaker cabinetry framed tightly around tall American-style cold storage and stacked built-in cooking appliances.',
        image: KITCHEN_MEDIA.sageShaker,
        imageAlt: 'Sage green shaker fitted kitchen wrapping tall American fridge-freezer and built-in oven stack',
      },
      {
        id: 'how-gal-3',
        title: 'Practical Utility & Open-Shelving Kitchenette',
        styleTag: 'Utility Fit-Out · Walnut-Tone Worktop',
        filterGroup: 'Howdens Style',
        finishSummary: 'Open Framed Shelves · Built-In Microwave Niche · Prep Sink',
        description:
          'Durable secondary utility installation maximising wall shelving and concealed white-goods storage.',
        image: KITCHEN_MEDIA.utilityOpenShelving,
        imageAlt: 'Utility kitchenette fitted with grey upper open shelving and walnut-tone worktop',
      },
    ],
    processHeading: 'Your Howdens Kitchen Installation Schedule',
    processIntro:
      'Structured coordination designed around depot collection dates and builder/renovation timelines.',
    processSteps: [
      {
        step: '01',
        title: 'Share Depot Plan & Quote',
        detail:
          'Send through your Howdens CAD drawings and item list (or builder depot quote) so we can scope your fitting cleanly.',
      },
      {
        step: '02',
        title: 'Pre-Fit Measurement & Pipe Check',
        detail:
          'We verify depot elevations against real room dimensions, confirming radiator clearance, duct exits, and service feeds.',
      },
      {
        step: '03',
        title: 'Rigid Unit & Island Installation',
        detail:
          'Carcasses are locked level, tall ovens housed, and islands braced solidly before fitting worktops or doors.',
      },
      {
        step: '04',
        title: 'Doors, Lamona Appliances & Snag Check',
        detail:
          'Every door and drawer is aligned, appliances fitted, plinths sealed, and the finished room inspected line by line.',
      },
    ],
    trustHeading: 'Why Choose Us for Howdens Kitchen Fitting?',
    trustPoints: [
      {
        title: 'Experienced Across Every Howdens Depot Layout',
        detail:
          'Quick reading of Howdens unit codes means faster setup, fewer site queries, and cleaner finishing details.',
      },
      {
        title: 'Ideal for Homeowners, Extensions & Landlords',
        detail:
          'Whether fitting one bespoke Chelford family kitchen or coordinating a full property refurbishment across the Midlands.',
      },
      {
        title: 'Honest Independent Pricing',
        detail:
          'Direct installation quotation with zero inflated trade markups on fitting labour.',
      },
    ],
    faqs: [
      {
        question: 'Can you install a Howdens kitchen ordered through my builder or trade contact?',
        answer:
          'Yes. If your builder or trade account holder has arranged supply from Howdens, we can step in cleanly as your dedicated kitchen installation team once delivery is scheduled.',
      },
      {
        question: 'Are you employed by Howdens Joinery?',
        answer:
          'No. AZA Kitchens & Bedrooms is an independent Birmingham installer experienced with kitchens supplied by Howdens — we have no corporate affiliation with Howdens.',
      },
      {
        question: 'Do you fit Howdens solid wood and compact laminate worktops?',
        answer:
          'Yes. We cut, scribe, seal, and oil timber tops cleanly and handle precision routing and clamping across Howdens standard and slimline laminate surfaces.',
      },
      {
        question: 'Can you fit integrated Lamona appliances supplied in my Howdens bundle?',
        answer:
          'Yes. We install Lamona ovens, hobs, extractors, dishwashers, and integrated fridge-freezers alongside cabinetry fitting.',
      },
      {
        question: 'How soon can you quote a Howdens kitchen fit in Birmingham?',
        answer:
          'Send your Howdens depot PDF drawings via WhatsApp or our online form and we will reply promptly to arrange an estimate or site survey.',
      },
    ],
    ctaHeading: 'Got a Howdens Kitchen Ready to Fit?',
    ctaBody:
      'Message our Birmingham workshop with your Howdens plan for dependable scheduling and crisp carpentry across the Midlands.',
  },

  '/nobilia-kitchen-installation': {
    id: 'nobilia',
    brandName: 'Nobilia',
    route: '/nobilia-kitchen-installation',
    logoSrc: nobiliaLogo,
    logoAlt: 'Nobilia logo',
    officialUrl: 'https://www.nobilia.de/en/',
    seo: {
      title: 'Nobilia Kitchen Installation Birmingham | German Kitchen Fitters | AZA Kitchens',
      description:
        'Specialist Nobilia German kitchen installation in Birmingham and the Midlands. Precision fitting for Line N handleless, Line One, and rigid modular Nobilia suites.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent Nobilia Kitchen Fitting · Birmingham & Midlands',
    h1: 'Nobilia German Kitchen Installation in Birmingham',
    heroLead:
      'Precision installation built for rigid German engineering — serving kitchens supplied by Nobilia including Line N horizontal handleless profiles, Line One push-to-open cabinetry, and wide tall towers.',
    heroImage: KITCHEN_MEDIA.anthraciteHandleless,
    heroImageAlt: 'Anthracite matte handleless L-shaped German-style kitchen with warm under-cabinet LEDs',
    introHeading: 'Precision German Kitchen Fitting Across the Midlands',
    introParagraphs: [
      'Nobilia is Europe’s largest kitchen manufacturer, renowned for factory-built rigid cabinets, crisp architectural symmetry, and clean horizontal handleless lines. Because German cabinetry relies on ultra-tight tolerance shadow gaps and continuous grip-ledge extrusions, sloppy on-site levelling immediately disrupts the aesthetic.',
      'AZA Kitchens & Bedrooms provides independent specialist installation for kitchens supplied by Nobilia across Birmingham and the Midlands. Not affiliated with Nobilia or independent retailers, our focus is giving your German cabinetry the millimetre-flat datum lines and seamless scribing it was engineered for.',
    ],
    brandOverviewHeading: 'Fitting Line N Handleless & German Modular Grids',
    brandOverviewParagraphs: [
      'Unlike basic UK cabinets with forgiving handle pulls, Nobilia Line N handleless kitchens and Line One push-to-open suites depend on straight floors, continuous metal recessed rails, and plumb tall-bank framing so every vertical shadow reveal measures cleanly top to bottom.',
      'We inspect plasterwork tolerances thoroughly before lifting cabinets into place, shim tall housings precisely, and calibrate integrated Siemens, Bosch, Neff, or Bora-style appliances to sit flush with the surrounding German fronts.',
    ],
    brandRanges: [
      {
        name: 'Line N Handleless Recessed Profiles',
        notes:
          'Accurate cutting, internal lighting routing, and alignment of continuous aluminium grip ledges across L-runs, islands, and tall larder columns.',
      },
      {
        name: 'Line One Minimalist Flush Doors',
        notes:
          'Fine tuning of push-to-open latches and concealed soft-close runners so handle-free slabs sit flush on one uniform plane.',
      },
      {
        name: 'Nobilia XL Height & Deep Drawers',
        notes:
          'Proper ergonomic plinth setting and heavy-load wall anchoring for Nobilia’s extra-capacity tall base cabinets and glass-sided drawers.',
      },
    ],
    servicesHeading: 'Nobilia Installation Capabilities',
    servicesIntro:
      'Specialist installation tailored specifically to European rigid cabinetry, precision extrusions, and minimalist worktop transitions.',
    services: [
      {
        title: 'Laser-Levelled German Carcass Calibration',
        detail:
          'Sub-millimetre plinth levelling across wide open-plan extensions so multi-metre handleless drawer banks line through cleanly.',
      },
      {
        title: 'Line N Profile Cutting & Shadow-Gap Trim',
        detail:
          'Clean mitring and edge-cap finishing of horizontal grip-channel trims around exposed island corners and tall oven housings.',
      },
      {
        title: 'Minimalist Island & Thin-Profile Worktop Prep',
        detail:
          'Rigid bracing for cantilevered islands, flush-inset induction hobs, and laser-flat subframes ready for ceramic, Dekton, or quartz.',
      },
      {
        title: 'Twin-Oven, Tall Larder & Pocket Door Alignment',
        detail:
          'Precision vertical alignment across stacked eye-level ovens, warming drawers, integrated tall refrigeration, and internal larder pulls.',
      },
      {
        title: 'Architectural Scribed Infill Panels',
        detail:
          'Clean shadow-gap or tight wall scribing using factory-matched Nobilia cheek panels so plaster discrepancies stay invisible.',
      },
      {
        title: 'Integrated Lighting & Concealed Extraction',
        detail:
          'Low-voltage transformer routing inside tall gables, channel LED strip setup, and flush ceiling/downdraft hob ducting.',
      },
    ],
    galleryHeading: 'Minimalist Flush, Concrete & Gloss German Aesthetics',
    galleryIntro:
      'Portfolio installations showcasing clean twin-oven banks, textured concrete slab fronts, and sleek reflective runs.',
    galleryItems: [
      {
        id: 'nob-gal-1',
        title: 'Anthracite Handleless & Under-Cabinet LED Kitchen',
        styleTag: 'Line N Handleless · Anthracite Matte',
        filterGroup: 'Nobilia Style',
        finishSummary: 'Flush Horizontal Reveals · Warm LED Strips · Herringbone Floor',
        description:
          'Clean handleless horizontal shadow gaps running cleanly across base cabinetry paired with warm task lighting and black extraction.',
        image: KITCHEN_MEDIA.anthraciteHandleless,
        imageAlt: 'Anthracite matte handleless L-shaped kitchen with warm under-cabinet LED lighting',
      },
      {
        id: 'nob-gal-2',
        title: 'Textured Concrete L-Shape & Veined Stone Run',
        styleTag: 'Architectural Matte · Concrete Texture',
        filterGroup: 'Nobilia Style',
        finishSummary: 'Industrial Slab Fronts · Black Tapware · Induction Cooking',
        description:
          'L-shaped architectural concrete-effect cabinetry paired with marble-veined worktops, induction hob, and black chimney extractor.',
        image: KITCHEN_MEDIA.concreteLShape,
        imageAlt: 'Concrete-effect textured L-shaped kitchen with marble-veined countertop and black chimney extractor',
      },
      {
        id: 'nob-gal-3',
        title: 'Light Grey Flush & Twin Eye-Level Oven Bank',
        styleTag: 'German Grid · Twin Wall Ovens',
        filterGroup: 'Nobilia Style',
        finishSummary: 'Matte Light Grey · Balanced Vertical Reveals · Marble Walls',
        description:
          'Clean horizontal drawer alignment framing dual built-in eye-level ovens with seamless transition across floor and splashback.',
        image: KITCHEN_MEDIA.lightGreyTwinOvens,
        imageAlt: 'Light grey modern German-style kitchen with twin built-in eye-level ovens',
      },
    ],
    processHeading: 'Precision Workflow for Nobilia Kitchens',
    processIntro:
      'German kitchens reward thorough preparation before a single drill touches the wall.',
    processSteps: [
      {
        step: '01',
        title: 'Technical Pack & Elevation Audit',
        detail:
          'Review your retailer’s Nobilia factory drawings, electrical/plumbing schematics, and island tolerances.',
      },
      {
        step: '02',
        title: 'Pre-Fit Laser Floor & Wall Check',
        detail:
          'Inspect new extension screeds, out-of-plumb corners, and ceiling heights to plan infill tolerances cleanly.',
      },
      {
        step: '03',
        title: 'Datum Levelling & Line N Assembly',
        detail:
          'Set carcasses on one continuous datum, fit recessed channels, and secure heavy tall towers without twist.',
      },
      {
        step: '04',
        title: 'Millimetre Reveal Calibration',
        detail:
          'Tune every drawer front, tall door, appliance bezel, and LED diffuser until every shadow gap matches.',
      },
    ],
    trustHeading: 'Why Specialists Trust AZA With German Cabinetry',
    trustPoints: [
      {
        title: 'True Respect for Tight Shadow Gaps',
        detail:
          'German grids allow zero slop — we bring laser levels, fine-tooth track saws, and hinge patience to match factory build quality.',
      },
      {
        title: 'Experienced With Thin Ceramic & Quartz Preps',
        detail:
          'Levelled subframes and steel support rails positioned strictly to stone fabricator deflection specs.',
      },
      {
        title: 'Independent Birmingham Specialist Service',
        detail:
          'Personal accountability from first check-in to sparkling completed room across Birmingham and the Midlands.',
      },
    ],
    faqs: [
      {
        question: 'Can you install a Nobilia kitchen bought via an independent showroom or supplier?',
        answer:
          'Yes. Whether supplied through a local Birmingham kitchen studio or an online German kitchen supplier, we install Nobilia cabinetry independently to factory-aligned tolerances.',
      },
      {
        question: 'Are you an official Nobilia partner or German dealership?',
        answer:
          'No. AZA Kitchens & Bedrooms is an independent installation specialist experienced fitting kitchens supplied by Nobilia.',
      },
      {
        question: 'What makes installing a Nobilia Line N handleless kitchen different from standard units?',
        answer:
          'Line N uses continuous horizontal recessed channels that sit between cabinets and doors. Every cabinet run must sit laser-flat and plumb so channels align without stepped joints across corners and tall housings.',
      },
      {
        question: 'Do you prep Nobilia islands for downdraft hobs and thin stone worktops?',
        answer:
          'Yes. We check extractor ducting runs through floor channels, build solid subframe bracing, and verify flush levels ready for ceramic or quartz templating.',
      },
      {
        question: 'Which areas of the Midlands do you cover for German kitchen fitting?',
        answer:
          'We cover Birmingham, Solihull, Sutton Coldfield, Edgbaston, Lichfield, Coventry, Wolverhampton, and surrounding Midlands postcodes.',
      },
    ],
    ctaHeading: 'Installing a Nobilia Kitchen in Birmingham or the Midlands?',
    ctaBody:
      'Share your Nobilia elevation pack with us to discuss fitting dates, prep requirements, and a transparent installation quote.',
  },

  '/schmidt-kitchen-installation': {
    id: 'schmidt',
    brandName: 'Schmidt Kitchens',
    route: '/schmidt-kitchen-installation',
    logoSrc: schmidtLogo,
    logoAlt: 'Schmidt Kitchens logo',
    officialUrl: 'https://schmidttwickenham.co.uk/',
    seo: {
      title: 'Schmidt Kitchen Installation Birmingham | Bespoke Made-to-Measure Fitters | AZA Kitchens',
      description:
        'Independent Schmidt kitchen installation in Birmingham and the Midlands. Precision fitting for Schmidt bespoke 3D-fit cabinetry, Arcos, Supermat Eolis, and islands.',
      schemaType: 'Service',
    },
    heroEyebrow: 'Independent Schmidt Kitchen Fitting · Birmingham & Midlands',
    h1: 'Schmidt Kitchen Installation & Bespoke Joinery Fitting',
    heroLead:
      'Detailed installation for kitchens and interior cabinetry supplied by Schmidt — crafted to honour millimetre-bespoke 3D-fit dimensions, anti-fingerprint nano surfaces, and seamless architectural lines.',
    heroImage: KITCHEN_MEDIA.heroOakKitchen,
    heroImageAlt: 'Sunlit bespoke open-plan kitchen with natural oak island and honed architectural stonework',
    introHeading: 'Precision Fitting for Made-to-Measure Schmidt Kitchens',
    introParagraphs: [
      'Schmidt kitchens stand apart for millimetre-exact 3D-fit manufacturing: variable unit depths, tailored heights, zero wasted void fillers, and colour-coordinated interiors extending from kitchen islands out into utility rooms and living media units.',
      'When installing bespoke cabinetry where every millimetre was planned on computer down to exact wall widths, the site fit must match that ambition. AZA Kitchens & Bedrooms provides independent installation across Birmingham and the Midlands for kitchens supplied by Schmidt — protecting delicate anti-fingerprint finishes and scribed end profiles cleanly from delivery to completion.',
    ],
    brandOverviewHeading: 'Installing Schmidt 3D-Fit Cabinetry & Nano-Matt Finishes',
    brandOverviewParagraphs: [
      'Schmidt collections such as Arcos and ultra-matt Supermat Eolis combine refined European proportions with coordinated back panels, angled architectural units, and soft-close high-capacity drawers.',
      'Because variable-depth Schmidt cabinetry leaves little forgiving dead-space behind units, checking service pipework recesses, concealed ventilation grilles, and wall squareness ahead of mounting ensures bespoke drawers close softly without touching copper pipes or plaster bumps.',
    ],
    brandRanges: [
      {
        name: '3D-Fit Made-to-Measure Carcasses',
        notes:
          'Millimetre-custom width, height, and depth units carefully verified against room walls and anchored with zero racking.',
      },
      {
        name: 'Arcos & Supermat Eolis Nano-Laminate',
        notes:
          'Careful handling, protective masking, and hairline gap adjustment on ultra-matt anti-fingerprint and textured wood-effect doors.',
      },
      {
        name: 'Coordinated Kitchen, Living & Wardrobe Joinery',
        notes:
          'Continuous installation where Schmidt open-plan kitchen elevations flow into matching utility runs, media shelving, or tall storage walls.',
      },
    ],
    servicesHeading: 'Schmidt Kitchen & Interior Installation Services',
    servicesIntro:
      'Patient, craft-led installation matched to bespoke made-to-measure specifications.',
    services: [
      {
        title: 'Custom Width & Depth Cabinet Installation',
        detail:
          'Precise wall checking and bracket calibration so made-to-measure cabinets glide cleanly into alcoves and open-plan runs.',
      },
      {
        title: 'Anti-Fingerprint Door & Drawer Alignment',
        detail:
          'Protecting Supermat Eolis and lacquered surfaces with clean gloves and pads while balancing narrow uniform reveals.',
      },
      {
        title: 'Bespoke Island & Waterfall End Fitting',
        detail:
          'Anchored open-plan entertaining islands with mitred waterfall gables, concealed sockets, and wine/coffee zones.',
      },
      {
        title: 'Sloped Ceiling & Architectural Wall Scribing',
        detail:
          'Custom scribing around chimney breasts, steel columns, and vaulted open-plan roof lines without oversized filler strips.',
      },
      {
        title: 'Integrated Appliance & Boiling Tap Setup',
        detail:
          'Clean housing of flush ovens, vented induction hobs, integrated dishwashers, and under-sink filtration/boiling systems.',
      },
      {
        title: 'Open-Plan Utility & Living Elevation Continuity',
        detail:
          'Extending your kitchen palette consistently into coordinated laundry cupboards, pantry towers, and living media bays.',
      },
    ],
    galleryHeading: 'Made-to-Measure Kitchen, Pantry & Open-Plan Installations',
    galleryIntro:
      'Examples highlighting tailored island architecture, reeded oak pantry craft, and flush contemporary elevations.',
    galleryItems: [
      {
        id: 'sch-gal-1',
        title: 'Sunlit Natural Oak Island & Architectural Perimeter',
        styleTag: 'Bespoke Open-Plan · Timber & Limestone',
        filterGroup: 'Schmidt Style',
        finishSummary: 'Full-Depth Timber Island · Honed Stone Perimeter · Flush Tall Run',
        description:
          'Expansive kitchen-diner built around a textured timber island aligned cleanly to perimeter pantry towers.',
        image: KITCHEN_MEDIA.heroOakKitchen,
        imageAlt: 'Sunlit bespoke kitchen with natural oak island and perimeter tall cabinetry',
      },
      {
        id: 'sch-gal-2',
        title: 'Cream Cabinetry & Reeded Glass Display Pantry',
        styleTag: 'Coordinated Joinery · Fluted Glass & Brass',
        filterGroup: 'Schmidt Style',
        finishSummary: 'Reeded Oak Tower · Veined Travertine · Concealed Strip LED',
        description:
          'Refined cabinetry combining closed storage doors with warm backlit reeded glassware shelving.',
        image: KITCHEN_MEDIA.craftReedDresser,
        imageAlt: 'Warm painted cabinetry beside a fluted glass oak pantry tower',
      },
      {
        id: 'sch-gal-3',
        title: 'Matte Slate & Marble-Veined Contemporary Run',
        styleTag: 'Contemporary Matte · Seamless Surface Flow',
        filterGroup: 'Schmidt Style',
        finishSummary: 'Matte Slab Fronts · Marble-Veined Worktop · Five-Burner Hob',
        description:
          'Crisp matte door alignment paired with clean bar hardware and wide pan drawer banks.',
        image: KITCHEN_MEDIA.matteSlateBlue,
        imageAlt: 'Matte slate contemporary kitchen cabinets with marble-veined countertop',
      },
    ],
    processHeading: 'Our Installation Approach for Bespoke Schmidt Suites',
    processIntro:
      'Patient precision from initial architectural review to calm white-glove handover.',
    processSteps: [
      {
        step: '01',
        title: 'Architectural Plan & Service Check',
        detail:
          'Review your Schmidt unit drawings, lighting circuit diagrams, and exact pipework zone depths before scheduling.',
      },
      {
        step: '02',
        title: 'Sub-Millimetre Room Verification',
        detail:
          'Confirm wall squareness, ceiling plumbness, and slab floor flatness to protect tight 3D-fit tolerances.',
      },
      {
        step: '03',
        title: 'Careful Assembly & Datum Anchoring',
        detail:
          'Install every tower, variable-depth carcass, and island frame calmly without rushing or forcing bespoke parts.',
      },
      {
        step: '04',
        title: 'Final Tune, Clean & Walkthrough',
        detail:
          'Inspect lighting, soft-close tension, appliance integration, and ultra-matt surfaces before handing over your finished room.',
      },
    ],
    trustHeading: 'Why Homeowners Trust AZA With Bespoke Cabinetry',
    trustPoints: [
      {
        title: 'Craftsmen Across Kitchens, Wardrobes & Media Walls',
        detail:
          'Because we design and fit bespoke kitchens, bedrooms, wardrobes, and media walls daily, multi-room Schmidt schemes feel natural to us.',
      },
      {
        title: 'Zero Rushing on Delicate Ultra-Matt Surfaces',
        detail:
          'Handled with clean protective pads and soft clamps so anti-fingerprint doors arrive blemish-free at sign-off.',
      },
      {
        title: 'Direct Midlands Communication',
        detail:
          'Based in Birmingham and serving homes across the Midlands with prompt direct WhatsApp, phone, and email support.',
      },
    ],
    faqs: [
      {
        question: 'Can you install a bespoke kitchen supplied by Schmidt?',
        answer:
          'Yes. We provide independent installation for kitchens and interior cabinetry supplied by Schmidt across Birmingham and the Midlands.',
      },
      {
        question: 'Are you an official Schmidt franchise or showroom installer?',
        answer:
          'No. AZA Kitchens & Bedrooms operates independently and is experienced installing made-to-measure kitchens supplied by Schmidt.',
      },
      {
        question: 'Can you handle matching Schmidt media walls or wardrobe units alongside the kitchen?',
        answer:
          'Yes. In addition to kitchens, AZA Kitchens & Bedrooms routinely installs fitted bedrooms, wardrobes, and living room media walls, keeping finishes cohesive across open-plan homes.',
      },
      {
        question: 'What special care is needed when fitting Supermat or anti-fingerprint cabinetry?',
        answer:
          'Surfaces are masked until heavy cutting completes, handled with clean padded supports, and wiped only with dry or lightly damp soft microfibre cloths.',
      },
      {
        question: 'How do I request an installation quote for my Schmidt kitchen?',
        answer:
          'Send over your layout plan PDF and target delivery dates through our Contact page or WhatsApp and we will arrange an estimate or site visit.',
      },
    ],
    ctaHeading: 'Planning a Schmidt Kitchen Fit in Birmingham or the Midlands?',
    ctaBody:
      'Share your bespoke elevation plan with AZA Kitchens & Bedrooms to discuss schedule availability and tailored installation pricing.',
  },
};

export const BRAND_PAGE_LIST: BrandPageData[] = Object.values(BRAND_PAGES_BY_ROUTE);

export const BRAND_ROUTE_SET = new Set<BrandInstallationRoute>(
  BRAND_PAGE_LIST.map((b) => b.route)
);

export const BRAND_SEO_MAP: Record<BrandInstallationRoute, PageSEO> = {
  '/wren-kitchen-installation': BRAND_PAGES_BY_ROUTE['/wren-kitchen-installation'].seo,
  '/wickes-kitchen-installation': BRAND_PAGES_BY_ROUTE['/wickes-kitchen-installation'].seo,
  '/b-and-q-kitchen-installation': BRAND_PAGES_BY_ROUTE['/b-and-q-kitchen-installation'].seo,
  '/magnet-kitchen-installation': BRAND_PAGES_BY_ROUTE['/magnet-kitchen-installation'].seo,
  '/howdens-kitchen-installation': BRAND_PAGES_BY_ROUTE['/howdens-kitchen-installation'].seo,
  '/nobilia-kitchen-installation': BRAND_PAGES_BY_ROUTE['/nobilia-kitchen-installation'].seo,
  '/schmidt-kitchen-installation': BRAND_PAGES_BY_ROUTE['/schmidt-kitchen-installation'].seo,
};

import { KITCHEN_MEDIA, STUDIO_IMAGES } from './siteData';
import mediaWallImg from '../assets/images/hero_media_wall_1796206471669.jpg';
import bedroomLoftEavesImg from '../assets/images/gallery_bedroom_loft_eaves_1796217210647.jpg';
import assetKitchenSageAlt from '../../assets/images/kitchen-sage-shaker-alt.jpg';
import type { BlogArticle } from '../types';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-kitchen-install-checklist',
    slug: 'kitchen-installation-preparation-checklist-birmingham',
    title: 'Pre-Installation Checklist: Preparing Your Kitchen Before Fitters Arrive',
    category: 'Kitchen Planning',
    publishedDate: 'March 2026',
    readTime: '5 min read',
    summary:
      'From first-fix plumbing and electrics to clear delivery pathways and subfloor timing, discover the practical steps that keep your kitchen fit-out running on schedule.',
    image: STUDIO_IMAGES.installationCraft,
    imageAlt:
      'Kitchen installer measuring and fitting upper cabinetry and fluted kitchen island during renovation',
    keyTakeaways: [
      'Complete plastering, first-fix plumbing, and dedicated appliance circuits before cabinetry arrives.',
      'Check every delivered box against your order schedule 48 hours ahead of day one.',
      'Decide floor timing early: rigid vinyl or tiling before carcasses vs. floating wood up to plinths.',
    ],
    sections: [
      {
        heading: '01. First-Fix Services & Wall Readiness',
        paragraphs: [
          'Smooth kitchen installation starts before a single unit leaves its packaging. Water feeds, waste outlets, isolated cooker switches, and extractor ducting exits need to sit cleanly inside your cabinet plan so tall larders and integrated washing machines push tight to the wall.',
          'In older Birmingham terraces and extended semis, fresh plaster skim around window reveals and hob walls should dry out thoroughly before cabinetry is scribed tight against it.',
        ],
      },
      {
        heading: '02. Managing Deliveries & Box Inventories',
        paragraphs: [
          'Whether your kitchen arrives flat-packed or pre-built from suppliers such as Wren, Wickes, B&Q, Magnet, Howdens, Nobilia, or Schmidt, stacking numbered cartons neatly in an adjacent ground-floor room speeds up carcass assembly and protects fragile glass doors.',
          'Checking corner posts, end panels, hinges, and sink templates early prevents mid-week delays while your worktops are out of action.',
        ],
      },
      {
        heading: '03. Flooring Order: Under Units vs. Up to Plinths',
        paragraphs: [
          'Porcelain tiles and glued LVT often run wall-to-wall beforehand for clean appliance sliding, whereas floating herringbone laminate works best laid right up to fitted cabinet legs before kickboards are scribed on top. Confirming this during your home survey keeps threshold heights level.',
        ],
      },
    ],
  },
  {
    id: 'blog-uk-european-kitchen-brands',
    slug: 'comparing-uk-and-european-kitchen-cabinets-on-site',
    title: 'Rigid vs. Flat-Pack & UK vs. German Kitchens: What Fitters Look For',
    category: 'Brands & Buying',
    publishedDate: 'February 2026',
    readTime: '4 min read',
    summary:
      'An independent fitter perspective on carcass thickness, handleless rail profiles, laser datum levelling, and scribed filler accuracy across major kitchen suppliers.',
    image: KITCHEN_MEDIA.taupeVaulted,
    imageAlt:
      'Installed taupe handleless fitted kitchen inside an extended modern room with sliding garden doors',
    keyTakeaways: [
      'A laser datum line across the highest floor spot ensures worktops and tall banks remain dead level.',
      'True handleless rail channels require exact vertical alignment across tall oven and fridge stacks.',
      'Even factory-built units rely on careful on-site wall scribing for a crisp bespoke finish.',
    ],
    sections: [
      {
        heading: 'Why Site Level Matters More Than Brochure Specs',
        paragraphs: [
          'Out-of-plumb walls and gently sloping screed floors are normal in both Victorian brickwork and modern open-plan extensions. Before fitting a single base cabinet, we laser-datum the entire room perimeter so plinths absorb floor dips without straining drawer runners.',
        ],
      },
      {
        heading: 'Working Across Major UK & European Systems',
        paragraphs: [
          'Each supplier brings subtle mechanical differences: European grids from Nobilia or Schmidt often use tall architectural door lines and specific plinth heights, whereas UK retail ranges from Wren, Wickes, Magnet, B&Q, and Howdens vary between flat-pack cam locks and rigid cammed carcasses.',
          'Because we fit independently across all seven brands every month, we bring the right jigs, mason’s mitre tooling, and spare fixings so no cabinet tolerance catches your project off guard.',
        ],
      },
    ],
  },
  {
    id: 'blog-kitchen-under-cabinet-lighting',
    slug: 'layering-under-cabinet-led-lighting-in-shaker-kitchens',
    title: 'Warm Under-Cabinet LEDs & Task Lighting for Shaker and Matte Kitchens',
    category: 'Kitchen Planning',
    publishedDate: 'February 2026',
    readTime: '4 min read',
    summary:
      'See how recessed warm strip lighting transforms matte sage green and cashmere doors between bright daylight cooking and relaxed evening hosting.',
    image: assetKitchenSageAlt,
    imageAlt:
      'Sage green Shaker kitchen illuminated with warm under-cabinet LED strips and ceiling spotlights',
    keyTakeaways: [
      'Pair 2700K–3000K warm white LEDs with sage green, cashmere, and marble-effect surfaces.',
      'Locate low-profile drivers inside top bridge units or above wall cupboards for future access.',
      'Always separate ceiling spotlights, under-cabinet task strips, and plinth lighting onto independent switches.',
    ],
    sections: [
      {
        heading: 'Eliminating Shadows Over Worktops',
        paragraphs: [
          'Downlights placed down the centre of a kitchen ceiling often sit behind your shoulders when standing at the sink or hob, casting shadows across the prep zone. Routing continuous LED aluminium diffusers beneath the front lip of wall units bathes marble-effect and stone worktops directly in even illumination.',
        ],
      },
      {
        heading: 'Choosing the Right Colour Temperature',
        paragraphs: [
          'Harsh cool-white strips (5000K+) can make heritage greens and cashmere tones look sterile. Selecting warm white (2700K–3000K) preserves timber warmth, softens brass or matte black hardware, and lets you switch off overhead spotlights in the evening.',
        ],
      },
    ],
  },
  {
    id: 'blog-bedroom-bridging-and-eaves',
    slug: 'maximising-bedroom-storage-bridging-and-loft-eaves',
    title: 'Over-Bed Bridging & Loft-Eaves Wardrobes: Smart Bedroom Layouts',
    category: 'Bedroom & Wardrobe Guides',
    publishedDate: 'January 2026',
    readTime: '5 min read',
    summary:
      'Practical spacing rules for bay windows, mirrored sliding vs. hinged clearance, over-bed lockers, and scribed attic wardrobes in Birmingham bedrooms.',
    image: bedroomLoftEavesImg,
    imageAlt:
      'Fitted cashmere bedroom wardrobes custom scribed along sloping loft conversion ceiling lines',
    keyTakeaways: [
      'Maintain at least 650mm walkway clearance around bed corners when choosing hinged doors.',
      'Recessed over-bed bridge spotlights add gentle reading warmth without cluttering nightstands.',
      'Use custom bevelled top infill plates on sloped dormer ceilings to eliminate wasted corner gaps.',
    ],
    sections: [
      {
        heading: 'Hinged Bridge Units vs. Compact Sliding Doors',
        paragraphs: [
          'Where full room width sits along the headboard wall, flanking twin wardrobes joined by high-level bridge cupboards wrap the bed cleanly while leaving walkways untouched. In narrower spare bedrooms, full-height mirrored sliding panels bounce natural window light back across the room with zero outward door swing.',
        ],
      },
      {
        heading: 'Turning Awkward Loft Angles Into Usable Hanging Space',
        paragraphs: [
          'Standard freestanding wardrobes stop awkwardly short of pitched eaves and leave uneven dust pockets behind them. By scribing vertical carcass partitions directly under rafters and stepping rail heights progressively across the wall, loft bedrooms gain uninterrupted everyday storage.',
        ],
      },
    ],
  },
  {
    id: 'blog-media-wall-ventilation-cables',
    slug: 'designing-recessed-media-wall-cables-and-ventilation',
    title: 'Planning a Recessed Media Wall Without Cable Clutter or Heat Trap',
    category: 'Media Walls & Joinery',
    publishedDate: 'January 2026',
    readTime: '4 min read',
    summary:
      'Key measurements for TV bracket recesses, recessed soundbars, breathable console cupboards, fluted oak slatting, and electric hearth clearances.',
    image: mediaWallImg,
    imageAlt:
      'Bespoke living room media wall with fluted timber joinery, recessed hearth, and backlit shelves',
    keyTakeaways: [
      'Size the TV recess with 30–40mm finger & airflow clearance around the frame for future screen upgrades.',
      'Install wide brush-plate conduit ducts between screen height and lower cupboard sockets.',
      'Allow discreet passive ventilation slots inside low cabinets housing routers, amps, or consoles.',
    ],
    sections: [
      {
        heading: 'Future-Proofing the Television Recess',
        paragraphs: [
          'Framing a recess rigidly to your current television’s exact millimetre bezel leaves zero room if you upgrade to a wider screen later. Leaving a crisp perimeter shadow reveal frames the display cleanly while providing natural convection airflow behind the panel.',
        ],
      },
      {
        heading: 'Hidden Power, Soundbars & Hearth Heat Clearances',
        paragraphs: [
          'Linear electric fires require clear clearance heights below timber floating plinths or stone-effect surrounds. Routing double socket spurs, aerial feeds, and twin HDMI conduits behind vertical fluted slats keeps every wire out of sight from the sofa.',
        ],
      },
    ],
  },
  {
    id: 'blog-cabinet-surface-care',
    slug: 'caring-for-matte-gloss-cabinets-and-worktops',
    title: 'Everyday Care Guide for Matte, High-Gloss & Timber Cabinetry',
    category: 'Care & Aftercare',
    publishedDate: 'December 2025',
    readTime: '3 min read',
    summary:
      'Simple habits to prevent finger marks on anti-fingerprint matte doors, protect worktop joints from standing water, and keep soft-close hinges aligned.',
    image: KITCHEN_MEDIA.concreteLShape,
    imageAlt:
      'Clean concrete-grey matte kitchen cabinets paired with bright marble-effect worktops',
    keyTakeaways: [
      'Clean matte lacquer and high-gloss doors only with lukewarm water, mild soap, and soft microfibre cloths.',
      'Dry standing puddles around kettle steam paths and under-sink mitre joints promptly.',
      'Never hang heavy wet towels repeatedly over integrated dishwasher door tops.',
    ],
    sections: [
      {
        heading: 'Protecting Matte & Gloss Lacquer Finishes',
        paragraphs: [
          'Modern super-matte and acrylic high-gloss doors stay crisp for years when wiped gently with a damp microfibre cloth and buffed dry immediately. Cream cleaners, bleach sprays, acetone, and scouring pads dull low-sheen coatings and leave fine swirl marks across gloss lacquer.',
        ],
      },
      {
        heading: 'Worktop Mitres & Steam Prevention',
        paragraphs: [
          'Pull kettles slightly forward out from beneath wall cupboards while boiling, and wipe stray splashes along sink drainer cut-outs and mason’s mitres at the end of evening washing-up. Small hinges and drawer fronts can always be re-adjusted cleanly with a quarter turn after months of heavy pan loading.',
        ],
      },
    ],
  },
];

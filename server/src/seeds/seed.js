import { connectDatabase } from '../config/db.js';
import { env } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Artwork } from '../models/Artwork.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';
import { Testimonial } from '../models/Testimonial.js';
import { WebsiteSettings } from '../models/WebsiteSettings.js';

const PLACEHOLDER_ARTWORKS = [
  {
    title: 'Terracotta Monolith Study I',
    slug: 'terracotta-monolith-study-i',
    shortDescription:
      'Illustrative placeholder sculpture exploring organic balance in hand-worked limestone and patinated bronze.',
    description:
      'Placeholder study demonstrating contemporary sculptural form designed for quiet architectural foyers and private collections. Replace with Suraj Manjhi’s original sculpture photography from the Admin Dashboard.',
    category: 'Sculptures',
    subcategory: 'Modern Sculptures',
    images: [
      {
        url: '/images/placeholders/sculpture-modern.jpg',
        alt: 'Contemporary organic stone and bronze sculpture on travertine pedestal',
        isCover: true,
      },
      {
        url: '/images/placeholders/hero-atelier.jpg',
        alt: 'Sculpture studio composition view',
        isCover: false,
      },
    ],
    materials: 'Hand-carved Limestone & Patinated Bronze (Illustrative)',
    dimensions: '38 × 18 × 14 in',
    orientation: '3D / Free-standing',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Hand-modeled armature finished with natural mineral patina and sealed stone plinth.',
    projectLocation: 'Arjangarh Studio Showcase',
    featured: true,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 1,
  },
  {
    title: 'Heritage Relief Form',
    slug: 'heritage-relief-form',
    shortDescription:
      'Illustrative traditional Indian sandstone and antique bronze-patinated sculptural study.',
    description:
      'Placeholder sculptural study celebrating classical Indian carving sensibilities adapted for refined contemporary interiors. Custom dimensions and stone or bronze finishes available upon commission.',
    category: 'Sculptures',
    subcategory: 'Traditional Sculptures',
    images: [
      {
        url: '/images/placeholders/sculpture-traditional.jpg',
        alt: 'Hand-carved sandstone and antique bronze traditional Indian sculpture',
        isCover: true,
      },
    ],
    materials: 'Carved Sandstone & Bronze Patina (Illustrative)',
    dimensions: '30 × 16 × 12 in',
    orientation: '3D / Free-standing',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Traditional hand-chisel detailing paired with warm mineral aging.',
    projectLocation: 'Delhi NCR Concept',
    featured: true,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 2,
  },
  {
    title: 'Ochre Horizon Impasto',
    slug: 'ochre-horizon-impasto',
    shortDescription:
      'Illustrative large-scale textured abstract canvas in warm ivory, raw sienna, and muted terracotta.',
    description:
      'Placeholder abstract canvas piece illustrating layered plaster-and-pigment relief on raw linen. Built to anchor serene living spaces with tactile light and shadow movement throughout the day.',
    category: 'Abstract Art',
    subcategory: 'Abstract Paintings',
    images: [
      {
        url: '/images/placeholders/painting-abstract.jpg',
        alt: 'Large textured abstract canvas painting in warm earth tones',
        isCover: true,
      },
    ],
    materials: 'Mineral Pigment, Lime Texture & Acrylic on Raw Linen',
    dimensions: '60 × 48 in',
    orientation: 'Portrait',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Multi-layer palette-knife impasto finished in matte archival varnish.',
    projectLocation: 'Studio Collection Placeholder',
    featured: true,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 3,
  },
  {
    title: 'Sacred Arch & Lotus',
    slug: 'sacred-arch-and-lotus',
    shortDescription:
      'Illustrative contemporary-traditional Indian painting blending mineral earth hues and delicate gold leaf.',
    description:
      'Placeholder painting rooted in Indian architectural heritage and botanical symbolism, reimagined with restrained minimalist framing for modern homes and boutique hospitality spaces.',
    category: 'Traditional Art',
    subcategory: 'Traditional Indian Paintings',
    images: [
      {
        url: '/images/placeholders/painting-traditional.jpg',
        alt: 'Traditional Indian heritage painting with arches and botanical motifs',
        isCover: true,
      },
    ],
    materials: 'Earth Pigments, Gold Leaf & Acrylic on Cotton Canvas',
    dimensions: '48 × 36 in',
    orientation: 'Portrait',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Fine brush layering with hand-applied metallic leaf highlights.',
    projectLocation: 'Studio Collection Placeholder',
    featured: true,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 4,
  },
  {
    title: 'Botanical Whisper Residence Mural',
    slug: 'botanical-whisper-residence-mural',
    shortDescription:
      'Illustrative hand-painted botanical and architectural plaster mural for a sunlit living room.',
    description:
      'Placeholder residential wall mural composition demonstrating how soft charcoal linework and terracotta washes can expand spatial depth without overwhelming quiet minimalist furnishings.',
    category: 'Wall Murals',
    subcategory: 'Residential Wall Art',
    images: [
      {
        url: '/images/placeholders/mural-living.jpg',
        alt: 'Minimalist luxury living room with bespoke botanical wall mural',
        isCover: true,
      },
    ],
    materials: 'Lime Plaster Wash & Breathable Mineral Pigments',
    dimensions: '14 × 10 ft (Site-specific)',
    orientation: 'Site-specific',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Painted directly onto prepared interior wall plaster with protective matte sealer.',
    projectLocation: 'Residential Concept, Delhi',
    featured: true,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 5,
  },
  {
    title: 'Earth Rhythm 3D Wall Relief',
    slug: 'earth-rhythm-3d-wall-relief',
    shortDescription:
      'Illustrative floor-to-ceiling hand-sculpted 3D plaster relief for commercial lobbies and dining spaces.',
    description:
      'Placeholder architectural 3D wall relief showcasing carved organic strata illuminated by warm grazing light. Ideal for hotel receptions, executive lounges, and signature dining rooms.',
    category: 'Interior Wall Art',
    subcategory: 'Commercial Murals',
    images: [
      {
        url: '/images/placeholders/mural-commercial.jpg',
        alt: 'Hotel lobby featuring floor-to-ceiling 3D sculpted plaster wall relief',
        isCover: true,
      },
    ],
    materials: 'Sculpted Gypsum Relief, Natural Clay & Matte Sealant',
    dimensions: '18 × 12 ft (Custom Scale)',
    orientation: 'Site-specific',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Hand-troweled and carved in situ in multiple curing stages.',
    projectLocation: 'Hospitality Concept, NCR',
    featured: true,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 6,
  },
  {
    title: 'Solstice Linen Diptych',
    slug: 'solstice-linen-diptych',
    shortDescription:
      'Illustrative bespoke two-panel canvas painting tailored for serene bedrooms and private studies.',
    description:
      'Placeholder custom canvas diptych designed in calm ivory, sand, and terracotta tones to complement natural timber and soft architectural lighting.',
    category: 'Paintings',
    subcategory: 'Canvas Paintings',
    images: [
      {
        url: '/images/placeholders/canvas-custom.jpg',
        alt: 'Bespoke textured linen diptych painting in serene modern interior',
        isCover: true,
      },
    ],
    materials: 'Textured Gesso, Raw Linen & Earth Acrylics',
    dimensions: '72 × 42 in (Diptych)',
    orientation: 'Landscape',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Custom color-matched to interior stone, fabric, and wood swatches.',
    projectLocation: 'Custom Commission Concept',
    featured: false,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 7,
  },
  {
    title: 'Terracotta Ridge Living Wall',
    slug: 'terracotta-ridge-living-wall',
    shortDescription:
      'Illustrative bespoke 3D sculptural wall installation transforming a bare living room surface.',
    description:
      'Placeholder custom interior art project illustrating a seamless transition from plain plaster to hand-sculpted architectural relief.',
    category: 'Custom Projects',
    subcategory: '3D Wall Art',
    images: [
      {
        url: '/images/placeholders/wall-after.jpg',
        alt: 'Living room feature wall with hand-sculpted 3D terracotta relief',
        isCover: true,
      },
      {
        url: '/images/placeholders/wall-before.jpg',
        alt: 'Living room wall prior to artwork installation',
        isCover: false,
      },
    ],
    materials: 'Architectural Relief Compound & Terracotta Mineral Wash',
    dimensions: '12 × 9 ft',
    orientation: 'Site-specific',
    availability: 'Commission Available',
    customizable: true,
    creationDetails:
      'Designed around existing furniture proportions and natural window light.',
    projectLocation: 'South Delhi Residence Concept',
    featured: false,
    status: 'published',
    isPlaceholder: true,
    displayOrder: 8,
  },
];

const PLACEHOLDER_PROJECTS = [
  {
    title: 'Living Room 3D Relief Transformation',
    slug: 'living-room-3d-relief-transformation',
    category: '3D Wall Art',
    roomOrSpaceType: 'Living Room',
    location: 'South Delhi (Illustrative Case Study)',
    clientType: 'Private Residence (Placeholder)',
    description:
      'Illustrative case study demonstrating how a plain architectural living room wall is transformed into a warm, sculptural focal point through bespoke 3D plaster relief and earth-toned mineral washes.',
    creativeConcept:
      'Rather than hanging a conventional framed print, the wall itself becomes a quiet geological relief that responds to shifting morning and afternoon sunlight.',
    materialsUsed:
      'Fiber-reinforced sculptural plaster, natural marble dust, terracotta mineral pigment, breathable matte sealer.',
    artisticTechniques:
      'Layered hand-troweling, freehand relief carving, and dry-brush mineral glazing.',
    challengesAndExecution:
      'Balanced tactile depth so the artwork casts expressive grazing shadows without encroaching on the seating circulation.',
    finalOutcome:
      'An integrated architectural artwork that anchors the living space with warmth, texture, and understated permanence.',
    images: [
      {
        url: '/images/placeholders/wall-after.jpg',
        alt: 'Completed 3D terracotta wall relief in sunlit living room',
        caption: 'Completed 3D Relief Wall Installation (Illustrative)',
        isCover: true,
      },
      {
        url: '/images/placeholders/mural-living.jpg',
        alt: 'Alternative residential wall mural view',
        caption: 'Detail of hand-finished mineral surface (Illustrative)',
        isCover: false,
      },
    ],
    beforeImage: {
      url: '/images/placeholders/wall-before.jpg',
      alt: 'Unadorned living room wall before art installation',
    },
    afterImage: {
      url: '/images/placeholders/wall-after.jpg',
      alt: 'Living room wall after 3D terracotta plaster relief installation',
    },
    featured: true,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Hospitality Atrium Relief & Mural',
    slug: 'hospitality-atrium-relief-and-mural',
    category: 'Commercial Interior Art',
    roomOrSpaceType: 'Hotel Lobby & Reception',
    location: 'New Delhi NCR (Illustrative Case Study)',
    clientType: 'Boutique Hospitality (Placeholder)',
    description:
      'Illustrative commercial installation pairing monumental sculpted wall geometry with warm concealed lighting to establish an immediate sense of craft at arrival.',
    creativeConcept:
      'Inspired by eroded sandstone strata and quiet courtyard shadows, creating a tactile backdrop behind a honed travertine reception desk.',
    materialsUsed:
      'High-durability gypsum relief compound, earth oxide pigments, protective satin-matte commercial coat.',
    artisticTechniques:
      'Modular relief casting combined with on-site sculptural blending and warm patina glazing.',
    challengesAndExecution:
      'Coordinated closely with interior lighting angles so recessed ceiling grazers reveal subtle surface ridges across a double-height span.',
    finalOutcome:
      'A signature architectural landmark that elevates guest arrival and photographs effortlessly from every angle.',
    images: [
      {
        url: '/images/placeholders/mural-commercial.jpg',
        alt: 'Double-height hospitality lobby with custom 3D relief wall',
        caption: 'Double-height reception relief installation (Illustrative)',
        isCover: true,
      },
    ],
    featured: true,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Botanical Courtyard Residence Mural',
    slug: 'botanical-courtyard-residence-mural',
    category: 'Residential Interior Art',
    roomOrSpaceType: 'Drawing & Dining Area',
    location: 'Gurugram / Delhi NCR (Illustrative Case Study)',
    clientType: 'Residential Interior (Placeholder)',
    description:
      'Illustrative hand-painted interior mural uniting soft Indian botanical silhouettes with serene contemporary geometry across a primary entertaining wall.',
    creativeConcept:
      'Bringing the calm rhythm of an outdoor garden indoors through restrained warm charcoal, bone ivory, and muted terracotta tones.',
    materialsUsed:
      'Natural lime wash, archival artist pigments, low-VOC matte wall varnish.',
    artisticTechniques:
      'Freehand charcoal mapping followed by translucent wet-on-dry pigment layering.',
    challengesAndExecution:
      'Harmonized pigment warmth with existing limestone flooring and natural linen upholstery under both daylight and evening warm LEDs.',
    finalOutcome:
      'A timeless, hand-crafted backdrop that softens expansive wall proportions.',
    images: [
      {
        url: '/images/placeholders/mural-living.jpg',
        alt: 'Hand-painted botanical mural in contemporary residential living room',
        caption: 'Living space botanical mural composition (Illustrative)',
        isCover: true,
      },
    ],
    featured: true,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Collector Study Canvas & Sculpture Pairing',
    slug: 'collector-study-canvas-and-sculpture-pairing',
    category: 'Custom Canvas Commission',
    roomOrSpaceType: 'Private Study & Bedroom Suite',
    location: 'Delhi (Illustrative Case Study)',
    clientType: 'Private Collector (Placeholder)',
    description:
      'Illustrative dual commission pairing a large-scale textured linen diptych painting with a companion freestanding bronze-and-stone studio sculpture.',
    creativeConcept:
      'Creating visual dialogue between two-dimensional impasto relief on the wall and three-dimensional negative space on the pedestal.',
    materialsUsed:
      'Belgian-style raw linen, mineral gesso, earth acrylics, carved stone & bronze.',
    artisticTechniques:
      'Impasto palette work and lost-wax / hand-carved sculptural detailing.',
    challengesAndExecution:
      'Calibrated scale and tonal continuity across two distinct mediums so each piece stands alone yet belongs to one architectural story.',
    finalOutcome:
      'A cohesive private sanctuary rooted in tactile craft.',
    images: [
      {
        url: '/images/placeholders/canvas-custom.jpg',
        alt: 'Custom textured canvas diptych in private study',
        caption: 'Custom diptych canvas in situ (Illustrative)',
        isCover: true,
      },
      {
        url: '/images/placeholders/sculpture-modern.jpg',
        alt: 'Companion organic limestone and bronze sculpture',
        caption: 'Companion studio sculpture (Illustrative)',
        isCover: false,
      },
    ],
    featured: false,
    status: 'published',
    isPlaceholder: true,
  },
];

const PLACEHOLDER_SERVICES = [
  {
    title: 'Custom Sculpture Design',
    slug: 'custom-sculpture-design',
    shortDescription:
      'Original conceptual sculptures conceived in dialogue with your architecture, landscape, or private collection.',
    fullDescription:
      'From initial maquette and proportion studies to material selection, every custom sculpture is tailored to its intended room, garden, or courtyard.',
    benefits: [
      'Site-specific scale and sightline planning',
      'Choice of stone, clay, terracotta, fiber, metal patina, or mixed media',
      'One-of-a-kind sculptural presence',
    ],
    customizationOptions: [
      'Tabletop, pedestal, or monumental scale',
      'Indoor or weather-resistant outdoor finishes',
      'Custom plinth integration',
    ],
    image: {
      url: '/images/placeholders/sculpture-modern.jpg',
      alt: 'Custom sculpture design study',
    },
    displayOrder: 1,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Handmade Sculpture',
    slug: 'handmade-sculpture',
    shortDescription:
      'Individually hand-sculpted contemporary, figurative, traditional, and decorative sculptural works crafted in the Arjangarh studio.',
    fullDescription:
      'Each piece is shaped by hand without mass-production shortcuts, preserving subtle tool marks and authentic material character.',
    benefits: [
      'Authentic artisan hand-finishing',
      'Rich surface patina and tactile depth',
      'Direct collaboration with the sculptor',
    ],
    customizationOptions: [
      'Abstract, modern, or traditional Indian motifs',
      'Bronze, stone, terracotta, or resin-stone finishes',
      'Bespoke dimensions',
    ],
    image: {
      url: '/images/placeholders/sculpture-traditional.jpg',
      alt: 'Handmade traditional and contemporary sculpture',
    },
    displayOrder: 2,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Canvas Painting',
    slug: 'canvas-painting',
    shortDescription:
      'Gallery-grade original paintings on canvas spanning modern abstract compositions, textured minimalism, and heritage themes.',
    fullDescription:
      'Created with archival pigments, gesso textures, and layered brushwork designed to bring warmth and quiet authority to any room.',
    benefits: [
      'Archival museum-quality materials',
      'Rich texture that responds to natural light',
      'Ready-to-hang or custom-framed presentation',
    ],
    customizationOptions: [
      'Single canvas, diptych, or triptych formats',
      'Vertical, horizontal, or square orientation',
      'Floating wood or minimalist shadow frames',
    ],
    image: {
      url: '/images/placeholders/painting-abstract.jpg',
      alt: 'Textured abstract canvas painting',
    },
    displayOrder: 3,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Custom Painting',
    slug: 'custom-painting',
    shortDescription:
      'Made-to-order paintings harmonized with your interior palette, room dimensions, and personal aesthetic.',
    fullDescription:
      'Ideal for interior designers, architects, and homeowners seeking an exact tonal and compositional fit without compromising artistic soul.',
    benefits: [
      'Palette matched to fabric, stone, and timber samples',
      'Progress previews before final varnishing',
      'Proportionally scaled to your wall',
    ],
    customizationOptions: [
      'Abstract, traditional Indian, or semi-figurative styles',
      'Custom impasto relief depth',
      'Oversized statement canvases',
    ],
    image: {
      url: '/images/placeholders/canvas-custom.jpg',
      alt: 'Custom diptych canvas painting in interior',
    },
    displayOrder: 4,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Interior Wall Painting',
    slug: 'interior-wall-painting',
    shortDescription:
      'Hand-painted artistic wall treatments and textured finishes that turn blank interior walls into quiet architectural statements.',
    fullDescription:
      'Executed directly on-site with breathable mineral tones and refined brushwork tailored to living rooms, bedrooms, and foyers.',
    benefits: [
      'Seamless edge-to-edge architectural integration',
      'Low-odor, durable interior finishes',
      'Custom lighting coordination',
    ],
    customizationOptions: [
      'Lime-wash textures, tonal gradients, or line art',
      'Accent walls or wrap-around room compositions',
      'Matte or subtle mineral sheen',
    ],
    image: {
      url: '/images/placeholders/mural-living.jpg',
      alt: 'Hand-painted interior wall art in living room',
    },
    displayOrder: 5,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Wall Murals',
    slug: 'wall-murals',
    shortDescription:
      'Expressive bespoke wall murals combining storytelling, botanicals, cultural heritage, or contemporary geometry at architectural scale.',
    fullDescription:
      'Each mural is composed around doorways, furniture, and natural light paths so the artwork feels born inside the space.',
    benefits: [
      'Transforms large or awkward walls into focal destinations',
      'Hand-painted uniqueness impossible with printed wallpaper',
      'Protective sealers for long-term maintenance',
    ],
    customizationOptions: [
      'Residential, boutique, café, or courtyard murals',
      'Monochrome, earthy, or rich heritage palettes',
      'Concept sketches prior to site execution',
    ],
    image: {
      url: '/images/placeholders/painting-traditional.jpg',
      alt: 'Heritage and botanical wall mural artistry',
    },
    displayOrder: 6,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Residential Wall Art',
    slug: 'residential-wall-art',
    shortDescription:
      'Thoughtfully crafted wall art, 3D reliefs, and custom paintings designed specifically for homes, villas, and apartments.',
    fullDescription:
      'Designed to bring calm, personality, and artisanal warmth to living rooms, master bedrooms, staircases, and dining areas.',
    benefits: [
      'Enhances residential warmth and visual harmony',
      'Clean, respectful on-site execution for occupied or new homes',
      'Tailored to family lifestyle and lighting',
    ],
    customizationOptions: [
      'Living room feature walls & double-height stairwells',
      'Serene bedroom headboards & meditation corners',
      '3D relief or painted surfaces',
    ],
    image: {
      url: '/images/placeholders/wall-after.jpg',
      alt: 'Residential living room 3D wall art transformation',
    },
    displayOrder: 7,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Commercial Wall Art',
    slug: 'commercial-wall-art',
    shortDescription:
      'High-impact murals, textured reliefs, and statement artworks for hotels, restaurants, cafes, offices, and galleries.',
    fullDescription:
      'Built to express brand atmosphere and leave a lasting impression on guests, diners, and clients.',
    benefits: [
      'Memorable visual identity for hospitality and workspaces',
      'Durable, wipeable commercial-grade sealants',
      'Scheduled execution aligned with project timelines',
    ],
    customizationOptions: [
      'Hotel lobbies, restaurant dining walls, & café facades',
      'Corporate boardrooms & reception zones',
      'Multi-wall thematic installations',
    ],
    image: {
      url: '/images/placeholders/mural-commercial.jpg',
      alt: 'Commercial hotel lobby 3D relief wall installation',
    },
    displayOrder: 8,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Decorative Art Installations',
    slug: 'decorative-art-installations',
    shortDescription:
      'Sculptural wall reliefs, niche installations, and mixed-media decorative works crafted for architectural niches and focal walls.',
    fullDescription:
      'Bridging sculpture and wall design to introduce dimensional shadow play and tactile richness into contemporary interiors.',
    benefits: [
      '3D depth that evolves with day and evening lighting',
      'Custom-fitted to niches, alcoves, and feature columns',
      'Unique blend of relief and sculptural elements',
    ],
    customizationOptions: [
      '3D carved plaster panels & metallic patina accents',
      'Multi-piece suspended or mounted compositions',
      'Architectural lighting guidance',
    ],
    image: {
      url: '/images/placeholders/hero-atelier.jpg',
      alt: 'Decorative sculptural and wall art installation',
    },
    displayOrder: 9,
    status: 'published',
    isPlaceholder: true,
  },
  {
    title: 'Customized Art Commissions',
    slug: 'customized-art-commissions',
    shortDescription:
      'End-to-end collaborative art commissions for architects, interior designers, collectors, and commercial developers.',
    fullDescription:
      'From single signature pieces to full-property art packages across paintings, sculptures, and wall murals, managed seamlessly from concept to installation.',
    benefits: [
      'Single creative partner across sculpture, canvas, and walls',
      'Clear milestone reviews from concept to delivery',
      'Custom quotations tailored to scope and materials',
    ],
    customizationOptions: [
      'Full residence or hospitality art curation',
      'Architectural blueprint & elevation review',
      'Delivery and installation coordination',
    ],
    image: {
      url: '/images/placeholders/artist-studio.jpg',
      alt: 'Artist studio consultation and custom art commission process',
    },
    displayOrder: 10,
    status: 'published',
    isPlaceholder: true,
  },
];

const PLACEHOLDER_TESTIMONIALS = [
  {
    quote:
      'Placeholder Testimonial — Replace with a verified reflection from an interior designer, architect, or homeowner once collected.',
    authorLabel: 'Interior Designer (Placeholder Entry)',
    projectContext: 'Residential Living Room Wall Relief',
    location: 'New Delhi',
    isPlaceholder: true,
    status: 'published',
  },
  {
    quote:
      'Placeholder Testimonial — Add genuine client feedback from a completed custom painting or hospitality mural commission via the Admin Dashboard.',
    authorLabel: 'Hospitality Partner (Placeholder Entry)',
    projectContext: 'Commercial Lobby Art Installation',
    location: 'Delhi NCR',
    isPlaceholder: true,
    status: 'published',
  },
  {
    quote:
      'Placeholder Testimonial — Reserved for a verified collector note on custom sculpture craftsmanship and studio collaboration.',
    authorLabel: 'Private Collector (Placeholder Entry)',
    projectContext: 'Custom Studio Sculpture',
    location: 'India',
    isPlaceholder: true,
    status: 'published',
  },
];

async function seed() {
  await connectDatabase();
  console.log('Connected to MongoDB for seeding...');

  const adminEmail = (
    process.env.ADMIN_EMAIL || 'admin@surajmanjhi.local'
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMeNow!123';
  const adminName = process.env.ADMIN_NAME || 'Suraj Manjhi';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await Admin.hashPassword(adminPassword);
    await Admin.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'admin',
    });
    console.log(`Created initial admin account: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  const existingSettings = await WebsiteSettings.findOne({ key: 'main' });
  if (!existingSettings) {
    await WebsiteSettings.create({
      key: 'main',
      artistName: 'Suraj Manjhi',
      tagline: 'Artist | Sculptor | Painter | Interior Wall Artist',
      location: 'Arjangarh, Delhi, India',
      heroTitle: 'Art That Gives Life to Spaces.',
      heroSubtitle: 'Sculpture, Painting & Interior Wall Art.',
      heroImage: {
        url: '/images/placeholders/hero-atelier.jpg',
        alt: 'Contemporary sculpture and textured canvas painting in sunlit atelier',
      },
      profileImage: {
        url: '/images/placeholders/artist-studio.jpg',
        alt: 'Artist working in sunlit studio on sculptural clay form',
      },
      shortIntro:
        'Working from Arjangarh in Delhi, Suraj Manjhi creates sculptures, original canvas paintings, and architectural wall art shaped to converse with light, material, and lived spaces.',
      aboutHeadline: 'Every Creation Begins With an Imagination.',
      biography:
        'Suraj Manjhi is a contemporary Indian artist based in Arjangarh, Delhi, working across sculpture, painting, and site-specific interior wall art. His practice bridges tactile sculptural form with expressive surface storytelling—crafting pieces that belong naturally to homes, hospitality spaces, and architectural interiors.\n\n[Editable Studio Placeholder: Add Suraj Manjhi’s personal background, formative milestones, and studio notes directly through the Admin Settings panel without touching code.]',
      artistStatement:
        'A room becomes memorable when its walls and corners hold human presence. Whether shaping raw clay and stone, layering mineral pigment onto canvas, or carving relief directly into an interior wall, my work seeks a quiet dialogue between imagination, material honesty, and the architecture that surrounds it.',
      artisticPhilosophy:
        'Every space carries its own rhythm of light, proportion, and stillness. Art should never feel pasted onto a room as an afterthought; it should awaken the atmosphere of the space and stay meaningful through decades of daily life.',
      creativeInspiration:
        'Natural earth textures, Indian architectural silhouettes, shifting daylight across stone and plaster, and the quiet poise of organic sculptural forms.',
      artisticApproach:
        'Each commission begins with listening—studying the room’s light, surfaces, and intent—before developing tactile sketches, material samples, and balanced compositions built entirely by hand.',
      materialsAndTechniques:
        'Hand-worked clay, sculptural plaster, carved stone, patinated bronze finishes, mineral and earth pigments, gold-leaf accents, raw linen canvas, and breathable lime-wash wall treatments.',
      creativeJourney:
        'Rooted in Arjangarh, Delhi, Suraj’s studio practice brings together three disciplines—sculpture, canvas painting, and interior murals—allowing collectors, architects, and interior designers to collaborate with one cohesive artistic voice.\n\n[Editable Studio Placeholder: Expand this section in Admin Settings with specific studio milestones as desired.]',
      contact: {
        email: process.env.DEFAULT_CONTACT_EMAIL || '',
        phone: '',
        whatsappNumber: process.env.DEFAULT_WHATSAPP_NUMBER || '',
        googleMapsUrl: '',
        studioAddressNote:
          'Arjangarh, New Delhi, India (Studio visits by prior appointment)',
      },
      socialLinks: {
        instagram: '',
        facebook: '',
        pinterest: '',
        youtube: '',
      },
      seo: {
        siteTitle:
          'Suraj Manjhi | Sculptor, Painter & Interior Wall Artist in Delhi',
        metaDescription:
          'Contemporary sculptures, custom canvas paintings, interior wall art, and bespoke murals by Suraj Manjhi in Arjangarh, Delhi, India.',
        ogImage: '/images/placeholders/hero-atelier.jpg',
      },
    });
    console.log('Seeded default WebsiteSettings.');
  }

  if ((await Artwork.countDocuments()) === 0) {
    await Artwork.insertMany(PLACEHOLDER_ARTWORKS);
    console.log(`Seeded ${PLACEHOLDER_ARTWORKS.length} placeholder artworks.`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(PLACEHOLDER_PROJECTS);
    console.log(`Seeded ${PLACEHOLDER_PROJECTS.length} placeholder projects.`);
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(PLACEHOLDER_SERVICES);
    console.log(`Seeded ${PLACEHOLDER_SERVICES.length} services.`);
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany(PLACEHOLDER_TESTIMONIALS);
    console.log(
      `Seeded ${PLACEHOLDER_TESTIMONIALS.length} placeholder testimonials.`
    );
  }

  console.log('Database seeding completed.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});

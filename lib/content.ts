/**
 * Page content. Every fact here comes from the company brief.
 * Do not add specifications, customers or figures that STN AUTO has not supplied.
 */

export const companyFacts = [
  { label: "Incorporated", value: "October 2021" },
  { label: "Certification", value: "ISO 9001:2015" },
  { label: "Expertise", value: "Warp knitted, weft knitted & pile fabrics" },
  { label: "Standards", value: "OEM standards: HMI & KMI" },
] as const;

/**
 * Customer logos supplied by STN AUTO, shown in their original colours.
 * `h` is the display height in px, tuned per mark so they read at equal optical weight.
 */
type CustomerLogo = { name: string; src: string; width: number; height: number; h: number };

const logo = {
  hyundai: { name: "Hyundai", src: "/images/customers/hyundai.png", width: 412, height: 240, h: 56 },
  kia: { name: "Kia", src: "/images/customers/kia.png", width: 504, height: 120, h: 30 },
  transys: { name: "Hyundai Transys", src: "/images/customers/hyundai-transys.png", width: 181, height: 41, h: 38 },
  kolon: { name: "Kolon", src: "/images/customers/kolon.png", width: 592, height: 106, h: 30 },
  yongsan: { name: "Yongsan", src: "/images/customers/yongsan.png", width: 450, height: 95, h: 36 },
  saddles: { name: "Saddles", src: "/images/customers/saddles.png", width: 148, height: 149, h: 84 },
  stl: { name: "STL", src: "/images/customers/stl.png", width: 572, height: 240, h: 40 },
} satisfies Record<string, CustomerLogo>;

/** Customer categories, each with the customers STN AUTO supplies in it. */
export const customerSegments: { title: string; detail: string; logos: CustomerLogo[] }[] = [
  { title: "OEMs", detail: "Original equipment manufacturers", logos: [logo.hyundai, logo.kia] },
  { title: "Tier 1", detail: "Tier 1 automotive suppliers", logos: [logo.transys] },
  { title: "Tier 2", detail: "Tier 2 automotive suppliers", logos: [logo.stl, logo.kolon, logo.yongsan, logo.saddles] },
];

export const products = [
  {
    index: "01",
    family: "Warp Knit Fabrics",
    variant: "4 Bar Structure",
    description:
      "Warp knitted automotive seat fabric built on a four-bar structure and manufactured to OEM standards.",
    image: "/images/product-warp-4bar.webp",
    alt: "Macro view of a warp knitted automotive fabric with a fine geometric pattern",
  },
  {
    index: "02",
    family: "Warp Knit Fabrics",
    variant: "3 Bar Structure",
    description:
      "Warp knitted automotive seat fabric built on a three-bar structure and manufactured to OEM standards.",
    image: "/images/product-warp-3bar.webp",
    alt: "Macro view of a uniform warp knitted automotive seat fabric",
  },
  {
    index: "03",
    family: "Warp Knit Scrim",
    variant: "Polywarp",
    description:
      "Warp knitted scrim in polywarp construction, produced for automotive seat material applications.",
    image: "/images/product-polywarp.webp",
    alt: "Backlit macro view of an open warp knit scrim",
  },
  {
    index: "04",
    family: "Weft Knit Scrim",
    variant: "Circular",
    description:
      "Circular weft knitted scrim, produced for automotive seat material applications.",
    image: "/images/product-circular.webp",
    alt: "Macro view of a circular weft knitted scrim fabric",
  },
] as const;

export const facilities = [
  {
    title: "Knitting Line",
    showCaption: false,
    // Top slot plays a muted background loop; `image` is its still (loading / reduced motion)
    image: "/video/infra-plant-poster.jpg",
    video: { webm: "/video/infra-plant-loop.webm", mp4: "/video/infra-plant-loop.mp4" },
    alt: "Knitting machine at the plant with white fabric running over the rollers",
    width: 1280,
    height: 720,
  },
  {
    title: "Knitting Machine",
    showCaption: false,
    image: "/images/infra-row2-left.webp",
    alt: "Knitting machine producing white fabric panels beneath large yarn beams",
    width: 2400,
    height: 1350,
  },
  {
    title: "Fabric Production",
    showCaption: false,
    image: "/images/infra-row2-right.webp",
    alt: "Long knitting machine producing beige seat fabric with a red edge line",
    width: 2400,
    height: 1800,
  },
] as const;

/**
 * Machinery groups. Each item is a machine (or capacity type) with an optional
 * process label and a short plain-language description of what it does.
 * Descriptions explain the process in general terms; no quantities or capacities.
 */
export type MachineItem = { name: string; process?: string; description: string };

export const machinery: {
  key: string;
  title: string;
  image: string;
  alt: string;
  items: MachineItem[];
}[] = [
  {
    key: "A",
    title: "Knitting",
    image: "/images/machine-knitting.webp",
    alt: "Industrial warp knitting machine with yarn beams",
    items: [
      {
        name: "Warp Knit Machine",
        description:
          "Forms fabric from parallel warp yarns looped lengthwise, producing stable, run-resistant knits. Used for automotive seat fabrics and warp knit scrims.",
      },
      {
        name: "Weft Knit Machine",
        description:
          "Builds fabric from yarn fed across the width in continuous loops, giving stretch and a soft drape. Used for circular weft knit scrims.",
      },
    ],
  },
  {
    key: "B",
    title: "Washing & Heat Setting",
    image: "/images/machine-stenter.webp",
    alt: "Stenter heat-setting machine in a textile finishing plant",
    items: [
      {
        name: "Stenter Machine",
        process: "Heat Set Dry",
        description:
          "Holds the fabric at a set width on pin chains while hot air dries and heat-sets it, fixing its dimensions for consistent, stable fabric.",
      },
      {
        name: "Continuous Bleaching Machine",
        process: "Washing",
        description:
          "Washes the fabric in a continuous run, removing oils and impurities so it is clean and ready for even dyeing and finishing.",
      },
    ],
  },
  {
    key: "C",
    title: "Dyeing – Long Jet",
    image: "/images/machine-dyeing.webp",
    alt: "Row of long jet textile dyeing machines",
    items: [
      {
        name: "Dyeing Capacity",
        description:
          "Long jet dyeing machines circulate fabric through the dye bath under controlled temperature and pressure, giving even, repeatable shades across production batches.",
      },
      {
        name: "Sampling Capacity",
        description:
          "Smaller sampling machines produce lab dips and trial lots, so colours can be developed and approved before bulk dyeing begins.",
      },
    ],
  },
  {
    key: "D",
    title: "Brushing & Raising",
    image: "/images/machine-brushing.webp",
    alt: "Raising machine rollers lifting the pile of a knitted fabric",
    items: [
      {
        name: "Brushing",
        description:
          "Passes the fabric over rotating bristle rollers to lift and align the surface fibres, creating a smooth, uniform and soft hand-feel.",
      },
      {
        name: "Raising",
        description:
          "Uses wire-covered rollers to draw fibres out of the knit and build a fine pile, adding softness, warmth and a velvety surface.",
      },
    ],
  },
];

export const storage = [
  {
    key: "A",
    title: "Yarn Storage",
    outsourced: true,
    figures: [{ value: "3,00,000", unit: "KG", label: "Capacity" }],
  },
  {
    key: "B",
    title: "Semi-Finished Goods (SFG) Storage",
    outsourced: true,
    figures: [
      { value: "1,000", unit: "Rolls", label: "Greige material storage" },
      { value: "2,00,000", unit: "Meters", label: "Storage capacity" },
    ],
  },
  {
    key: "C",
    title: "Finished Goods (FG) Storage",
    outsourced: false,
    figures: [
      {
        value: "756",
        unit: "Sq.mtr",
        label: "Ready for dispatch storage",
        note: "Space available for FG storage",
      },
    ],
  },
] as const;

export type EquipmentItem = {
  item: string;
  maker: string;
  range: string;
  qty: number;
  location: string;
};

/** Measuring and testing equipment, as listed by STN AUTO. */
export const equipment: { division: string; items: EquipmentItem[] }[] = [
  {
    division: "Measuring Equipment",
    items: [
      { item: "GSM Cutter", maker: "Prestige", range: "100 sq. cm", qty: 1, location: "Self" },
      { item: "Weighing Scale (Small)", maker: "Aptech", range: "0 ~ 300 g", qty: 1, location: "Self" },
      { item: "Weighing Scale (Large)", maker: "Bharat Scale", range: "0 ~ 150 kg", qty: 1, location: "Self" },
      { item: "Thickness Gauge", maker: "Peacock", range: "0.01 ~ 10 mm", qty: 2, location: "Self" },
      { item: "Lux Meter", maker: "HTC Instruments", range: "0 ~ 199,999 lux", qty: 1, location: "Self" },
      { item: "Measuring Tape", maker: "PMG Series", range: "0 ~ 5 m", qty: 4, location: "Self" },
    ],
  },
  {
    division: "Testing Equipment",
    items: [
      { item: "UTM", maker: "Universal", range: "5 ~ 50 kN", qty: 1, location: "Process Unit" },
      { item: "Color Cabinet", maker: "Paramount", range: "—", qty: 2, location: "Process Unit" },
      { item: "Color Spectrometer", maker: "Premier", range: "360 ~ 700 nm", qty: 1, location: "Process Unit" },
    ],
  },
];

/**
 * Manufacturing process, in production order, as listed by STN AUTO.
 * `phase` groups the steps into standard textile stages; images are illustrative.
 */
export const processSteps = [
  { name: "Master Chip Development", phase: "Development", image: "/images/process-01-master-chip.webp", alt: "Knitted fabric swatches and colour chips laid out on a design desk" },
  { name: "Yarn Preparation", phase: "Preparation", image: "/images/process-02-yarn-v2.webp", alt: "Yarn cones prepared on a creel" },
  { name: "Warping Process", phase: "Preparation", image: "/images/process-03-warping.webp", alt: "Warping machine winding parallel yarns onto a warp beam" },
  { name: "Knitting Process", phase: "Fabric formation", image: "/images/process-04-knitting.webp", alt: "Warp knitting machine producing dark seat fabric" },
  { name: "Dyeing Process", phase: "Wet processing", image: "/images/process-05-dyeing.webp", alt: "Jet dyeing machine in a dye house" },
  { name: "Washing Process", phase: "Wet processing", image: "/images/process-06-washing.webp", alt: "Fabric running through a continuous washing range" },
  { name: "Stenter Process / Drying Process", phase: "Finishing", image: "/images/process-07-stenter.webp", alt: "Fabric entering a stenter drying machine" },
  { name: "Raising Process", phase: "Finishing", image: "/images/process-08-raising.webp", alt: "Raising rollers lifting the pile of knitted fabric" },
  { name: "Inspection", phase: "Quality & dispatch", image: "/images/process-09-inspection.webp", alt: "Fabric being inspected on an illuminated inspection machine" },
  { name: "Packaging", phase: "Quality & dispatch", image: "/images/process-10-packaging.webp", alt: "Wrapped fabric rolls stacked for dispatch" },
] as const;

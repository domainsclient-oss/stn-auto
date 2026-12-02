/**
 * Site-wide configuration.
 *
 * Fields marked TODO are deliberately left empty: fill them with STN AUTO's
 * real details. Empty values render as "To be updated" on the page and are
 * omitted from structured data, so nothing invented is ever published.
 */
export const site = {
  name: "STN AUTO PRIVATE LIMITED",
  shortName: "STN AUTO",
  tagline: "Automotive Seat Material Manufacturer",
  description:
    "STN AUTO PRIVATE LIMITED is an ISO 9001:2015 certified manufacturer of automotive seat fabrics in Surat, Gujarat, India: warp knitted, weft knitted and pile fabrics made to OEM standards.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  city: "Surat",
  region: "Gujarat",
  country: "India",
  incorporated: "October 2021",
  contact: {
    /** Contact section address, one line per entry (four lines). */
    addressLines: [
      "Plot No.D-26/3, Road No.15,",
      "Hojiwala, Industrial Estate,",
      "Sachinpalsana Highway, Surat,",
      // Non-breaking spaces + a word joiner after the dash keep "India – 394230" together
      "Gujarat, India –⁠ 394230",
    ] as string[],
    /** Footer address: the original two-line format (the Contact section uses `addressLines`). */
    footerAddressLines: [
      "Plot No.D-26/3, Road No.15, Hojiwala, Industrial Estate,",
      // Non-breaking spaces + a word joiner after the dash keep "India – 394230" together
      "Sachinpalsana Highway, Surat, Gujarat, India –⁠ 394230",
    ] as string[],
    /** Street part and PIN code, used for search-engine structured data. */
    streetAddress:
      "Plot No.D-26/3, Road No.15, Hojiwala, Industrial Estate, Sachinpalsana Highway",
    postalCode: "394230",
    /** Enquiry inbox; the enquiry form opens the visitor's email app addressed here. */
    email: "info@stnauto.in" as string,
  },
  /**
   * TODO: replace this SAMPLE with the real ISO 9001:2015 certificate scan.
   * Put the file in /public/images, update src/width/height, and change alt to
   * describe the official certificate.
   */
  certificateImage: {
    src: "/images/iso-certificate-sample-v2.webp",
    width: 1240,
    height: 1754,
    alt: "Sample ISO 9001:2015 certificate layout for STN AUTO PRIVATE LIMITED",
  } as null | { src: string; width: number; height: number; alt: string },
} as const;

export const navItems = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#about", id: "about", label: "About" },
  { href: "#vision", id: "vision", label: "Vision & Mission" },
  { href: "#products", id: "products", label: "Products" },
  { href: "#infrastructure", id: "infrastructure", label: "Infrastructure" },
  { href: "#quality", id: "quality", label: "Quality" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

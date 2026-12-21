/**
 * @typedef {Object} Industry
 * @property {string} slug
 * @property {string} name
 * @property {string} icon     lucide icon key used by IndustryIcon
 * @property {string} image    background photo, /public/images/industries/<slug>.webp
 * @property {string} text     what we supply to this industry
 * @property {string[]} products  typical products
 */

/** @type {Industry[]} */
export const industries = [
  {
    slug: 'oil-and-gas',
    image: '/images/industries/oil-and-gas.webp',
    name: 'Oil and Gas',
    icon: 'flame',
    text: 'Pipes, flanges and fittings for upstream, midstream and downstream lines, including sour service and low-temperature grades.',
    products: ['API 5L line pipe', 'Weld neck flanges', 'Induction bends', 'RTJ gaskets'],
  },
  {
    slug: 'petrochemical',
    image: '/images/industries/petrochemical.webp',
    name: 'Petrochemical',
    icon: 'flask',
    text: 'Alloy and stainless piping for crackers, reformers and polymer plants, supplied with full material traceability.',
    products: ['Alloy steel pipes', 'Butt weld fittings', 'Spiral wound gaskets'],
  },
  {
    slug: 'power',
    image: '/images/industries/power.webp',
    name: 'Power',
    icon: 'zap',
    text: 'High-temperature chrome-moly and P91 piping for thermal and combined-cycle plants.',
    products: ['P11 / P22 / P91 pipes', 'Forged fittings', 'Boiler tubes'],
  },
  {
    slug: 'boilers-ibr',
    image: '/images/industries/boilers-ibr.webp',
    name: 'Boilers and IBR',
    icon: 'gauge',
    text: 'Boiler tubes, headers and fittings with IBR documentation arranged on request.',
    products: ['Boiler tubes', 'Seamless pipes', 'Flanges'],
  },
  {
    slug: 'construction',
    image: '/images/industries/construction.webp',
    name: 'Construction',
    icon: 'building',
    text: 'Structural hollow sections, plates, angles and channels for buildings and infrastructure.',
    products: ['SHS and RHS', 'Plates', 'Angles and channels'],
  },
  {
    slug: 'water',
    image: '/images/industries/water.webp',
    name: 'Water and Wastewater',
    icon: 'droplets',
    text: 'ERW and stainless pipes and fittings for water supply, treatment and desalination.',
    products: ['ERW pipes', 'Duplex pipes', 'Stainless fittings'],
  },
  {
    slug: 'chemical',
    image: '/images/industries/chemical.webp',
    name: 'Chemical',
    icon: 'beaker',
    text: 'Corrosion-resistant stainless, duplex and nickel alloy piping for acids and solvents.',
    products: ['SS 316L pipes', 'Nickel alloy pipes', 'PTFE-coated bolting'],
  },
  {
    slug: 'shipbuilding',
    image: '/images/industries/shipbuilding.webp',
    name: 'Shipbuilding',
    icon: 'ship',
    text: 'Seawater-resistant pipes, flanges and plates for marine and offshore builds.',
    products: ['Duplex pipes', 'Marine plates', 'Flanges'],
  },
  {
    slug: 'fertilizer',
    image: '/images/industries/fertilizer.webp',
    name: 'Fertilizer',
    icon: 'sprout',
    text: 'Stainless and alloy piping for ammonia, urea and acid service.',
    products: ['SS 304L / 316L pipes', 'Fittings', 'Flanges'],
  },
  {
    slug: 'food-and-pharma',
    image: '/images/industries/food-and-pharma.webp',
    name: 'Food and Pharma',
    icon: 'pill',
    text: 'Hygienic stainless pipes, fittings and sheets with pickled or polished finishes.',
    products: ['SS 316L tubes', 'Polished sheets', 'Fittings'],
  },
]


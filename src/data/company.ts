export const company = {
  name: 'Metrulon Steel and Engineering Private Limited',
  shortName: 'Metrulon Steel',
  contactPerson: 'Mukesh Prajapati',
  phone: '+917877399226',
  phoneDisplay: '+91 78773 99226',
  alternatePhones: ['+917021187849', '+918369684934'],
  whatsappNumber: '917877399226', // digits only, for wa.me
  email: 'sales@metrulonengineering.com', // the only email on the site
  officeAddress: [
    'Ground Floor, Shop No. 105, 103/105 Jamandas Prabhudas Building,',
    'Dr. Mitrasen Mahimtura Marg, Durgadevi Udyan, 3rd Kumbharwada,',
    'Girgaon, Mumbai, Maharashtra 400004',
  ],
  plants: [
    {
      name: 'Manufacturing Plant 1',
      address:
        'Ground Floor, Gala No. A/17, Survey No. 46, Sagar Industrial Estate No. 06, Dhumal Nagar, Waliv, Vasai East, Palghar, Maharashtra 401208',
    },
    {
      name: 'Manufacturing Plant 2',
      address:
        'Shop No. 15, Sukhlal Compound, Waliv Road, Khairpada, Bilalapada, Vasai East, Vasai Virar, Palghar, Maharashtra 401208',
    },
  ],
  whatsappMessage:
    "Hello, I came across Metrulon Steel and Engineering Pvt. Ltd. and I'm interested in your products, pricing and availability. Please share the product catalog or connect me with your sales team.",
  // TODO: confirm social profile URLs with client; empty strings are hidden in the footer.
  social: { linkedin: '', facebook: '', instagram: '', youtube: '' },
}

export const waLink = (text: string = company.whatsappMessage) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`

// TODO: confirm final domain with client; set VITE_SITE_URL in .env
export const siteUrl = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

export const mapEmbedUrl =
  'https://www.google.com/maps?q=' +
  encodeURIComponent('Jamandas Prabhudas Building, Dr. Mitrasen Mahimtura Marg, Girgaon, Mumbai 400004') +
  '&output=embed'

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  venture: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ravi Teja K.',
    role: 'Software Engineer, TCS Adibatla',
    quote:
      'I wanted a plot within 15 minutes of my office. They showed me four verified ventures in one Saturday morning and shared the LP numbers before I even asked. Registered in Kongara Kalan within three weeks.',
    venture: 'ORR County, Kongara Kalan',
  },
  {
    name: 'Sandhya & Praveen M.',
    role: 'NRI buyers, Dallas, USA',
    quote:
      'Buying land from abroad felt risky until they video-called us from the site, couriered the document set for our lawyer, and handled registration through GPA. Completely transparent throughout.',
    venture: 'Future City Enclave, Kandukur',
  },
  {
    name: 'Mohammed Irfan',
    role: 'First-time buyer',
    quote:
      'As a first-time buyer I had a hundred questions. No pressure, no fake urgency — they explained HMDA vs DTCP, helped with my bank loan, and I now own a 167 sq yd plot in a gated venture.',
    venture: 'Green Meadows, Raviryal',
  },
  {
    name: 'Lakshmi Narayana G.',
    role: 'Retired bank manager',
    quote:
      'I have seen too many land disputes in my career. Their document verification matched the standard of a bank legal team. I bought in Mucherla for my grandchildren.',
    venture: 'Pharma View, Mucherla',
  },
];

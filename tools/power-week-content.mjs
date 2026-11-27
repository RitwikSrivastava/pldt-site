const component = (type, properties = {}) => ({
  'jcr:primaryType': 'nt:unstructured',
  'sling:resourceType': `core/franklin/components/${type}/v1/${type}`,
  ...properties,
});
const text = (value) => component('text', { text: value });
const title = (value) => component('title', { title: value, titleType: 'h2' });
const block = (name, properties) => component('block', { name, ...properties });
const item = (name, model, properties) => ({
  'jcr:primaryType': 'nt:unstructured',
  'sling:resourceType': 'core/franklin/components/block/v1/block/item',
  name,
  model,
  ...properties,
});
const section = (name, style, children) => component('section', { name, style, ...children });
const asset = (name) => `/content/dam/pldt-site/power-week-${name}`;
const apply = 'https://pldthome.com/fiberprepaid#apply';
const load = 'https://pldthome.info/prepaidload';
const cta = (href, label) => `<p><strong><a href="${href}">${label}</a></strong></p>`;
const page = (name, children, properties = {}) => ({
  'jcr:primaryType': 'cq:Page',
  'jcr:content': {
    'jcr:primaryType': 'cq:PageContent',
    'sling:resourceType': 'core/franklin/components/page/v1/page',
    'cq:template': '/libs/core/franklin/templates/page',
    'jcr:title': name,
    ...properties,
    root: component('root', children),
  },
});
const cards = (entries) => block('Campaign Cards', {
  filter: 'campaign-cards',
  ...Object.fromEntries(entries.map(([content, image], index) => [
    `card_${index + 1}`,
    item('Campaign Card', 'campaign-card', {
      modelFields: ['image@reference', 'imageAlt@text', 'text@richtext'],
      image: image ? asset(image) : '',
      imageAlt: '',
      text: content,
    }),
  ])),
});
const offers = [[100, [399, 79, 1299]], [50, [299, 59, 999]], [300, [599, 119, 1899]]];
const faq = [
  ['What is Fiber Prepaid Power Week?', 'A demo reloadable prepaid fiber offer with unlimited internet for 7 days, at speeds of up to 300 Mbps. The offers on this page are illustrative, not an actual PLDT promotion.'],
  ['Is there a lock-in period?', 'Fiber Prepaid has no contract and no lock-in. Load only when you need it. Refer to the official PLDT website for current product terms.'],
  ['Can I change my speed?', 'The demo lets you explore different speeds and validity periods. Check the official PLDT load portal for available offers.'],
  ['Is the speed guaranteed?', 'Speeds are up to the stated Mbps and may vary depending on network conditions and devices.'],
];

export default {
  'fiber-prepaid-power-week': page('Fiber Prepaid Power Week', {
    notice: section('Demo notice', 'campaign-notice', {
      text: text('<p><strong>DEMO CAMPAIGN.</strong> Sample prices, dates and terms. Not an actual PLDT offer.</p>'),
    }),
    hero: section('Campaign hero', 'campaign', {
      hero: block('Campaign Hero', {
        model: 'campaign-hero',
        modelFields: ['logo@reference', 'logoAlt@text', 'copy_headline@richtext', 'copy_tagline@richtext', 'copy_action@richtext', 'image@reference', 'imageAlt@text', 'badges_speed@text', 'badges_validity@text'],
        logo: asset('prepaid-logo.png'),
        logoAlt: 'PLDT Home Fiber Prepaid',
        copy_headline: '<h1>Go full speed this week!</h1>',
        copy_tagline: '<p>Power up your week!</p>',
        copy_action: cta(apply, 'Apply now'),
        image: asset('hero.png'),
        imageAlt: 'A family enjoying connected devices at home',
        badges_speed: 'Up to 300 Mbps',
        badges_validity: '7 days unlimited',
      }),
    }),
    subscriber: section('Subscriber quick links', 'subscriber', {
      text: text(`<p>Already a Fiber Prepaid subscriber? <a href="${load}">Load here!</a> &nbsp; | &nbsp; <a href="#how">How to load</a></p>`),
    }),
    benefits: section('Benefits', 'benefits', {
      title: title('Stay connected with Fiber Prepaid Power Week'),
      cards: cards([
        ['<p>Affordable</p>', 'affordable.svg'],
        ['<p>Load only what you need</p>', 'flexible-load.svg'],
        ['<p>No monthly bill</p>', 'no-bill.svg'],
        ['<p>No contract</p>', 'no-contract.svg'],
        ['<p>Unlimited Fiber</p>', 'unlimited.svg'],
      ]),
    }),
    plans: section('Load options', 'plans', {
      title: title('Great value. Full speed. Unlimited Fiber.'),
      text: text('<p>Explore speeds of up to 300 Mbps, made for a week of streaming and gaming.</p>'),
      offers: block('Plan Options', {
        filter: 'plan-options',
        ...Object.fromEntries(offers.flatMap(([speed, prices]) => [7, 1, 30].map((days, index) => [
          `offer_${speed}_${days}`,
          item('Load Offer', 'load-offer', {
            modelFields: ['speed@number', 'days@number', 'price@number', 'badge@text'],
            speed,
            days,
            price: prices[index],
            badge: index === 0 ? 'Power Week pick' : '',
          }),
        ]))),
      }),
      after: text(`<p>Log in to PLDT Home to view currently available load options.</p>${cta(load, 'Load here')}`),
    }),
    how: section('How to avail', 'steps', {
      title: title('How to avail Fiber Prepaid Power Week'),
      cards: cards([
        ['<h3>Pick your speed</h3><p>Explore 50, 100 or 300 Mbps and the validity that fits you.</p>'],
        ['<h3>Apply online</h3><p>Visit PLDT Home to check serviceability, enter your details and arrange installation.</p>'],
        ['<h3>Load and enjoy</h3><p>Once installed, load through the official PLDT Home channels and start streaming.</p>'],
      ]),
    }),
    faqs: section('Frequently asked questions', 'faqs', {
      title: title('Frequently Asked Questions'),
      accordion: block('Accordion', {
        filter: 'accordion',
        ...Object.fromEntries(faq.map(([question, answer], index) => [
          `faq_${index + 1}`,
          item('FAQ', 'accordion-item', {
            modelFields: ['question@text', 'answer@richtext'],
            question,
            answer: `<p>${answer}</p>`,
          }),
        ])),
      }),
    }),
    mechanics: section('Promo mechanics', 'mechanics', {
      title: title('Promo mechanics'),
      cards: cards([
        ['<h3>Promo period</h3><p>15 December 2026 to 31 January 2027 (demo dates)</p>'],
        ['<h3>Who can avail</h3><p>New and existing Fiber Prepaid subscribers in serviceable areas</p>'],
        ['<h3>What you get</h3><p>Unlimited fiber up to your selected speed for the validity you load</p>'],
      ]),
      terms: text('<p>Speeds are up to the stated Mbps and may vary. One-time installation fee applies. Prices shown are sample VAT-inclusive amounts. DEMO PLACEHOLDER TERMS. Not an actual PLDT offer. Refer to PLDT Home for current offers and terms.</p>'),
    }),
    closing: section('Closing call to action', 'closing', {
      title: title('Ready for Power Week?'),
      text: text(`<p>Explore Fiber Prepaid and get connected.</p>${cta(apply, 'Apply now')}`),
    }),
  }, {
    'jcr:description': 'Explore the Fiber Prepaid Power Week demo: unlimited fiber, flexible speeds and reloadable offers. Sample campaign, not an actual PLDT promotion.',
    'cq:robotsTags': ['noindex', 'nofollow'],
  }),
  'power-week-nav': page('Power Week Navigation', {
    brand: section('Brand', '', {
      text: text(`<p><a href="/fiber-prepaid-power-week"><img src="${asset('home-logo.png')}" alt="PLDT Home"></a></p>`),
    }),
    links: section('Navigation', '', {
      text: text('<ul><li><a href="https://pldthome.com/fiber">Internet</a></li><li><a href="https://pldthome.com/fiberprepaid">Fiber Prepaid</a></li><li><a href="/fiber-prepaid-power-week#plans">Load offers</a></li><li><a href="https://pldthome.com/support-fiber-prepaid">Support</a></li></ul>'),
    }),
    tools: section('Account', '', {
      text: text(`<p><a href="${load}">Account login</a></p>`),
    }),
  }),
  'power-week-footer': page('Power Week Footer', {
    footer: section('Footer', '', {
      text: text('<p>PLDT Home &mdash; Fiber Prepaid Power Week demo</p><ul><li><a href="https://pldthome.com/tnc/fiberprepaid">Terms and conditions</a></li><li><a href="https://pldthome.com/privacy-policy">Privacy policy</a></li><li><a href="https://pldthome.com/support-fiber-prepaid">Help and support</a></li></ul><p>Illustrative campaign only. Please visit PLDT Home for current offers.</p>'),
    }),
  }),
};

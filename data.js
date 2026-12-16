// ============================================================
// RICHCLAN MALL: settings and products
// Edit this file, push to GitHub, and Cloudflare Pages updates the site.
// ============================================================

window.SETTINGS = {
  shopName: "RichClan Mall",
  // Cedis for 1 yuan. Edwin's rate is 0.4 yuan for 1 cedi (Dec 2026), and 1 / 0.4 = 2.5.
  rate: 2.5,
  // Markup added on top of the converted price. PLACEHOLDER: replace with the real percentage.
  markupPercent: 20,
  // WhatsApp number in international format, digits only. MoMo number as customers will type it.
  whatsappNumber: "233242530522",
  momoNumber: "0242530522",
  momoName: "Edwin Acquah",
  hours: "Monday to Sunday, 10am to 6pm",
  locations: [
    { name: "Kaneshie, Accra", detail: "" },
    { name: "Fijai, Takoradi", detail: "Fijai Hills, close to Archbishop Porter Girls SHS" }
  ],
  // Which department each product group (cat) belongs to. Only departments with items are shown.
  departments: {
    "Hair & Braids": "Beauty, Hair & Personal Care",
    "Wigs": "Beauty, Hair & Personal Care",
    "Women's Bags": "Fashion, Apparel & Footwear",
    "Phone Accessories": "Consumer Electronics & Gadgets",
    "Car Accessories": "Automotive Parts & Accessories",
    "Guitar & Microphone": "Musical Instruments & Audio",
    "Clothing & Footwear": "Fashion, Apparel & Footwear",
    "Kitchen": "Home, Kitchen & Living",
    "Baby & Toys": "Mother, Baby & Toys",
    "Fitness": "Sports & Outdoors Accessories"
  }
};

// cny = 1688 price in yuan (lowest listed price). img = 1688 photo file name (optional).
// Photos load from 1688 for now; the site shows a placeholder if a photo fails.
window.PRODUCTS = [
  { id: 773683197767, cat: "Hair & Braids", name: "Jumbo braiding hair, solid colours", cny: 2.5, sold: "97,000+", img: "O1CN01ww5QZW1YC8058L6vX_!!3173403022-0-cib.jpg" },
  { id: 990861454217, cat: "Hair & Braids", name: "Pre-stretched braiding hair", cny: 5.5, sold: "10,000+", img: "O1CN010XtbU129zigCxRvZW_!!2208892928139-0-cib.jpg" },
  { id: 975873111126, cat: "Hair & Braids", name: "Jumbo twist braid hair", cny: 7, sold: "9,300+", img: "O1CN01VH6Uf41LYwjERQNXG_!!3395301312-0-cib.jpg" },
  { id: 760636837639, cat: "Hair & Braids", name: "Italy curly crochet braids, 12 in", cny: 6.75, sold: "23,000+", img: "O1CN01GaG43cWlKaB1chua_!!2212908663303-0-cib.jpg" },
  { id: 730570622977, cat: "Hair & Braids", name: "Italian curls crochet hair, 8 to 10 in", cny: 5.4, sold: "17,000+", img: "O1CN01MsQLeWsRH9J1chua_!!2212908663303-0-cib.jpg" },
  { id: 1009817554344, cat: "Hair & Braids", name: "EZ pre-stretched braid, 26 in, ombre colours", cny: 3.4, sold: "3,300+", img: "O1CN01wxLjWi1tVv4ZpaESl_!!2215595135908-0-cib.jpg" },
  { id: 1029537896171, cat: "Hair & Braids", name: "French curl loose-wave braiding hair, 24 in", cny: 4.45, sold: "5,100+", img: "O1CN01GwXYtT1vKaVzUHNaI_!!2215600706154-0-cib.jpg" },
  { id: 878645852104, cat: "Wigs", name: "Body-wave lace front wig, synthetic", cny: 22, sold: "1,100+", img: "O1CN01D5OwbB2NMhUIOLHxT_!!2217489979949-0-cib.jpg" },
  { id: 1081556367909, cat: "Wigs", name: "Afro curly human-hair lace wig", cny: 95, sold: "100+", img: "O1CN01MldniWMbbUD1IZ84_!!2222812494442-0-cib.jpg" },
  { id: 895083900190, cat: "Women's Bags", name: "Vintage print handbag", cny: 11.5, sold: "10,000+", img: "O1CN01MUx6Oo1ailVdY1N0z_!!2219385143364-0-cib.jpg" },
  { id: 988392377414, cat: "Women's Bags", name: "Commuter tote bag", cny: 13.2, sold: "3,900+", img: "O1CN01It8Hxp1rLj0Z59Beb_!!2214664545615-0-cib.jpg" },
  { id: 921318423046, cat: "Women's Bags", name: "Large casual tote", cny: 12.4, sold: "", img: "O1CN01GDevgZ1j0dnuG0Xt6_!!2218796004486-0-cib.jpg" },
  { id: 1038267730534, cat: "Women's Bags", name: "Lightweight handbag", cny: 15, sold: "", img: "O1CN010WXcTf1X6LQNygWru_!!2209708732874-0-cib.jpg" },
  { id: 1006814314650, cat: "Women's Bags", name: "Small crossbody shoulder bag", cny: 7, sold: "", img: "O1CN01GDn9ZqM8RCI3thOC_!!2208684391692-0-cib.jpg" },
  { id: 861049482210, cat: "Women's Bags", name: "Small satchel bag", cny: 7.25, sold: "", img: "O1CN01gkCrRR1HjF68H2oJq_!!2047230793-0-cib.jpg" },
  { id: 735353578254, cat: "Phone Accessories", name: "Magnetic frosted iPhone case", cny: 9, sold: "18,000+", img: "O1CN01lAdPke1OFCTM0qUJK_!!3872131675-0-cib.jpg" },
  { id: 1069989295758, cat: "Phone Accessories", name: "Glitter iPhone case with metal lens stand", cny: 11.5, sold: "3,000+", img: "O1CN01k3sMDzuxgqE2vH2e_!!3872131675-0-cib.jpg" },
  { id: 768952156088, cat: "Phone Accessories", name: "Shockproof glitter iPhone case with stand", cny: 8.5, sold: "7,300+", img: "O1CN01LTvPYZ1OFCVPUGDru_!!3872131675-0-cib.jpg" },
  // From Alibaba.com (16 Dec 2026), priced in yuan. photo = full link. min = supplier minimum order.
  { id: 1601152902455, cat: "Car Accessories", name: "Magnetic air vent phone holder, rotating", cny: 10.02, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H188d10ae7a974b97b0559a1ae46d3721s.jpg_460x460.jpg" },
  { id: 1601883097671, cat: "Car Accessories", name: "Adjustable magnetic car phone holder, zinc alloy", cny: 24.04, sold: "", min: 5, photo: "https://s.alicdn.com/@sc04/kf/H371af028363c455a9b84e1f43f9ff77cs.jpg_460x460.jpg" },
  { id: 1600795093668, cat: "Car Accessories", name: "Leather-look steering wheel cover", cny: 20.03, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H4776d28067ce458b9980d9687e6063fcV.jpg_460x460.jpg" },
  { id: 62046993696, cat: "Guitar & Microphone", name: "Aluminium guitar capo", cny: 3.54, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H21a7035715084d0589173450f8b96e3bn.jpg_460x460.jpg" },
  { id: 1600527680817, cat: "Guitar & Microphone", name: "Adjustable microphone floor stand, round base", cny: 62.09, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hc4546852104b4b34bd45e08817ac11b0X.jpg_460x460.jpg" },
  { id: 1601699772350, cat: "Guitar & Microphone", name: "Desktop microphone stand", cny: 28.44, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H60fae6a84eb44528896f129545cc3affu.jpg_460x460.jpg" },
  { id: 1601674691585, cat: "Kitchen", name: "Silicone kitchen utensil set, 19 pieces", cny: 46.07, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H7b7a08b20d634c8f8e9dba0e3bba0b81J.jpg_460x460.jpg" },
  { id: 1602020606822, cat: "Kitchen", name: "Silicone baking spatulas, set of 2", cny: 2.41, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H1bbe4f87ce7b44cdaae8b5195bdc6389v.png_460x460.jpg" },
  { id: 1601249470398, cat: "Kitchen", name: "Glass storage jar with bamboo lid (one jar)", cny: 10.02, sold: "", min: 2, photo: "https://s.alicdn.com/@sc04/kf/Hcb833fcaf1be414896ad487494ed74e2g.jpg_460x460.jpg" },
  { id: 1602031577863, cat: "Kitchen", name: "Fridge storage container with lid (one box)", cny: 10.62, sold: "", min: 3, photo: "https://s.alicdn.com/@sc04/kf/Hdf1369437a904960ae11d501aff3dd3fD.jpg_460x460.jpg" },
  { id: 1601105144844, cat: "Baby & Toys", name: "Waterproof silicone baby bib (one bib)", cny: 6.01, sold: "", min: 2, photo: "https://s.alicdn.com/@sc04/kf/H19f2529e59104f34af92938e1977901fW.jpg_460x460.jpg" },
  { id: 1601651716921, cat: "Baby & Toys", name: "Wooden shape and colour sorting toy, 4 in 1", cny: 40.06, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hbda74568d0eb47f981a409abed24ce09M.jpg_460x460.jpg" },
  { id: 1601961659008, cat: "Fitness", name: "Resistance loop bands, set of 5", cny: 4.54, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hd068167e40ed405aa9a0955be86d33a2c.png_460x460.jpg" },
  { id: 1602024959996, cat: "Fitness", name: "Resistance tube set, 11 pieces", cny: 35.05, sold: "", min: 2, photo: "https://s.alicdn.com/@sc04/kf/H8f8d93bbfe4b4e6098ec1d24f975597cx.jpg_460x460.jpg" },
  { id: 1601866556021, cat: "Fitness", name: "Adjustable skipping rope", cny: 2.68, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H42a65823616c440f9889ae9ac15f5621H.jpg_460x460.jpg" },
  { id: 1601438340029, cat: "Fitness", name: "Speed rope with aluminium handles", cny: 10.69, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H8d2d26bd5660420eaff5283a6a3393c2J.jpg_460x460.jpg" },
  { id: 1601935352580, cat: "Clothing & Footwear", name: "Plain oversized cotton T-shirt", cny: 25.37, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hfd41bf2dc24b48358c144a4727bb24a6T.png_460x460.jpg" },
  { id: 1601946091222, cat: "Clothing & Footwear", name: "Non-slip house slides", cny: 6.61, sold: "", min: 2, photo: "https://s.alicdn.com/@sc04/kf/Hc1ed58c281dc4631a28de1fc983e945cD.png_460x460.jpg" },
  { id: 1601445201689, cat: "Phone Accessories", name: "Fast-charging USB-C cable with rotating plug, 1 m", cny: 9.35, sold: "", min: 2, photo: "https://s.alicdn.com/@sc04/kf/Hf82c9f9af25248259816fa0360e2a32fL.jpg_460x460.jpg" },
  { id: 1602044021464, cat: "Phone Accessories", name: "Selfie stick with tripod stand", cny: 23.97, sold: "", min: 2, photo: "https://s.alicdn.com/@sc04/kf/H806db1c367ad47e89692718abcb3802eX.png_460x460.jpg" },
  { id: 1601982009226, cat: "Phone Accessories", name: "Mini tripod", cny: 12.69, sold: "", min: 1, photo: "https://s.alicdn.com/@sc04/kf/H5760fcc3869b4631ae5b1a8cab87b1bdB.jpg_460x460.jpg" }
];

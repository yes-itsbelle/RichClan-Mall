// ============================================================
// RICHCLAN MALL: settings and products
// Edit this file, push to GitHub, and Cloudflare Pages updates the site.
// ============================================================

window.SETTINGS = {
  shopName: "RichClan Mall",
  // Cedis for 1 yuan. Edwin's rate is 0.4 yuan for 1 cedi (Dec 2026), and 1 / 0.4 = 2.5.
  rate: 2.5,
  // Extra markup on top of the converted price. The price is yuan / 0.4, so none.
  markupPercent: 0,
  // WhatsApp number in international format, digits only. MoMo number as customers will type it.
  whatsappNumber: "233242530522",
  momoNumber: "0242530522",
  momoName: "Edwin Acquah",
  hours: "Monday to Sunday, 10am to 6pm",
  locations: [
    { name: "Kaneshie, Accra", detail: "" },
    { name: "Fijai, Takoradi", detail: "Fijai Hills, close to Archbishop Porter Girls SHS" }
  ],
  // Departments in the order shown. All are listed, even with no items yet.
  departmentOrder: [
    "Automotive Parts & Accessories",
    "Home, Kitchen & Living",
    "Musical Instruments & Audio",
    "Consumer Electronics & Gadgets",
    "Fashion, Apparel & Footwear",
    "Mother, Baby & Toys",
    "Sports & Outdoors Accessories",
    "Beauty, Hair & Personal Care"
  ],
  // Which department each product group (cat) belongs to.
  departments: {
    "Tools": "Automotive Parts & Accessories",
    "Musical Instruments": "Musical Instruments & Audio",
    "Speakers & Audio": "Musical Instruments & Audio",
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

// cny = supplier price in yuan (lowest listed price). img = photo file name (optional).
// from = price depends on the version, confirmed on WhatsApp. min / unit = supplier minimum order.
// Photos load from 1688 for now; the site shows a placeholder if a photo fails.
window.PRODUCTS = [
  { id: 101, cat: "Tools", name: "499-piece tool set in a trolley case", cny: 280, min: 1, img: "O1CN01ClP7gN1S29ielf8AE_!!2212894292188-0-cib.jpg" },
  { id: 102, cat: "Kitchen", name: "Stainless steel cookware set, 3 pots with lids", cny: 116, from: true, min: 4, unit: "sets", img: "O1CN011H4KVR1ONRY34PR2r_!!2211637681693-0-cib.jpg" },
  { id: 103, cat: "Kitchen", name: "Bread box and canister set, 4 pieces", cny: 98, min: 4, unit: "sets", img: "O1CN01Ouj0Eo1ONRY0yFGJY_!!2211637681693-0-cib.jpg" },
  { id: 104, cat: "Musical Instruments", name: "Alto saxophone, black and gold", cny: 950, min: 1, img: "O1CN01jL6Gh11EP8xGU40IU_!!2221175120343-0-cib.jpg" },
  { id: 105, cat: "Musical Instruments", name: "Adult 5-piece drum set", cny: 1250, min: 1, img: "O1CN01oo1q9a1fODodoicAG_!!2222291213996-0-cib.jpg" },
  { id: 106, cat: "Musical Instruments", name: "Beginner 5-piece drum set", cny: 680, min: 1, img: "O1CN01fuNNVc1fODpmdF0hR_!!2222291213996-0-cib.jpg" },
  { id: 107, cat: "Speakers & Audio", name: "Karaoke party speaker, 100W Bluetooth with lights", cny: 290, min: 1, img: "O1CN01PjXsR12BoqY2Ih6h5_!!2219527308386-0-cib.jpg" },
  { id: 108, cat: "Speakers & Audio", name: "TV soundbar with subwoofer, Bluetooth", cny: 119, from: true, min: 1, img: "O1CN01xV0q5o2FoAPoBfo9Z_!!2215942648926-0-cib.jpg" },
  { id: 988392377414, cat: "Women's Bags", name: "Commuter tote bag", cny: 13.2, img: "O1CN01It8Hxp1rLj0Z59Beb_!!2214664545615-0-cib.jpg" },
  { id: 921318423046, cat: "Women's Bags", name: "Large casual tote", cny: 12.4, img: "O1CN01GDevgZ1j0dnuG0Xt6_!!2218796004486-0-cib.jpg" },
  { id: 1038267730534, cat: "Women's Bags", name: "Lightweight handbag", cny: 15, img: "O1CN010WXcTf1X6LQNygWru_!!2209708732874-0-cib.jpg" },
  { id: 1006814314650, cat: "Women's Bags", name: "Small crossbody shoulder bag", cny: 7, img: "O1CN01GDn9ZqM8RCI3thOC_!!2208684391692-0-cib.jpg" },
  { id: 861049482210, cat: "Women's Bags", name: "Small satchel bag", cny: 7.25, img: "O1CN01gkCrRR1HjF68H2oJq_!!2047230793-0-cib.jpg" },
  { id: 735353578254, cat: "Phone Accessories", name: "Magnetic frosted iPhone case", cny: 9, img: "O1CN01lAdPke1OFCTM0qUJK_!!3872131675-0-cib.jpg" },
  { id: 1069989295758, cat: "Phone Accessories", name: "Glitter iPhone case with metal lens stand", cny: 11.5, img: "O1CN01k3sMDzuxgqE2vH2e_!!3872131675-0-cib.jpg" },
  { id: 768952156088, cat: "Phone Accessories", name: "Shockproof glitter iPhone case with stand", cny: 8.5, img: "O1CN01LTvPYZ1OFCVPUGDru_!!3872131675-0-cib.jpg" },
  // From Alibaba.com (16 Dec 2026), priced in yuan. photo = full link. min = supplier minimum order.
  { id: 1601152902455, cat: "Car Accessories", name: "Magnetic air vent phone holder, rotating", cny: 10.02, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H188d10ae7a974b97b0559a1ae46d3721s.jpg_460x460.jpg" },
  { id: 1601883097671, cat: "Car Accessories", name: "Adjustable magnetic car phone holder, zinc alloy", cny: 24.04, min: 5, photo: "https://s.alicdn.com/@sc04/kf/H371af028363c455a9b84e1f43f9ff77cs.jpg_460x460.jpg" },
  { id: 1600795093668, cat: "Car Accessories", name: "Leather-look steering wheel cover", cny: 20.03, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H4776d28067ce458b9980d9687e6063fcV.jpg_460x460.jpg" },
  { id: 62046993696, cat: "Guitar & Microphone", name: "Aluminium guitar capo", cny: 3.54, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H21a7035715084d0589173450f8b96e3bn.jpg_460x460.jpg" },
  { id: 1600527680817, cat: "Guitar & Microphone", name: "Adjustable microphone floor stand, round base", cny: 62.09, min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hc4546852104b4b34bd45e08817ac11b0X.jpg_460x460.jpg" },
  { id: 1601699772350, cat: "Guitar & Microphone", name: "Desktop microphone stand", cny: 28.44, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H60fae6a84eb44528896f129545cc3affu.jpg_460x460.jpg" },
  { id: 1601674691585, cat: "Kitchen", name: "Silicone kitchen utensil set, 19 pieces", cny: 46.07, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H7b7a08b20d634c8f8e9dba0e3bba0b81J.jpg_460x460.jpg" },
  { id: 1602020606822, cat: "Kitchen", name: "Silicone baking spatulas, set of 2", cny: 2.41, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H1bbe4f87ce7b44cdaae8b5195bdc6389v.png_460x460.jpg" },
  { id: 1601249470398, cat: "Kitchen", name: "Glass storage jar with bamboo lid (one jar)", cny: 10.02, min: 2, photo: "https://s.alicdn.com/@sc04/kf/Hcb833fcaf1be414896ad487494ed74e2g.jpg_460x460.jpg" },
  { id: 1602031577863, cat: "Kitchen", name: "Fridge storage container with lid (one box)", cny: 10.62, min: 3, photo: "https://s.alicdn.com/@sc04/kf/Hdf1369437a904960ae11d501aff3dd3fD.jpg_460x460.jpg" },
  { id: 1601105144844, cat: "Baby & Toys", name: "Waterproof silicone baby bib (one bib)", cny: 6.01, min: 2, photo: "https://s.alicdn.com/@sc04/kf/H19f2529e59104f34af92938e1977901fW.jpg_460x460.jpg" },
  { id: 1601651716921, cat: "Baby & Toys", name: "Wooden shape and colour sorting toy, 4 in 1", cny: 40.06, min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hbda74568d0eb47f981a409abed24ce09M.jpg_460x460.jpg" },
  { id: 1601961659008, cat: "Fitness", name: "Resistance loop bands, set of 5", cny: 4.54, min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hd068167e40ed405aa9a0955be86d33a2c.png_460x460.jpg" },
  { id: 1602024959996, cat: "Fitness", name: "Resistance tube set, 11 pieces", cny: 35.05, min: 2, photo: "https://s.alicdn.com/@sc04/kf/H8f8d93bbfe4b4e6098ec1d24f975597cx.jpg_460x460.jpg" },
  { id: 1601866556021, cat: "Fitness", name: "Adjustable skipping rope", cny: 2.68, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H42a65823616c440f9889ae9ac15f5621H.jpg_460x460.jpg" },
  { id: 1601438340029, cat: "Fitness", name: "Speed rope with aluminium handles", cny: 10.69, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H8d2d26bd5660420eaff5283a6a3393c2J.jpg_460x460.jpg" },
  { id: 1601935352580, cat: "Clothing & Footwear", name: "Plain oversized cotton T-shirt", cny: 25.37, min: 1, photo: "https://s.alicdn.com/@sc04/kf/Hfd41bf2dc24b48358c144a4727bb24a6T.png_460x460.jpg" },
  { id: 1601946091222, cat: "Clothing & Footwear", name: "Non-slip house slides", cny: 6.61, min: 2, photo: "https://s.alicdn.com/@sc04/kf/Hc1ed58c281dc4631a28de1fc983e945cD.png_460x460.jpg" },
  { id: 1601445201689, cat: "Phone Accessories", name: "Fast-charging USB-C cable with rotating plug, 1 m", cny: 9.35, min: 2, photo: "https://s.alicdn.com/@sc04/kf/Hf82c9f9af25248259816fa0360e2a32fL.jpg_460x460.jpg" },
  { id: 1602044021464, cat: "Phone Accessories", name: "Selfie stick with tripod stand", cny: 23.97, min: 2, photo: "https://s.alicdn.com/@sc04/kf/H806db1c367ad47e89692718abcb3802eX.png_460x460.jpg" },
  { id: 1601982009226, cat: "Phone Accessories", name: "Mini tripod", cny: 12.69, min: 1, photo: "https://s.alicdn.com/@sc04/kf/H5760fcc3869b4631ae5b1a8cab87b1bdB.jpg_460x460.jpg" },
  { id: 109, cat: "Clothing & Footwear", name: "Green sequin long-sleeve maxi dress", cny: 45, min: 1, tall: true, img: "O1CN01E0kWIu1hlhIkmAULJ_!!2200731234318-0-cib.jpg" },
  { id: 110, cat: "Clothing & Footwear", name: "Red dress with leaf-print blazer, 2-piece", cny: 69.9, min: 2, unit: "sets", tall: true, img: "O1CN01AAtLMjndamC1fbUn_!!4225457665-0-cib.jpg" },
  { id: 111, cat: "Clothing & Footwear", name: "White blazer and wide-leg trousers set", cny: 69, min: 1, unit: "sets", tall: true, img: "O1CN01qQxXsLIpWaG1HoM4_!!2909220935-0-cib.jpg" },
  { id: 112, cat: "Clothing & Footwear", name: "Red blazer and pleated wide-leg trousers set", cny: 69.9, min: 2, unit: "sets", tall: true, img: "O1CN01Eew8f0x3AND2k4WX_!!2206598402728-0-cib.jpg" },
  { id: 113, cat: "Clothing & Footwear", name: "Black sequin mermaid evening gown with train", cny: 559, min: 2, tall: true, img: "O1CN01SunBAYLjbaD1klQO_!!2223061493209-0-cib.jpg" },
  { id: 114, cat: "Clothing & Footwear", name: "Cream long coat and trousers, 2-piece", cny: 85, min: 2, unit: "sets", tall: true, img: "O1CN01pVUefHM3fMB2igfk_!!2215374017656-0-cib.jpg" },
  { id: 115, cat: "Clothing & Footwear", name: "White lace short-sleeve flared dress", cny: 86, min: 1, tall: true, img: "O1CN01u7YYilT99qI2jBtA_!!2909220935-0-cib.jpg" },
  { id: 116, cat: "Clothing & Footwear", name: "Brown striped top and wide-leg trousers set", cny: 78, min: 2, unit: "sets", tall: true, img: "O1CN01JJZPzhbziYG2vHAO_!!3188678185-0-cib.jpg" },
  { id: 117, cat: "Clothing & Footwear", name: "Paisley fringed cape top and trousers set", cny: 149, min: 1, unit: "sets", tall: true, img: "O1CN01gIu671i9QmJ2CiCk_!!2223350445981-0-cib.jpg" },
  { id: 118, cat: "Clothing & Footwear", name: "Red peplum top and long skirt suit", cny: 145, min: 5, unit: "sets", tall: true, img: "O1CN01laEq6ZOdUhJ2Wyo1_!!2223261924077-0-cib.jpg" },
  { id: 119, cat: "Clothing & Footwear", name: "Belted button-front dress, short sleeves", cny: 135, min: 1, tall: true, img: "O1CN01mOvTOYeoEDI2CiCk_!!2223261924077-0-cib.jpg" },
  { id: 120, cat: "Clothing & Footwear", name: "Blue denim-look shirt and wide-leg trousers set", cny: 99, min: 1, unit: "sets", tall: true, img: "O1CN01jf7NX5KkuAE2b0Z7_!!2220567723277-0-cib.jpg" },
  { id: 121, cat: "Clothing & Footwear", name: "Two-tone shirt and faux-leather wide-leg trousers set", cny: 95, min: 2, unit: "sets", tall: true, trim: true, img: "O1CN01E4Z06J1ImHQkSFEsf_!!2909220935-0-cib.jpg" },
  { id: 122, cat: "Clothing & Footwear", name: "Men's lightweight tunic-collar suit, jacket and trousers", cny: 120, from: true, min: 2, unit: "sets", img: "O1CN01h9DpBK26Nl2Imk4NV_!!2212086727650-0-cib.jpg" },
  { id: 123, cat: "Clothing & Footwear", name: "Men's tunic-collar suit, jacket and trousers", cny: 158, min: 1, unit: "sets", img: "O1CN01hQExNl1Zmb9bHK4ba_!!2214451433237-0-cib.jpg" },
  { id: 124, cat: "Clothing & Footwear", name: "Men's three-piece suit with contrast lapel", cny: 184.9, from: true, min: 1, unit: "sets", img: "O1CN010Aega41vhwgCeARs4_!!2220737536205-0-cib.jpg" },
  { id: 125, cat: "Clothing & Footwear", name: "Men's double-breasted suit", cny: 209.9, min: 1, unit: "sets", tall: true, img: "O1CN01Iq9snBjAKAF1WPjS_!!2216235870914-0-cib.jpg" },
  { id: 126, cat: "Clothing & Footwear", name: "Men's printed long-sleeve shirt and trousers set", cny: 52, min: 1, unit: "sets", img: "O1CN012F8VqgRBAIK21stE_!!2214106810978-0-cib.jpg" },
  { id: 127, cat: "Clothing & Footwear", name: "Men's knit zip cardigan and trousers set", cny: 158, min: 1, unit: "sets", img: "O1CN014uWpzCgSQoI2vH2e_!!2222512669265-0-cib.jpg" },
  { id: 128, cat: "Clothing & Footwear", name: "Men's stand-collar suit with gold buttons", cny: 210, min: 2, unit: "sets", img: "O1CN01iCvmyqQf6jE37MJM_!!2219891171639-0-cib.jpg" },
  { id: 129, cat: "Clothing & Footwear", name: "High-waisted striped wide-leg trousers with buttons", cny: 36, min: 1, tall: true, img: "O1CN01xUe1mm1uT0BZ620DA_!!2220580946037-0-cib.jpg" }
];

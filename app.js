/* app.js — seluruh logika KopiKita (dipakai semua halaman).
   Halaman dipilih lewat <body data-page="...">. */

/* data.js — data statis: ikon SVG, kategori, slide banner, daftar menu awal */
/* ===== IKON SVG INLINE ===== */
const ICO={
 cup:'<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true"><path d="M9 4c-1 2 1 3 0 5M14 4c-1 2 1 3 0 5M19 4c-1 2 1 3 0 5" stroke="#9B5A24" stroke-width="2" stroke-linecap="round"/><path d="M5 12h18v6a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-6z" fill="#4A2C1A"/><path d="M23 14h2.5a3 3 0 0 1 0 6H23" stroke="#4A2C1A" stroke-width="2.4"/><path d="M4 28h20" stroke="#9B5A24" stroke-width="2.4" stroke-linecap="round"/></svg>',
 search:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 user:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-4 14.2-4 16 0"/></svg>',
 heart:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7-4.6-9-9.2C1.4 7.7 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.4.9-1.4 2.5-2.4 4.5-2.4 3.5 0 6.1 3.2 4.5 6.8-2 4.6-9 9.2-9 9.2z"/></svg>',
 heartFill:'<svg viewBox="0 0 24 24" width="18" height="18" fill="#B5402F" stroke="#B5402F" stroke-width="1.5"><path d="M12 20.5s-7-4.6-9-9.2C1.4 7.7 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.4.9-1.4 2.5-2.4 4.5-2.4 3.5 0 6.1 3.2 4.5 6.8-2 4.6-9 9.2-9 9.2z"/></svg>',
 cart:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 7H6"/></svg>',
 cartSm:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 7H6"/></svg>',
 menu:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 chev:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
 bag:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
 shield:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3 4 6.5v5.5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6.5L12 3z"/><path d="m9 12 2 2 4-4"/></svg>',
 headset:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/><path d="M21 17v1a3 3 0 0 1-3 3h-4"/></svg>',
 fb:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>',
 ig:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
 yt:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.2 6.8.2s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM10 14.5v-5l5 2.5-5 2.5z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.5 19.4c-.1-.8-.2-2 .1-2.9l1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.4.7 1.4 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-4.9 0-2.6-1.8-4.4-4.5-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.4 1.9.8 2.5.1.1.1.2.1.3l-.3 1.2c-.1.2-.2.3-.4.2-1.4-.6-2.2-2.6-2.2-4.2 0-3.4 2.5-6.6 7.2-6.6 3.8 0 6.7 2.7 6.7 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.6c-.2.9-.9 2-1.4 2.7A10 10 0 1 0 12 2z"/></svg>'
};

const CATS=[
 {id:'',label:'Semua Menu',ico:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>'},
 {id:'signature',label:'Signature & Aren',ico:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 6h8l1 14H7L8 6z"/><path d="M9 6V4h6v2"/><path d="M7.5 13h9"/></svg>'},
 {id:'klasik',label:'Klasik & Latte',ico:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 10h11v3a5.5 5.5 0 0 1-11 0v-3z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2"/><path d="M9 10c1-2 4-2 5 0"/><path d="M4 19h15"/></svg>'},
 {id:'frappe',label:'Frappe',ico:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 9h10l-1.2 11H8.2L7 9z"/><path d="M7 9c0-2.5 2.2-4 5-4s5 1.5 5 4"/><path d="M14 2l-2 7"/></svg>'},
 {id:'nonkopi',label:'Non-Kopi',ico:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="4" width="12" height="16" rx="2"/><path d="M6 10h12M10 4v16M14 4v16"/></svg>'},
 {id:'teh',label:'Teh & Matcha',ico:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 20c5-2 7-7 7-13-6 0-11 2-13 7 2 3 4 5 6 6z"/><path d="M6 18c2-3 5-5 8-7"/></svg>'}
];

const SUBS=[
 'Signature & Kopi Susu Gula Aren',
 'Klasik, Latte & Kreasi Espresso',
 'Frappe Kita (Ice Blended Kopi)',
 'Cokelat, Susu & Alpukat',
 'Teh & Milk Tea',
 'Matcha, Soda & Lainnya',
 'Frappe Kita (Ice Blended Non-Kopi)'
];

const SLIDES=[
 {t1:'Kopi Pilihan',t2:'Untuk Hari Lebih Baik',sub:'Rasa Kaya. Aroma Segar. Kebahagiaan Murni.'},
 {t1:'Racikan Barista',t2:'Hangat Maupun Dingin',sub:'Biji kopi pilihan yang diseduh segar setiap hari di KopiKita.'},
 {t1:'Pesan Tanpa Antre',t2:'Ambil Cepat di Kedai',sub:'Pilih favoritmu secara online, bayar praktis, langsung nikmati.'}
];

const ST=['Menunggu','Diproses','Selesai'];
const CUP='<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path d="M18 6c-2 3 2 5 0 9M28 6c-2 3 2 5 0 9M38 6c-2 3 2 5 0 9" fill="none" stroke="#3B2A20" stroke-width="3" stroke-linecap="round"/><path d="M10 26h36v10a14 14 0 0 1-14 14h-8A14 14 0 0 1 10 36z" fill="#3B2A20"/><path d="M46 29h4a5 5 0 0 1 0 10h-4" fill="none" stroke="#3B2A20" stroke-width="4"/></svg>';
const GLASS='<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path d="M20 14h24l-3 38H23L20 14z" fill="#3B2A20"/><path d="M17 14h30" stroke="#9B5A24" stroke-width="3.5" stroke-linecap="round"/><path d="M36 6l-4 14" stroke="#9B5A24" stroke-width="3" stroke-linecap="round"/></svg>';

/* ===== DAFTAR MENU (55 ITEM) ===== */
const MENU_INIT=[
 {id:1,name:'KopiKita',desc:'Kopi susu dengan gula aren asli',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:18000,large:24000,jumbo:null,temp:'both',opt:'std',rating:4.9},
 {id:2,name:'Kopi Susu Black Aren',desc:'Racikan kopi susu dengan rasa gula aren yang lebih pekat',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:19000,large:25000,jumbo:null,temp:'both',opt:'std',rating:4.8,img:'Kopi Susu Black Aren.jpeg'},
 {id:3,name:'Creamy Aren Latte',desc:'Espresso, susu creamy, dan gula aren',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:20000,large:27000,jumbo:null,temp:'both',opt:'std',rating:4.8,img:'Creamy Aren Latte.jpeg'},
 {id:4,name:'Dua Shot OG Aren',desc:'Double shot espresso, susu, gula aren, dan topping speculoos cookie crumble',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:24000,large:30000,jumbo:null,temp:'both',opt:'std',rating:4.9},
 {id:5,name:'OG Aren Speculoos Latte',desc:'Espresso, susu, sirup speculoos, gula aren, dan cookie crumble',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:24000,large:31000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:6,name:'Pandan Aren Latte',desc:'Espresso, gula aren, fresh milk, dan sirup pandan',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:24000,large:32000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:7,name:'Pistachio Aren Latte',desc:'Espresso, saus pistachio, gula aren, dan susu',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:22000,large:29000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:8,name:'Butterscotch Aren Latte',desc:'Espresso, susu, gula aren, sirup butterscotch, dan sea salt',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:22000,large:29000,jumbo:null,temp:'both',opt:'std',rating:4.9},
 {id:9,name:'Oatside KopiKita',desc:'KopiKita menggunakan susu oat Oatside',grp:'Kopi',sub:'Signature & Kopi Susu Gula Aren',price:25000,large:32000,jumbo:null,temp:'both',opt:'std',rating:4.8},

 {id:10,name:'Americano / Long Black',desc:'Espresso dan air mineral',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:15000,large:18000,jumbo:null,temp:'both',opt:'std',rating:4.7,img:'Americano.jpeg'},
 {id:11,name:'Latte',desc:'Espresso dan fresh milk',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:19000,large:24000,jumbo:null,temp:'both',opt:'std',rating:4.8,img:'Latte .jpeg'},
 {id:12,name:'Oatside Latte',desc:'Espresso dan susu Oatside',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:27000,large:34000,jumbo:null,temp:'both',opt:'std',rating:4.8,img:'Oatside Latte.jpeg'},
 {id:13,name:'Cappuccino',desc:'Espresso, susu, dan buih susu',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:19000,large:26000,jumbo:null,temp:'both',opt:'std',rating:4.8,img:'Cappuccino.jpeg'},
 {id:14,name:'Dua Shot Iced Shaken',desc:'Double shot espresso kocok dingin dengan susu',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:24000,large:30000,jumbo:null,temp:'ice',opt:'std',rating:4.7},
 {id:15,name:'Spanish Latte',desc:'Espresso, fresh milk, dan susu kental manis',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:21000,priceMax:24000,large:28000,largeMax:32000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:16,name:'Caramel Macchiato',desc:'Espresso, susu, saus salted caramel, dan macchiato cream',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:28000,large:38000,jumbo:null,temp:'both',opt:'std',rating:4.8,img:'Caramel Macchiato.jpeg'},
 {id:17,name:'Caramel Latte',desc:'Espresso, susu, dan sirup karamel',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:24000,large:32000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:18,name:'Vanilla Latte',desc:'Espresso, susu, dan sirup vanila',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:24000,large:32000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:19,name:'Hazelnut Latte',desc:'Espresso, susu, sirup hazelnut, dan vanila',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:24000,large:32000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:20,name:'Café Malt Latte',desc:'Espresso 100% Arabika Bali Kintamani, susu Oatside, dan sirup hazelnut',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:26000,large:33000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:21,name:'Butterscotch Sea Salt Latte',desc:'Espresso, susu, sirup butterscotch, sea salt, dan sea salt macchiato cream',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:27000,large:34000,jumbo:null,temp:'both',opt:'std',rating:4.9},
 {id:22,name:'Mocha Latte',desc:'Espresso, susu, dan Dutch chocolate',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:28000,large:38000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:23,name:'Mocha Caramel',desc:'Espresso, susu, cokelat, dan sirup karamel',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:28000,large:38000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:24,name:'Avocado Coffee',desc:'Perpaduan alpukat lembut dengan espresso dan susu',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:28000,large:38000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:25,name:'Matcha Kita Espresso',desc:'Perpaduan bubuk matcha, fresh milk, dan espresso',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:28000,large:36000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:26,name:'Sparks Kita Americano',desc:'Espresso dengan soda buah Sparks Kita rasa peach atau lychee',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:21000,large:null,jumbo:null,temp:'ice',opt:'nosugar',choices:[{label:'Peach',price:21000},{label:'Lychee',price:21000}],rating:4.6},
 {id:27,name:'Bluebericano / Strawbericano',desc:'Varian Americano segar dengan sentuhan buah beri',grp:'Kopi',sub:'Klasik, Latte & Kreasi Espresso',price:22000,large:null,jumbo:null,temp:'both',opt:'std',choices:[{label:'Blueberry',price:22000},{label:'Strawberry',price:22000}],rating:4.6},

 {id:28,name:'KopiKita Frappe',desc:'Ice blended kopi susu gula aren dengan whipped cream',grp:'Kopi',sub:'Frappe Kita (Ice Blended Kopi)',price:31000,large:37000,jumbo:null,temp:'ice',opt:'std',rating:4.8},
 {id:29,name:'Butterscotch Frappe Kita',desc:'Ice blended kopi susu butterscotch dengan whipped cream & caramel crumble',grp:'Kopi',sub:'Frappe Kita (Ice Blended Kopi)',price:33000,large:39000,jumbo:null,temp:'ice',opt:'std',rating:4.8},

 {id:30,name:'Dutch Chocolate Kita',desc:'Susu dengan cokelat khas Belanda',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:26000,large:36000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:31,name:'Caramel Dutch Choco',desc:'Dutch chocolate, susu, dan sirup karamel',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:31000,large:null,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:32,name:'Hazelnut Dutch Choco',desc:'Dutch chocolate, susu, dan sirup hazelnut',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:31000,large:null,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:33,name:'Milo Dinosaurus Kita',desc:'Minuman susu cokelat Milo dengan taburan bubuk Milo',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:20000,large:27000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:34,name:'Susu Sultan Boba Gula Aren',desc:'Susu segar dengan gula aren dan topping boba',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:24000,large:32000,jumbo:null,temp:'ice',opt:'std',rating:4.8},
 {id:35,name:'Susu Grass Jelly',desc:'Susu segar dengan topping cincau hitam',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:24000,large:32000,jumbo:null,temp:'ice',opt:'std',rating:4.7},
 {id:36,name:'Avocado Milk Kita',desc:'Perpaduan alpukat lembut dan susu',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:20000,large:30000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:37,name:'Avocado Caramel',desc:'Perpaduan alpukat, susu, dan saus karamel',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:24000,large:34000,jumbo:null,temp:'both',opt:'std',rating:4.8},
 {id:38,name:'Oreo Shake Kita',desc:'Minuman susu blended dengan remahan biskuit Oreo',grp:'Non-Kopi',sub:'Cokelat, Susu & Alpukat',price:26000,large:null,jumbo:null,temp:'ice',opt:'std',rating:4.8},

 {id:39,name:'Thai Tea Kita',desc:'Teh khas Thailand dengan campuran susu',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:18000,large:24000,jumbo:null,temp:'both',opt:'std',rating:4.7,img:'Thai Tea.jpeg'},
 {id:40,name:'Thai Green Tea Kita',desc:'Teh hijau khas Thailand dengan campuran susu',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:19000,large:25000,jumbo:null,temp:'both',opt:'std',rating:4.7,img:'Thai Green Tea Kit.jpeg'},
 {id:41,name:'Milk Tea Kita',desc:'Black tea dengan susu; tersedia pilihan topping Sultan Boba atau Grass Jelly',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:19000,large:25000,jumbo:null,temp:'both',opt:'std',choices:[
  {label:'Original',price:19000,large:25000},
  {label:'Sultan Boba',price:22000,priceMax:25000,large:30000},
  {label:'Grass Jelly',price:22000,priceMax:25000,large:30000}
 ],rating:4.8},
 {id:42,name:'Hazelnut Choco Milk Tea',desc:'Milk tea dengan perpaduan cokelat dan sirup hazelnut',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:22000,large:29000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:43,name:'Jasmine Earl Grey Milk Tea',desc:'Teh melati & Earl Grey dengan susu',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:18000,large:24000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:44,name:'Earl Grey Tea',desc:'Teh hitam Earl Grey klasik',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:18000,large:20000,jumbo:null,temp:'both',opt:'std',rating:4.6},
 {id:45,name:'Lemon Black Tea',desc:'Teh hitam segar dengan rasa lemon',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:17000,priceMax:18000,large:22000,jumbo:null,temp:'both',opt:'std',rating:4.7},
 {id:46,name:'Raspberry Hibiscus Lemon Tea',desc:'Teh buah raspberry, bunga hibiscus, dan lemon',grp:'Non-Kopi',sub:'Teh & Milk Tea',price:20000,large:25000,jumbo:null,temp:'both',opt:'std',rating:4.8},

 {id:47,name:'Matcha Kita Latte',desc:'Bubuk matcha dengan pilihan fresh milk atau Oatside Milk',grp:'Non-Kopi',sub:'Matcha, Soda & Lainnya',price:27000,large:34000,jumbo:null,temp:'both',opt:'std',choices:[{label:'Fresh Milk',price:27000,large:34000},{label:'Oatside Milk',price:27000,large:34000}],rating:4.9},
 {id:48,name:'Sparks Kita - Lychee Punch',desc:'Soda buah leci bebas gula dengan niacinamide',grp:'Non-Kopi',sub:'Matcha, Soda & Lainnya',price:15000,large:null,jumbo:null,temp:'ice',opt:'nosugar',rating:4.6},
 {id:49,name:'Sparks Kita - Refreshing Peach',desc:'Soda buah persik bebas gula dengan niacinamide',grp:'Non-Kopi',sub:'Matcha, Soda & Lainnya',price:15000,large:null,jumbo:null,temp:'ice',opt:'nosugar',rating:4.6},
 {id:50,name:'99% Jus Jeruk Kita',desc:'Minuman sari buah jeruk',grp:'Non-Kopi',sub:'Matcha, Soda & Lainnya',price:24000,large:null,jumbo:null,temp:'ice',opt:'nosugar',rating:4.7},
 {id:51,name:'Air Mineral',desc:'Air mineral kemasan botol',grp:'Non-Kopi',sub:'Matcha, Soda & Lainnya',price:10000,priceMax:12000,large:null,jumbo:null,temp:'both',opt:'none',unit:'Botol',rating:4.5},

 {id:52,name:'Dutch Choco Frappe Kita',desc:'Ice blended cokelat dengan whipped cream & saus cokelat',grp:'Non-Kopi',sub:'Frappe Kita (Ice Blended Non-Kopi)',price:33000,large:43000,jumbo:null,temp:'ice',opt:'std',rating:4.8},
 {id:53,name:'Matcha Kita Frappe',desc:'Ice blended matcha dengan whipped cream & taburan bubuk matcha',grp:'Non-Kopi',sub:'Frappe Kita (Ice Blended Non-Kopi)',price:35000,large:42000,jumbo:null,temp:'ice',opt:'std',rating:4.9},
 {id:54,name:'Vanilla Frappe Kita',desc:'Ice blended vanila creamy dengan whipped cream',grp:'Non-Kopi',sub:'Frappe Kita (Ice Blended Non-Kopi)',price:29000,large:36000,jumbo:null,temp:'ice',opt:'std',rating:4.7},
 {id:55,name:'Pistachio Frappe Kita',desc:'Ice blended saus pistachio dengan whipped cream & saus cokelat',grp:'Non-Kopi',sub:'Frappe Kita (Ice Blended Non-Kopi)',price:35000,large:42000,jumbo:null,temp:'ice',opt:'std',rating:4.8}
];

/* core.js — utilitas, penyimpanan, sesi, keranjang, favorit, harga & opsi, inisialisasi */
const $=s=>document.querySelector(s),A=$('#app');
const rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MEM={};
const ld=(k,d)=>{let v=null;try{v=localStorage.getItem(k)}catch(e){}if(v===null)v=MEM[k]??null;try{return v!==null?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{const j=JSON.stringify(v);MEM[k]=j;try{localStorage.setItem(k,j)}catch(e){}};
const enc=new TextEncoder(),hx=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const b64=u=>btoa(String.fromCharCode(...u)),unb=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const NOCRYPTO='Browser tidak mendukung penyimpanan kata sandi yang aman. Buka website lewat HTTPS atau localhost.';
const hasCrypto=()=>!!(window.crypto&&crypto.subtle);
async function pbk(p,salt){const k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);return hx(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:120000},k,256))}
async function hash(p){if(!hasCrypto())throw new Error('nocrypto');const s=crypto.getRandomValues(new Uint8Array(16));return 'v2:'+b64(s)+':'+await pbk(p,s)}
async function verify(p,st){
 if(!hasCrypto())throw new Error('nocrypto');
 if(st.startsWith('v2:')){const [,s,h]=st.split(':');return{ok:await pbk(p,unb(s))===h,legacy:false}}
 if(st.startsWith('p:')){let o='';try{o=decodeURIComponent(escape(atob(st.slice(2))))}catch(e){}return{ok:o===p,legacy:true}}
 return{ok:hx(await crypto.subtle.digest('SHA-256',enc.encode('kk:'+p)))===st,legacy:true}}


let U=[],M=[],O=[],ed=null,pimg=null,sel=null,busy=false;
/* Filter menu dibaca dari URL, mis. menu.html?kategori=klasik&grup=Kopi&cari=latte&favorit=1 */
const QS=new URLSearchParams(location.search);
let qSearch=QS.get('cari')||'',fCat=QS.get('kategori')||'',fGrp=QS.get('grup')||'',onlyFav=QS.get('favorit')==='1',slideIdx=0,pageLim=12;
if(!CATS.some(c=>c.id===fCat))fCat='';
if(fGrp!=='Kopi'&&fGrp!=='Non-Kopi')fGrp='';
const load=()=>{U=ld('kk2_users',[]);M=ld('kk3_menu',[]);O=ld('kk2_orders',[])};
const TO=15*60*1000;
const me=()=>{const m=ld('kk2_me',null);if(!m||Date.now()-(m.t||0)>TO)return null;const u=ld('kk2_users',[]).find(x=>x.email===m.email);return u?{name:u.name,email:u.email,role:u.role}:null};
const sessExpired=()=>{const m=ld('kk2_me',null);return !!m&&Date.now()-(m.t||0)>TO};
const isAdm=()=>{const u=me();return !!u&&u.role==='admin'};
let lt=0;const touch=()=>{const m=ld('kk2_me',null),n=Date.now();if(!m||n-lt<10000||n-(m.t||0)>TO)return;lt=n;m.t=n;sv('kk2_me',m)};
['click','keydown'].forEach(e=>addEventListener(e,touch));
setInterval(()=>{if(sessExpired())route()},15000);

const cartK=()=>'kk2_cart_'+me().email;
const cart=()=>me()?ld(cartK(),[]).filter(c=>M.some(m=>m.id===c.id)):[];
const setCart=c=>sv(cartK(),c);
const favK=()=>'kk2_fav_'+(me()?me().email:'guest');
const favs=()=>ld(favK(),[]).filter(id=>M.some(m=>m.id===id));
function toggleFav(id,ev){if(ev){ev.preventDefault();ev.stopPropagation()}const f=favs(),i=f.indexOf(id);if(i>-1){f.splice(i,1);toast('Dihapus dari favorit.')}else{f.push(id);toast('Ditambahkan ke favorit.')}sv(favK(),f);route()}
const first=n=>String(n).split(' ')[0];
const tgl=d=>new Date(d).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});
const bd=s=>`<span class="bd s${s}">${ST[s]}</span>`;
const thumb=m=>`<div class="th" style="${m.img?'background:#fff':''}">${m.img?`<img src="${esc(m.img)}" alt="${esc(m.name)}" style="object-fit:contain;padding:8px" onerror="this.style.display='none';this.parentElement.style.background='';this.parentElement.innerHTML='${(m.temp==='ice'||m.grp==='Non-Kopi'?GLASS:CUP).replace(/'/g,"\\'")}'">`:(m.temp==='ice'||m.grp==='Non-Kopi'?GLASS:CUP)}</div>`;
const stars=r=>{const v=Number(r||4.8).toFixed(1);return `<div class="stars" aria-label="Rating ${v} dari 5">★★★★★ <span>(${v})</span></div>`};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
/* Pindah halaman. Jika ada toast yang sedang tampil, pesannya dibawa ke halaman tujuan. */
function go(f){const t=$('#toast');if(t&&t.classList.contains('on'))sv('kk_flash',t.textContent);location.href=f}
function showFlash(){const f=ld('kk_flash',null);if(f){sv('kk_flash',null);toast(f)}}
function jumpHash(){if(location.hash.length>1)scrollSec(location.hash.slice(1))}

/* ===== HELPER OPSI & HARGA ===== */
function normOpt(m,o){
 if(!m||m.opt==='none')return null;
 const d=o||{};
 const temp=m.temp==='ice'?'Ice':(d.temp==='Ice'?'Ice':'Hot');
 const size=m.large?(d.size==='Jumbo'&&m.jumbo?'Jumbo':(d.size==='Large'?'Large':'Regular')):'All Size';
 const sugar=m.opt==='nosugar'?'':(d.sugar||'Normal Sugar');
 const ice=temp==='Ice'?(d.ice||'Normal Ice'):'';
 const choice=(m.choices&&m.choices.length)?(d.choice||m.choices[0].label):'';
 return {temp,size,sugar,ice,choice};
}
function fmtOpt(o,m){
 if(!o)return m&&m.unit?m.unit:'';
 const p=[];
 if(o.choice)p.push(o.choice);
 if(o.temp)p.push(o.temp);
 if(o.size&&o.size!=='All Size')p.push(o.size);
 if(o.sugar)p.push(o.sugar);
 if(o.temp==='Ice'&&o.ice)p.push(o.ice);
 return p.join(' · ');
}
function optKey(o){
 if(!o)return 'none';
 return [o.temp||'',o.size||'',o.sugar||'',o.temp==='Ice'?(o.ice||''):'',o.choice||''].join('|');
}
function calcPrice(m,o){
 if(!m)return 0;
 let base=m.price,lg=m.large,jb=m.jumbo;
 if(m.choices&&m.choices.length&&o&&o.choice){
  const ch=m.choices.find(c=>c.label===o.choice)||m.choices[0];
  if(ch){
   if(ch.price!=null)base=ch.price;
   if(ch.large!=null)lg=ch.large;
   if(ch.jumbo!=null)jb=ch.jumbo;
  }
 }
 if(o&&o.size==='Large'&&lg!=null)return lg;
 if(o&&o.size==='Jumbo'&&jb!=null)return jb;
 return base;
}
function cardPriceLabel(m){
 const hasRange=!!(m.priceMax||(m.choices&&m.choices.some(c=>c.priceMax)));
 return (m.large||hasRange?'Mulai ':'')+rp(m.price);
}
const lines=o=>o.items.map(i=>{
 const m=M.find(x=>x.id===i.id);
 const op=i.opt?fmtOpt(i.opt,m):fmtOpt(normOpt(m,null),m);
 return `${i.qty}× ${esc(i.name)}${op?` (${esc(op)})`:''}`;
}).join(', ');

async function init(){
 load();
 if(!U.some(u=>u.role==='admin')){try{U.push({name:'Admin KopiKita',email:'admin@kopikita.example',pass:await hash('admin12345'),role:'admin'});sv('kk2_users',U)}catch(e){}}
 if(!M.length){M=MENU_INIT.map(x=>({...x}));sv('kk3_menu',M)}
 else{
  let upd=false;
  M.forEach(m=>{
   const def=MENU_INIT.find(x=>x.id===m.id);
   if(def&&def.img&&!m.img){m.img=def.img;upd=true}
  });
  if(upd)sv('kk3_menu',M);
 }
 showFlash();
 route();
 jumpHash();
}

addEventListener('storage',()=>{const t=document.activeElement&&document.activeElement.tagName;if(!/INPUT|TEXTAREA|SELECT/.test(t||''))route()});

/* layout.js — render halaman, header, footer, pencarian, dialog keluar */

/* ---------- Konfigurasi halaman & render ----------
   Setiap halaman mengisi PAGE lalu memanggil init():
   key    : nama halaman (untuk menu aktif)
   access : public | guest (belum login) | auth (pelanggan) | admin | adminLogin
   view   : fungsi yang mengembalikan HTML isi halaman
   after  : (opsional) dijalankan setelah render                         */
let PAGE={key:'',access:'public',view:()=>'',after:null};

function adminShell(p,v){
 return `<div class="ad"><aside class="sb"><a class="logo" href="beranda.html">${ICO.cup} KopiKita</a><a class="n ${p==='admin-pesanan'?'':'on'}" href="admin-menu.html">Kelola Menu</a><a class="n ${p==='admin-pesanan'?'on':''}" href="admin-pesanan.html">Kelola Pesanan</a><a class="n" href="beranda.html" onclick="askLogout();return false">Keluar</a></aside><section class="am">${v}</section></div>`;
}

function route(){
 load();
 const ex=sessExpired();if(ex){sv('kk2_me',null);toast('Sesi berakhir karena tidak aktif. Silakan masuk lagi.')}
 const u=me(),adm=u&&u.role==='admin',acc=PAGE.access;
 if(acc==='admin'){
  if(!adm){if(u)toast('Halaman ini khusus admin.');return go('admin-login.html')}
  A.innerHTML=adminShell(PAGE.key,PAGE.view());
  if(PAGE.after)PAGE.after();
  return;
 }
 if(acc==='adminLogin'&&adm)return go('admin-menu.html');
 if(acc==='auth'){
  if(!u){if(!ex)toast('Masuk dulu untuk melanjutkan.');return go('login.html')}
  if(adm)return go('admin-pesanan.html');
 }
 if(acc==='guest'&&u)return go(adm?'admin-menu.html':'beranda.html');
 A.innerHTML=hdr(PAGE.key)+`<main>${PAGE.view()}</main>`+ftr();
 if(acc==='adminLogin')window.scrollTo(0,0);
 if(PAGE.after)PAGE.after();
}

/* ---------- Header Dua Baris & Footer ---------- */
function hdr(p){
 const u=me(),adm=u&&u.role==='admin',n=cart().reduce((a,c)=>a+c.qty,0),fn=favs().length,k=p.split('/')[0];
 const accDrop=u
  ?`<div class="hd-u">Halo, <strong>${esc(u.name)}</strong><span class="sm">${esc(u.email)}</span></div>
    ${adm?'<a href="admin-menu.html">Panel Admin</a>':'<a href="pesanan.html">Status Pesanan</a><a href="riwayat.html">Riwayat Pesanan</a>'}
    <button onclick="askLogout()">Keluar</button>`
  :`<div class="hd-u"><strong>Akun KopiKita</strong>Masuk untuk mulai memesan</div>
    <a href="login.html">Masuk</a><a href="daftar.html">Daftar Akun</a><a href="admin-login.html">Login Admin</a>`;

 const navRight=u
  ?(adm?'<a href="admin-menu.html">Panel Admin</a>':`<a href="keranjang.html">Keranjang${n?` (${n})`:''}</a><a href="pesanan.html">Status Pesanan</a><a href="riwayat.html">Riwayat</a>`)+`<span class="pill">Halo, ${esc(first(u.name))}</span><button class="lk" onclick="askLogout()">Keluar</button>`
  :'<a href="login.html">Masuk</a><a href="daftar.html">Daftar</a><a href="admin-login.html">Login Admin</a>';

 return `<header class="hdr"><div class="hdr-in">
  <div class="hdr-r1">
   <a class="logo" href="beranda.html">${ICO.cup}<span>Kopi<span>Kita</span></span></a>
   <form class="srch" onsubmit="event.preventDefault();doSearch(this.q.value,false,true)">
    <input id="srchInp" name="q" value="${esc(qSearch)}" placeholder="Cari kopi atau minuman..." aria-label="Cari kopi" autocomplete="off" onfocus="renderSearchDrop()" oninput="doSearch(this.value,true,false)">
    ${qSearch?`<button type="button" class="srch-clr" aria-label="Hapus pencarian" onclick="clearSearch()">×</button>`:''}
    <button type="submit" aria-label="Cari">${ICO.search}</button>
    <div class="srch-pop" id="srchPop" role="listbox" aria-label="Hasil pencarian cepat"></div>
   </form>
   <div class="hic">
    <div class="acc-wrap">
     <button class="ib" aria-label="Akun" onclick="togglePop('accPop',event)">${ICO.user}</button>
     <div class="acc-menu" id="accPop">${accDrop}</div>
    </div>
    <button class="ib" aria-label="Favorit" onclick="toggleFavView()" title="Menu Favorit">${ICO.heart}${fn?`<span class="cnt">${fn}</span>`:''}</button>
    <a class="ib" href="keranjang.html" aria-label="Keranjang Belanja" title="Keranjang">${ICO.cart}<span class="cnt">${n}</span></a>
    <button class="ib m-tog" aria-label="Buka menu navigasi" onclick="$('#navRow').classList.toggle('open')">${ICO.menu}</button>
   </div>
  </div>
  ${p==='admin-login'?'':`<div class="hdr-r2" id="navRow">
   <div class="cat-dd">
    <button type="button" class="cat-btn" onclick="togglePop('catPop',event)">${ICO.menu} Semua Kategori ${ICO.chev}</button>
    <div class="cat-pop" id="catPop">${CATS.map(c=>`<button type="button" class="${fCat===c.id&&!onlyFav?'on':''}" onclick="pickCat('${c.id}')">${esc(c.label)}</button>`).join('')}</div>
   </div>
   <nav class="nav" aria-label="Navigasi utama">
    <a class="${k==='beranda'?'on':''}" href="beranda.html">Beranda</a>
    <a class="${k==='menu'||k==='detail'?'on':''}" href="menu.html">Menu ${ICO.chev}</a>
    <a href="beranda.html#secTrust">Tentang</a>
    <a href="beranda.html#secPromo">Blog</a>
    <a href="#secFtr" onclick="scrollSec('secFtr');return false">Kontak</a>
   </nav>
   <div class="nav-r">${navRight}</div>
  </div>`}
 </div></header>`;
}

function ftr(){
 return `<footer class="ftr" id="secFtr">
  <div class="ftr-soc">
   <a href="#" aria-label="Facebook KopiKita" onclick="toast('Facebook KopiKita');return false">${ICO.fb}</a>
   <a href="#" aria-label="Instagram KopiKita" onclick="toast('Instagram KopiKita');return false">${ICO.ig}</a>
   <a href="#" aria-label="YouTube KopiKita" onclick="toast('YouTube KopiKita');return false">${ICO.yt}</a>
   <a href="#" aria-label="Pinterest KopiKita" onclick="toast('Pinterest KopiKita');return false">${ICO.pin}</a>
  </div>
  <p>© 2026 KopiKita</p>
 </footer>`;
}

function togglePop(id,ev){if(ev)ev.stopPropagation();['accPop','catPop','srchPop'].forEach(x=>{const el=$('#'+x);if(el)el.classList.toggle('open',x===id?!el.classList.contains('open'):false)})}
addEventListener('click',e=>{if(!e.target.closest('.srch'))$('#srchPop')?.classList.remove('open');['accPop','catPop'].forEach(x=>{const el=$('#'+x);if(el)el.classList.remove('open')})});
function scrollSec(id){setTimeout(()=>{const el=$('#'+id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},60)}
function renderSearchDrop(){
 const pop=$('#srchPop');if(!pop)return;
 const q=qSearch.trim().toLowerCase();
 if(!q){pop.classList.remove('open');pop.innerHTML='';return}
 const hits=M.filter(m=>m.name.toLowerCase().includes(q)||m.desc.toLowerCase().includes(q)||(m.sub||'').toLowerCase().includes(q));
 if(!hits.length){
  pop.innerHTML=`<div class="sm mu" style="padding:14px 12px;text-align:center">Menu "<strong>${esc(qSearch.trim())}</strong>" tidak ditemukan.</div>`;
  pop.classList.add('open');
  return;
 }
 pop.innerHTML=hits.slice(0,6).map(m=>`<a class="srch-item" href="detail.html?id=${m.id}" onclick="$('#srchPop')?.classList.remove('open')">
  <div class="srch-th">${m.img?`<img src="${esc(m.img)}" alt="${esc(m.name)}" onerror="this.style.display='none';this.parentElement.innerHTML='${(m.temp==='ice'||m.grp==='Non-Kopi'?GLASS:CUP).replace(/'/g,"\\'")}'">`:(m.temp==='ice'||m.grp==='Non-Kopi'?GLASS:CUP)}</div>
  <div class="srch-inf"><strong>${esc(m.name)}</strong><span>${esc(m.sub||m.grp)}</span></div>
  <div class="srch-pr">${cardPriceLabel(m)}</div>
 </a>`).join('')+(hits.length>1?`<button type="button" class="srch-all" onclick="jumpToResults()">Lihat semua ${hits.length} hasil di daftar menu ↓</button>`:'');
 pop.classList.add('open');
}

/* ---------- Pencarian, kategori & filter (menu ada di menu.html) ---------- */
function menuUrl(o={}){
 const q=new URLSearchParams();
 if(o.kategori)q.set('kategori',o.kategori);
 if(o.grup)q.set('grup',o.grup);
 if(o.cari)q.set('cari',o.cari);
 if(o.favorit)q.set('favorit','1');
 const s=q.toString();return 'menu.html'+(s?'?'+s:'');
}
function jumpToResults(){
 $('#srchPop')?.classList.remove('open');
 fCat='';fGrp='';onlyFav=false;pageLim=12;
 if(PAGE.key!=='menu')return go(menuUrl({cari:qSearch.trim()}));
 route();
 scrollSec('secAllMenu');
}
function clearSearch(){
 qSearch='';pageLim=12;
 const inp=$('#srchInp');if(inp){inp.value='';inp.focus()}
 $('#srchPop')?.classList.remove('open');
 const box=$('#allMenuBox');
 if(box)box.innerHTML=renderAllMenuSection();
 else route();
}
function doSearch(val,live,submit){
 qSearch=val;pageLim=12;
 if(submit){jumpToResults();return}
 if(live){
  renderSearchDrop();
  const box=$('#allMenuBox');
  if(PAGE.key==='menu'&&box)box.innerHTML=renderAllMenuSection();
  return;
 }
 if(PAGE.key!=='menu')return go(menuUrl({cari:qSearch.trim()}));
 route();
}
function pickCat(c){
 if(PAGE.key!=='menu')return go(menuUrl({kategori:c}));
 fCat=c;fGrp='';onlyFav=false;pageLim=12;route();scrollSec('secAllMenu');
}
function pickGrp(g){
 if(PAGE.key!=='menu')return go(menuUrl({grup:g}));
 fGrp=g;onlyFav=false;pageLim=12;route();
}
function toggleFavView(){
 if(PAGE.key!=='menu')return go(menuUrl({favorit:true}));
 onlyFav=!onlyFav;pageLim=12;route();
}

function askLogout(){const d=$('#dlg');d.innerHTML=`<h2>Keluar dari akun?</h2><p class="mu">Anda perlu masuk lagi untuk memesan atau mengelola kedai.</p><div class="ac" style="justify-content:flex-end"><button class="b o" onclick="$('#dlg').close()">Batal</button><button class="b" onclick="$('#dlg').close();doLogout()">Ya, keluar</button></div>`;d.showModal()}
function doLogout(){const a=me()&&me().role==='admin';sv('kk2_me',null);toast('Anda telah keluar.');go(a?'admin-login.html':'beranda.html')}

/* payment.js — metode pembayaran, VA/QRIS simulasi, dialog bayar */
const PAYG=[['Transfer Bank',[['bca','BCA','Rekening BCA','1951 7603 96'],['bri','BRI','Rekening BRI','0123 01 000456 30 1'],['mandiri','Mandiri','Rekening Mandiri','137 00 1234567 8']]],['E-Wallet',[['gopay','GoPay','Nomor GoPay','0812-3456-7890'],['ovo','OVO','Nomor OVO','0812-3456-7890'],['dana','DANA','Nomor DANA','0812-3456-7890'],['shopeepay','ShopeePay','Nomor ShopeePay','0812-3456-7890']]],['Pembayaran Lainnya',[['qris','QRIS','Scan kode QRIS KopiKita di kasir atau layar kedai dengan aplikasi bank/e-wallet apa pun.'],['tunai','Bayar di Kedai (Tunai)','Bayar tunai di kasir saat mengambil pesanan.']]]];
const PAYM={};PAYG.forEach(g=>g[1].forEach(x=>PAYM[x[0]]={n:x[1],g:g[0],l:x[2],no:x[3]}));
const payN=o=>PAYM[o.pay]?PAYM[o.pay].n:'-';
let pay='',curTot=0;
const needsPay=o=>o.pay!=='tunai'&&!o.paid;
const payState=o=>o.pay==='tunai'?'Bayar di kedai':(o.paid?'Sudah dibayar':'Belum dibayar');
function mkCode(m){const r=n=>Array.from({length:n},()=>Math.floor(Math.random()*10)).join('');const pre={bca:'39',bri:'88',mandiri:'89'}[m];return pre?pre+r(14):'KK'+r(10)}
function qrSvg(seed){
 const n=29;let h=1;for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;h|=1;
 const rnd=()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296};
 const cs=[[0,0],[n-7,0],[0,n-7]];let r='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const c=cs.find(([a,b])=>x>=a&&x<a+7&&y>=b&&y<b+7);let on;
  if(c){const dx=x-c[0],dy=y-c[1];on=dx===0||dx===6||dy===0||dy===6||(dx>=2&&dx<=4&&dy>=2&&dy<=4)}
  else if((x<8&&y<8)||(x>=n-8&&y<8)||(x<8&&y>=n-8))on=false;
  else on=rnd()>.5;
  if(on)r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 return `<svg viewBox="-1 -1 ${n+2} ${n+2}" role="img" aria-label="Kode QRIS"><rect x="-1" y="-1" width="${n+2}" height="${n+2}" fill="#fff"/><g fill="#17120E">${r}</g></svg>`;
}
function copyVA(c){try{navigator.clipboard.writeText(c).then(()=>toast('Nomor VA disalin.'),()=>toast('Salin manual: '+c))}catch(e){toast('Salin manual: '+c)}}
function showPay(id){
 load();const u=me(),o=O.find(x=>x.id===id&&u&&x.email===u.email);if(!o||!needsPay(o))return;
 const p=PAYM[o.pay],bank=p.g==='Transfer Bank',d=$('#dlg');
 d.innerHTML=`<h2>Selesaikan Pembayaran</h2><div class="mu sm">Pesanan #${o.id} · ${esc(p.n)}</div>
<div class="rw tt" style="margin:12px 0"><span>Total bayar</span><span class="pr">${rp(o.total)}</span></div>
${bank?`<div class="gl" style="margin-top:0">Nomor Virtual Account ${esc(p.n)}</div><div class="va">${o.code.replace(/(\d{4})(?=\d)/g,'$1 ')}</div><button class="b o" onclick="copyVA('${o.code}')">Salin nomor</button><p class="mu sm">Transfer lewat ATM, mobile banking, atau internet banking ke nomor VA di atas sesuai total.</p>`
:`<div class="qr">${qrSvg(o.code)}</div><p class="mu sm" style="text-align:center">Scan dengan aplikasi ${esc(p.n)} atau aplikasi bank lain, lalu bayar sesuai total.<br>Ref: ${esc(o.code)}</p>`}
<p class="mu sm">Nomor VA dan kode QR ini simulasi (data uji), tidak terhubung ke bank sungguhan. Pesanan diproses kedai setelah Anda menekan Sudah Bayar.</p>
<div class="ac" style="justify-content:flex-end"><button class="b o" onclick="$('#dlg').close()">Bayar Nanti</button><button class="b" onclick="markPaid('${o.id}')">Sudah Bayar</button></div>`;
 d.showModal();
}
function markPaid(id){load();const u=me(),o=O.find(x=>x.id===id&&u&&x.email===u.email);if(!o)return;o.paid=true;o.paidAt=new Date().toISOString();sv('kk2_orders',O);$('#dlg').close();toast('Pembayaran dicatat. Pesanan akan segera diproses.');route()}
function payBlock(){
 const p=PAYM[pay];
 const info=!p?'<div class="pi mu">Pilih metode pembayaran untuk melihat petunjuknya.</div>'
  :`<div class="pi"><strong>${esc(p.n)}</strong> · Total bayar <strong>${rp(curTot)}</strong><br>${p.g==='Transfer Bank'?`Nomor Virtual Account ${esc(p.n)} dibuat otomatis setelah pesanan dikonfirmasi.`:(p.g==='E-Wallet'||p.n==='QRIS')?'Kode QR pembayaran dibuat otomatis setelah pesanan dikonfirmasi.':esc(p.l)}</div>`;
 return PAYG.map(g=>`<div class="gl">${g[0]}</div><div class="py">${g[1].map(x=>`<label class="${pay===x[0]?'on':''}"><input type="radio" name="pm" value="${x[0]}" ${pay===x[0]?'checked':''} onchange="pickPay('${x[0]}')">${esc(x[1])}</label>`).join('')}</div>`).join('')+info;
}
function pickPay(id){pay=id;$('#pb').innerHTML=payBlock();$('#pe').textContent=''}

/* auth.js — tampilan & proses login, daftar, login admin */
const okEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const roleSeg=r=>`<div class="seg" role="group" aria-label="Masuk sebagai"><a href="login.html" class="${r==='c'?'on':''}" ${r==='c'?'aria-current="true"':''}>Pelanggan</a><a href="admin-login.html" class="${r==='a'?'on':''}" ${r==='a'?'aria-current="true"':''}>Admin</a></div>`;
function vLogin(){return `<form class="c" novalidate style="max-width:480px;margin:16px auto" onsubmit="doLogin(event)"><div class="auth-ico">${ICO.cup}</div>${roleSeg('c')}<h1 style="text-align:center">Masuk</h1><p class="mu" style="text-align:center">Masuk untuk mulai memesan kopi favoritmu.</p>
<label for="le">Email</label><input id="le" type="email" placeholder="nama@email.com" autocomplete="email">
<label for="lp">Kata sandi</label><input id="lp" type="password" placeholder="••••••••" autocomplete="current-password">
<div class="er" id="lr" role="alert"></div><button class="b w">Masuk</button>
<p class="mu sm" style="text-align:center;margin-top:16px">Belum punya akun? <a href="daftar.html" style="color:var(--br);font-weight:600">Daftar di sini</a></p></form>`}
function vDaftar(){return `<form class="c" novalidate style="max-width:480px;margin:16px auto" onsubmit="doReg(event)"><div class="auth-ico">${ICO.cup}</div><h1 style="text-align:center">Daftar Akun</h1><p class="mu" style="text-align:center">Buat akun pelanggan baru KopiKita.</p>
<label for="rn">Nama lengkap</label><input id="rn" placeholder="Nama lengkap" autocomplete="name">
<label for="re">Email</label><input id="re" type="email" placeholder="nama@email.com" autocomplete="email">
<label for="rp">Kata sandi</label><input id="rp" type="password" placeholder="8 sampai 64 karakter" autocomplete="new-password">
<div class="er" id="rr" role="alert"></div><button class="b w">Daftar</button>
<p class="mu sm" style="text-align:center;margin-top:16px">Sudah punya akun? <a href="login.html" style="color:var(--br);font-weight:600">Masuk di sini</a></p></form>`}
function vAdminLogin(){return `<form class="c" novalidate style="max-width:480px;margin:16px auto" onsubmit="doAdmin(event)"><div class="auth-ico">${ICO.cup}</div>${roleSeg('a')}<h1 style="text-align:center">Login Admin</h1><p class="mu" style="text-align:center">Khusus pengelola kedai KopiKita.</p>
<label for="le">Email admin</label><input id="le" type="email" placeholder="admin@kopikita.example" autocomplete="username">
<label for="lp">Kata sandi</label><input id="lp" type="password" placeholder="••••••••" autocomplete="current-password">
<div class="er" id="lr" role="alert"></div><button class="b w">Masuk</button>
<p class="mu sm" style="text-align:center;margin-top:16px">Akun demo: admin@kopikita.example / admin12345</p></form>`}

async function authLogin(e,p,adm){
 e=e.trim().toLowerCase();
 if(!e||!p)return 'Email dan kata sandi wajib diisi.';
 if(e.length>100||p.length>64)return 'Input melebihi panjang maksimum (email 100, kata sandi 64 karakter).';
 load();const u=U.find(x=>x.email===e);let v={ok:false};
 try{if(u)v=await verify(p,u.pass)}catch(x){return NOCRYPTO}
 if(!u||!v.ok)return 'Email atau kata sandi salah.';
 if(adm&&u.role!=='admin')return 'Akun ini bukan akun admin.';
 if(!adm&&u.role==='admin')return 'Akun admin masuk lewat halaman Login Admin.';
 if(v.legacy){try{u.pass=await hash(p);sv('kk2_users',U)}catch(x){}}
 sv('kk2_me',{email:u.email,t:Date.now()});return '';
}
async function doLogin(ev){ev.preventDefault();const r=await authLogin($('#le').value,$('#lp').value,false);
 if(r){$('#lr').textContent=r;return}toast('Berhasil masuk.');go(me().role==='admin'?'admin/menu':'menu')}
async function doAdmin(ev){ev.preventDefault();const r=await authLogin($('#le').value,$('#lp').value,true);
 if(r){$('#lr').textContent=r;return}toast('Berhasil masuk sebagai admin.');go('admin-menu.html')}
async function doReg(ev){
 ev.preventDefault();
 const n=$('#rn').value.trim(),e=$('#re').value.trim().toLowerCase(),p=$('#rp').value,er=$('#rr');
 if(n.length<2)return er.textContent='Nama lengkap wajib diisi (minimal 2 karakter).';
 if(!okEmail(e)||e.length>100)return er.textContent='Format email belum benar, contoh: nama@email.com.';
 if(p.length<8||p.length>64)return er.textContent='Kata sandi harus 8 sampai 64 karakter.';
 load();if(U.some(u=>u.email===e))return er.textContent='Email ini sudah terdaftar. Silakan masuk.';
 let ph;try{ph=await hash(p)}catch(x){return er.textContent=NOCRYPTO}
 U.push({name:n,email:e,pass:ph,role:'customer'});sv('kk2_users',U);
 sv('kk2_me',{email:e,t:Date.now()});toast('Akun berhasil dibuat. Selamat datang!');go('beranda.html');
}

/* menu-ui.js — filter, kartu menu, daftar menu & terlaris (dipakai beranda dan menu) */
function matchCat(m){
 if(!fCat)return true;
 if(fCat==='signature')return m.sub==='Signature & Kopi Susu Gula Aren';
 if(fCat==='klasik')return m.sub==='Klasik, Latte & Kreasi Espresso';
 if(fCat==='frappe')return m.sub==='Frappe Kita (Ice Blended Kopi)'||m.sub==='Frappe Kita (Ice Blended Non-Kopi)';
 if(fCat==='nonkopi')return m.grp==='Non-Kopi';
 if(fCat==='teh')return m.sub==='Teh & Milk Tea'||m.sub==='Matcha, Soda & Lainnya';
 return true;
}
function filteredMenu(){
 const q=qSearch.trim().toLowerCase(),f=favs();
 return M.filter(m=>{
  if(onlyFav&&!f.includes(m.id))return false;
  if(fGrp&&m.grp!==fGrp)return false;
  if(!matchCat(m))return false;
  if(q&&!m.name.toLowerCase().includes(q)&&!m.desc.toLowerCase().includes(q))return false;
  return true;
 });
}
function menuCard(m,f){
 return `<article class="mc">
  <button type="button" class="fav-btn ${f.includes(m.id)?'on':''}" aria-label="Favorit ${esc(m.name)}" onclick="toggleFav(${m.id},event)">${f.includes(m.id)?ICO.heartFill:ICO.heart}</button>
  <a class="mc-link" href="detail.html?id=${m.id}">${thumb(m)}<div class="mc-sub" style="margin-top:8px">${esc(m.sub||m.grp||'')}</div><h3>${esc(m.name)}</h3></a>
  ${stars(m.rating)}
  <div class="pr">${cardPriceLabel(m)}</div>
  <a class="b" href="detail.html?id=${m.id}">${ICO.cartSm} Pilih Opsi</a>
 </article>`;
}
function renderAllMenuSection(){
 const list=filteredMenu(),f=favs(),shown=list.slice(0,pageLim);
 if(!list.length)return `<div class="c em">Tidak ada menu yang cocok dengan filter saat ini.<br><br><button type="button" class="b o" onclick="qSearch='';fCat='';fGrp='';onlyFav=false;pageLim=12;route()">Tampilkan Semua Menu</button></div>`;
 return `<div class="g">${shown.map(m=>menuCard(m,f)).join('')}</div>
  ${list.length>pageLim?`<div class="more-wrap"><button type="button" class="b o pill-b" onclick="loadMore()">Lihat Lebih Banyak (${list.length-pageLim} tersisa)</button></div>`:''}`;
}
function bestSellers(){
 const cnt={};
 O.forEach(o=>o.items.forEach(i=>{cnt[i.id]=(cnt[i.id]||0)+i.qty}));
 const ranked=[...M].filter(m=>cnt[m.id]>0).sort((a,b)=>cnt[b.id]-cnt[a.id]);
 return (ranked.length?ranked:M).slice(0,5);
}
function loadMore(){pageLim+=12;const box=$('#allMenuBox');if(box)box.innerHTML=renderAllMenuSection();else route()}


/* ===== Registrasi halaman ===== */
const PAGES={};
const reg=(keys,def)=>keys.forEach(k=>PAGES[k]=def);

/* beranda.js — halaman Beranda (hero, kategori, unggulan, promo, terlaris) */
function vBeranda(){
 const sl=SLIDES[slideIdx]||SLIDES[0];
 const f=favs();
 const featured=M.filter(m=>m.grp==='Kopi').slice(0,4);

 return `
 <!-- HERO BANNER -->
 <section class="hero" aria-label="Promosi Utama">
  <div>
   <h1 class="hero-t">${esc(sl.t1)}<span>${esc(sl.t2)}</span></h1>
   <p class="hero-s">${esc(sl.sub)}</p>
   <button type="button" class="b pill-b" onclick="go('menu.html')">Pesan Sekarang →</button>
   <div class="hero-dots" role="tablist" aria-label="Slide banner">
    ${SLIDES.map((_,i)=>`<button type="button" class="${i===slideIdx?'on':''}" aria-label="Slide ${i+1}" onclick="setSlide(${i})"></button>`).join('')}
   </div>
  </div>
  <div class="hero-art">
   <svg viewBox="0 0 360 240" role="img" aria-label="Ilustrasi cangkir kopi latte dan biji kopi">
    <path d="M225 65 C255 45, 315 55, 330 95 L345 185 C315 200, 240 195, 215 170 Z" fill="#C49A6C" stroke="#8C6239" stroke-width="3"/>
    <path d="M225 65 C235 90, 215 135, 215 170" fill="none" stroke="#6E4723" stroke-width="4"/>
    <g fill="#4A2C1A">
     <ellipse cx="215" cy="175" rx="10" ry="6" transform="rotate(-20 215 175)"/>
     <ellipse cx="235" cy="182" rx="11" ry="6" transform="rotate(15 235 182)"/>
     <ellipse cx="256" cy="188" rx="10" ry="6" transform="rotate(-10 256 188)"/>
     <ellipse cx="276" cy="180" rx="10" ry="6" transform="rotate(25 276 180)"/>
     <ellipse cx="195" cy="192" rx="9" ry="5" transform="rotate(12 195 192)"/>
     <ellipse cx="95" cy="196" rx="9" ry="5" transform="rotate(-18 95 196)"/>
     <ellipse cx="76" cy="204" rx="10" ry="6" transform="rotate(22 76 204)"/>
    </g>
    <path d="M285 175 C305 155, 332 162, 338 182 C318 188, 298 185, 285 175 Z" fill="#4E7A3E"/>
    <path d="M300 186 C318 176, 338 185, 342 200 C324 202, 310 196, 300 186 Z" fill="#63964F"/>
    <ellipse cx="165" cy="186" rx="78" ry="18" fill="#8C542B"/>
    <ellipse cx="165" cy="181" rx="78" ry="16" fill="#B27242"/>
    <path d="M145 55 C138 42, 152 32, 145 18" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".75"/>
    <path d="M168 50 C161 36, 175 26, 168 12" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".75"/>
    <path d="M214 102 H228 A16 18 0 0 1 228 138 H212" fill="none" stroke="#F7EFE5" stroke-width="10" stroke-linecap="round"/>
    <path d="M112 88 H218 L210 152 A34 34 0 0 1 176 182 H154 A34 34 0 0 1 120 152 Z" fill="#FFFDF9"/>
    <ellipse cx="165" cy="88" rx="53" ry="14" fill="#C9884E"/>
    <path d="M165 82 C157 76, 149 83, 165 94 C181 83, 173 76, 165 82 Z" fill="#FFF9F0"/>
   </svg>
  </div>
 </section>

 <!-- BELANJA PER KATEGORI -->
 <div class="sec-hd"><h2>Belanja per Kategori</h2></div>
 <section class="cats" aria-label="Kategori Menu">
  ${CATS.map(c=>`<button type="button" class="cat-card ${fCat===c.id&&!onlyFav?'on':''}" onclick="pickCat('${c.id}')"><div class="cat-ico">${c.ico}</div><span>${esc(c.label)}</span></button>`).join('')}
 </section>

 <!-- MENU UNGGULAN -->
 <div class="sec-hd"><h2>Menu Unggulan</h2></div>
 <section class="g" aria-label="Menu Unggulan">${featured.map(m=>menuCard(m,f)).join('')}</section>

 <!-- BANNER PROMO -->
 <section class="promo" id="secPromo" aria-label="Banner Promo">
  <div>
   <div class="promo-k">Diskon 20%</div>
   <div class="promo-s">Untuk Semua Produk Kopi</div>
   <button type="button" class="b pill-b" onclick="pickGrp('Kopi')">Lihat Promo →</button>
  </div>
  <div class="promo-art">
   <svg viewBox="0 0 280 170" role="img" aria-label="Ilustrasi karung biji kopi">
    <path d="M135 22 C175 8, 240 20, 260 68 L272 145 C235 162, 160 158, 125 132 Z" fill="#C49A6C" stroke="#8C6239" stroke-width="3"/>
    <g fill="#3B2A20">
     <ellipse cx="122" cy="136" rx="10" ry="6" transform="rotate(-15 122 136)"/>
     <ellipse cx="144" cy="144" rx="11" ry="6" transform="rotate(18 144 144)"/>
     <ellipse cx="168" cy="148" rx="10" ry="6" transform="rotate(-8 168 148)"/>
     <ellipse cx="192" cy="142" rx="10" ry="6" transform="rotate(20 192 142)"/>
     <ellipse cx="98" cy="146" rx="9" ry="5" transform="rotate(14 98 146)"/>
     <ellipse cx="76" cy="150" rx="8" ry="5" transform="rotate(-22 76 150)"/>
    </g>
    <path d="M84 118 C102 98, 128 104, 134 124 C115 130, 96 127, 84 118 Z" fill="#4E7A3E"/>
   </svg>
  </div>
 </section>

 <!-- TERLARIS -->
 <div class="sec-hd"><h2>Terlaris</h2></div>
 <section class="best" aria-label="Menu Terlaris">
  ${bestSellers().map(m=>`<a class="bc" href="detail.html?id=${m.id}">${thumb(m)}<h3>${esc(m.name)}</h3><div class="pr">${cardPriceLabel(m)}</div>${stars(m.rating)}</a>`).join('')}
 </section>

 <!-- STRIP KEUNGGULAN -->
 <section class="trust" id="secTrust" aria-label="Keunggulan KopiKita">
  <div class="tr-i"><div class="tr-ico">${ICO.bag}</div><div><strong>Ambil di Kedai</strong><span>Pesan online, ambil tanpa antre</span></div></div>
  <div class="tr-i"><div class="tr-ico">${ICO.shield}</div><div><strong>Pembayaran Aman</strong><span>Beragam metode pembayaran</span></div></div>
  <div class="tr-i"><div class="tr-ico">${ICO.headset}</div><div><strong>Layanan Pelanggan</strong><span>Siap membantu kamu</span></div></div>
 </section>`;
}

function setSlide(i){slideIdx=i;route()}

reg(['beranda'],{key:'beranda',access:'public',view:vBeranda});

/* menu.js — halaman Menu (daftar semua menu + filter, pencarian, favorit) */
function vMenuList(){
 const catObj=CATS.find(c=>c.id===fCat);
 const allTitle=onlyFav?'Menu Favorit Kamu':(fCat&&catObj?`Daftar Menu — ${esc(catObj.label)}`:'Daftar Semua Menu');
 return `
 <!-- DAFTAR SEMUA MENU + TAB GRUP -->
 <div class="sec-hd" id="secAllMenu"><h2>${allTitle}</h2></div>
 <div class="grp-tabs" role="tablist" aria-label="Filter Kelompok Menu">
  ${[['','Semua'],['Kopi','Kopi'],['Non-Kopi','Non-Kopi']].map(([g,lbl])=>`<button type="button" class="grp-tab ${fGrp===g&&!onlyFav?'on':''}" onclick="pickGrp('${g}')">${lbl}</button>`).join('')}
 </div>
 <section id="allMenuBox">${renderAllMenuSection()}</section>`;
}

reg(['menu'],{key:'menu',access:'public',view:vMenuList,after(){document.title='Menu – KopiKita'}});

/* detail.js — halaman Detail Menu: pilihan opsi & tambah ke keranjang */
let curDetail=null,curOpt=null;
function vDetail(id){
 const m=M.find(x=>x.id===id);
 if(!m)return '<div class="em">Menu tidak ditemukan.<br><br><a class="b" href="menu.html">Kembali ke Menu</a></div>';
 curDetail=m;
 curOpt=normOpt(m,null);
 const others=M.filter(x=>x.id!==m.id).slice(0,4);
 const isNone=m.opt==='none';
 const hasChoices=!!(m.choices&&m.choices.length);
 const hasSizes=m.large!=null;
 const hideSugar=m.opt==='nosugar';
 const initPrice=calcPrice(m,curOpt);

 return `<div class="mu sm"><a href="beranda.html" style="text-decoration:none;color:var(--br);font-weight:600">Beranda</a> &rsaquo; <a href="menu.html" style="text-decoration:none">Menu</a> &rsaquo; ${esc(m.name)}</div>
<div class="dt" id="dtDetail">
 <div class="c" style="padding:18px">${thumb(m)}</div>
 <div>
  <span class="pill" style="display:inline-block;margin-bottom:10px">${esc(m.grp)} · ${esc(m.sub)}</span>
  <h1>${esc(m.name)}</h1>
  <div style="margin:6px 0">${stars(m.rating)}</div>
  <div class="pr" id="dtPrice" style="font-size:28px;margin:10px 0 12px">${rp(initPrice)}</div>
  <p class="mu">${esc(m.desc)}</p>

  ${isNone?`<div class="opt-tag" style="margin-top:10px">Kemasan ${esc(m.unit||'Botol')}</div>`:`
  <div id="optBox">
   ${hasChoices?`<div class="opt-grp">
    <div class="opt-lbl">Pilihan</div>
    <div class="opt-row" role="group" aria-label="Pilihan Varian">
     ${m.choices.map(c=>`<button type="button" class="opt-btn ${curOpt.choice===c.label?'on':''}" aria-pressed="${curOpt.choice===c.label}" onclick="setOpt('choice','${esc(c.label)}')">${esc(c.label)}</button>`).join('')}
    </div>
   </div>`:''}

   <div class="opt-grp">
    <div class="opt-lbl">Suhu</div>
    <div class="opt-row" role="group" aria-label="Suhu Minuman">
     <button type="button" class="opt-btn ${curOpt.temp==='Hot'?'on':''}" aria-pressed="${curOpt.temp==='Hot'}" ${m.temp==='ice'?'disabled aria-disabled="true"':''} onclick="setOpt('temp','Hot')">Hot</button>
     <button type="button" class="opt-btn ${curOpt.temp==='Ice'?'on':''}" aria-pressed="${curOpt.temp==='Ice'}" onclick="setOpt('temp','Ice')">Ice</button>
    </div>
   </div>

   ${hasSizes?`<div class="opt-grp">
    <div class="opt-lbl">Ukuran</div>
    <div class="opt-row" role="group" aria-label="Ukuran Minuman">
     <button type="button" class="opt-btn ${curOpt.size==='Regular'?'on':''}" aria-pressed="${curOpt.size==='Regular'}" onclick="setOpt('size','Regular')">Regular<small id="szRegPr">${rp(calcPrice(m,{...curOpt,size:'Regular'}))}</small></button>
     <button type="button" class="opt-btn ${curOpt.size==='Large'?'on':''}" aria-pressed="${curOpt.size==='Large'}" onclick="setOpt('size','Large')">Large<small id="szLrgPr">${rp(calcPrice(m,{...curOpt,size:'Large'}))}</small></button>
     <button type="button" class="opt-btn ${curOpt.size==='Jumbo'?'on':''}" aria-pressed="${curOpt.size==='Jumbo'}" ${m.jumbo?'':'disabled aria-disabled="true"'} onclick="setOpt('size','Jumbo')">Jumbo<small>${m.jumbo?rp(m.jumbo):'Belum tersedia'}</small></button>
    </div>
   </div>`:`<div style="margin-top:12px"><span class="opt-tag">All Size</span></div>`}

   ${hideSugar?'':`<div class="opt-grp">
    <div class="opt-lbl">Tingkat gula</div>
    <div class="opt-row" role="group" aria-label="Tingkat Gula">
     ${['Normal Sugar','Less Sugar','No Sugar'].map(s=>`<button type="button" class="opt-btn ${curOpt.sugar===s?'on':''}" aria-pressed="${curOpt.sugar===s}" onclick="setOpt('sugar','${s}')">${s}</button>`).join('')}
    </div>
   </div>`}

   <div class="opt-grp">
    <div class="opt-lbl ${curOpt.temp!=='Ice'?'dis':''}" id="iceLbl">Tingkat es ${curOpt.temp!=='Ice'?'<span class="opt-note">(Hanya untuk minuman dingin)</span>':''}</div>
    <div class="opt-row" role="group" aria-label="Tingkat Es">
     ${['Normal Ice','Less Ice','No Ice'].map(ic=>{
      const dis=curOpt.temp!=='Ice';
      const on=!dis&&curOpt.ice===ic;
      return `<button type="button" class="opt-btn ice-btn ${on?'on':''}" aria-pressed="${on}" ${dis?'disabled aria-disabled="true"':''} onclick="setOpt('ice','${ic}')">${ic}</button>`;
     }).join('')}
    </div>
   </div>
  </div>`}

  <div class="sum-live" id="sumLive">${esc(m.name)}${fmtOpt(curOpt,m)?' · '+esc(fmtOpt(curOpt,m)):''} — <span class="pr">${rp(initPrice)}</span></div>

  <label for="q" style="margin-top:18px">Jumlah</label>
  <div class="q"><button type="button" aria-label="Kurangi" onclick="step(-1)">−</button><input id="q" value="1" inputmode="numeric" autocomplete="off"><button type="button" aria-label="Tambah" onclick="step(1)">+</button></div>
  <div class="er" id="qe" role="alert"></div>
  <div class="ac"><button class="b" onclick="addCart(${m.id})">${ICO.cartSm} Tambah ke Keranjang</button><a class="b o" href="menu.html">Kembali ke Menu</a></div>
 </div>
</div>
${others.length?`<div class="sec-hd"><h2>Menu Lainnya</h2></div><section class="g">${others.map(x=>`<article class="mc"><a class="mc-link" href="detail.html?id=${x.id}">${thumb(x)}<div class="mc-sub" style="margin-top:8px">${esc(x.sub)}</div><h3>${esc(x.name)}</h3></a>${stars(x.rating)}<div class="pr">${cardPriceLabel(x)}</div><a class="b" href="detail.html?id=${x.id}">${ICO.cartSm} Pilih Opsi</a></article>`).join('')}</section>`:''}`;
}

function setOpt(k,v){
 const m=curDetail;if(!m||!curOpt)return;
 if(k==='temp'){
  if(v==='Hot'&&m.temp==='ice')return;
  curOpt.temp=v;
  if(v==='Hot')curOpt.ice='';
  else if(!curOpt.ice)curOpt.ice='Normal Ice';
 }else if(k==='size'){
  if(v==='Jumbo'&&!m.jumbo)return;
  curOpt.size=v;
 }else if(k==='sugar'){
  curOpt.sugar=v;
 }else if(k==='ice'){
  if(curOpt.temp!=='Ice')return;
  curOpt.ice=v;
 }else if(k==='choice'){
  curOpt.choice=v;
 }
 refreshOptUI();
}
function refreshOptUI(){
 const m=curDetail,o=curOpt;if(!m||!o)return;
 const box=$('#optBox');
 if(box){
  box.querySelectorAll('.opt-btn').forEach(btn=>{
   const oc=btn.getAttribute('onclick')||'';
   const match=oc.match(/setOpt\('([^']+)','([^']+)'\)/);
   if(!match)return;
   const [,bk,bv]=match;
   let active=false;
   if(bk==='ice'){
    const dis=o.temp!=='Ice';
    btn.disabled=dis;
    btn.setAttribute('aria-disabled',dis?'true':'false');
    active=!dis&&o.ice===bv;
   }else{
    active=o[bk]===bv;
   }
   btn.classList.toggle('on',active);
   btn.setAttribute('aria-pressed',active?'true':'false');
  });
  const il=$('#iceLbl');
  if(il){
   const dis=o.temp!=='Ice';
   il.classList.toggle('dis',dis);
   il.innerHTML=dis?'Tingkat es <span class="opt-note">(Hanya untuk minuman dingin)</span>':'Tingkat es';
  }
  const sr=$('#szRegPr'),sl=$('#szLrgPr');
  if(sr)sr.textContent=rp(calcPrice(m,{...o,size:'Regular'}));
  if(sl)sl.textContent=rp(calcPrice(m,{...o,size:'Large'}));
 }
 const pr=calcPrice(m,o);
 const dp=$('#dtPrice');if(dp)dp.textContent=rp(pr);
 const sm=$('#sumLive');if(sm)sm.innerHTML=`${esc(m.name)}${fmtOpt(o,m)?' · '+esc(fmtOpt(o,m)):''} — <span class="pr">${rp(pr)}</span>`;
}
function step(d){const i=$('#q'),v=/^\d+$/.test(i.value.trim())?+i.value:1;i.value=Math.min(99,Math.max(1,v+d))}

/* ---------- RF-04, RF-05, RF-06: Keranjang ---------- */
function addCart(id){
 const u=me();
 if(!u){toast('Masuk dulu untuk memesan.');return go('login.html')}
 if(u.role==='admin'){$('#qe').textContent='Akun admin tidak dapat membuat pesanan.';return}
 const v=$('#q').value.trim();
 if(!/^\d+$/.test(v)||+v<1||+v>99){$('#qe').textContent='Jumlah harus bilangan bulat 1 sampai 99.';return}
 load();const m=M.find(x=>x.id===id);if(!m)return;
 const opt=m.opt==='none'?null:normOpt(m,curOpt);
 const key=optKey(opt);
 const c=cart(),x=c.find(i=>i.id===id&&optKey(i.opt)===key);
 if(x){if(x.qty+ +v>99){$('#qe').textContent='Maksimal 99 per baris di keranjang.';return}x.qty+=+v}
 else c.push({id,qty:+v,opt});
 setCart(c);$('#qe').textContent='';toast('Ditambahkan ke keranjang.');route();
}

const DETAIL_ID=+new URLSearchParams(location.search).get('id');
reg(['detail'],{key:'detail',access:'public',view:()=>vDetail(DETAIL_ID),after(){
 window.scrollTo({top:0,behavior:'instant'});
 if(curDetail)document.title=curDetail.name+' – KopiKita';
 const optTarget=$('#optBox')||$('#dtDetail');
 if(optTarget&&innerWidth<=760){
  setTimeout(()=>optTarget.scrollIntoView({behavior:'smooth',block:'nearest'}),40);
 }
}});

/* keranjang.js — halaman Keranjang & konfirmasi pesanan */
function chg(key,d){load();const c=cart(),x=c.find(i=>i.id+'::'+optKey(i.opt)===key);if(!x)return;x.qty=Math.min(99,Math.max(1,x.qty+d));setCart(c);route()}
function rm(key){load();setCart(cart().filter(i=>i.id+'::'+optKey(i.opt)!==key));route()}
function vCart(){
 const rows=cart().map(c=>{
  const m=M.find(x=>x.id===c.id);
  const o=m.opt==='none'?null:normOpt(m,c.opt);
  const unit=calcPrice(m,o);
  const rkey=c.id+'::'+optKey(c.opt);
  return {c,m,o,unit,rkey};
 });
 if(!rows.length)return '<h1>Keranjang &amp; Ringkasan Pesanan</h1><div class="c em" style="margin-top:18px">Keranjangmu masih kosong.<br><br><a class="b" href="menu.html">Lihat Menu</a></div>';
 const tot=rows.reduce((a,r)=>a+r.unit*r.c.qty,0),qty=rows.reduce((a,r)=>a+r.c.qty,0);
 return `<h1>Keranjang &amp; Ringkasan Pesanan</h1><p class="mu">Periksa kembali pesananmu sebelum dikonfirmasi.</p>
<div class="sd" style="margin-top:20px"><div class="tw"><table class="t"><tr><th>Produk</th><th>Harga</th><th>Jumlah</th><th>Subtotal</th><th></th></tr>
${rows.map(({c,m,o,unit,rkey})=>{
 const opTxt=fmtOpt(o,m);
 return `<tr><td><strong>${esc(m.name)}</strong>${opTxt?`<div><span class="opt-tag">${esc(opTxt)}</span></div>`:''}</td><td>${rp(unit)}</td><td><div class="q"><button aria-label="Kurangi ${esc(m.name)}" onclick="chg('${esc(rkey)}',-1)">−</button><input value="${c.qty}" readonly aria-label="Jumlah ${esc(m.name)}"><button aria-label="Tambah ${esc(m.name)}" onclick="chg('${esc(rkey)}',1)">+</button></div></td><td>${rp(unit*c.qty)}</td><td><button class="b d" style="padding:6px 14px" onclick="rm('${esc(rkey)}')">Hapus</button></td></tr>`;
}).join('')}</table></div>
<div class="c"><h2>Ringkasan Pesanan</h2><div class="rw"><span>Jumlah item</span><strong>${qty}</strong></div><div class="rw"><span>Subtotal</span><strong>${rp(tot)}</strong></div>
<div class="rw tt"><span>Total</span><span class="pr">${rp(tot)}</span></div>
<h3 style="font-size:16px;margin-top:6px">Metode Pembayaran</h3><div id="pb">${(curTot=tot,payBlock())}</div>
<div class="er" id="pe" role="alert"></div><button class="b w" onclick="confirmOrder(this)">Konfirmasi Pesanan</button></div></div>`;
}

/* ---------- RF-07: Konfirmasi pesanan ---------- */
function confirmOrder(b){
 if(busy)return;if(!PAYM[pay]){$('#pe').textContent='Pilih metode pembayaran terlebih dahulu.';return}busy=true;b.disabled=true;
 load();const u=me(),items=cart().map(c=>{
  const m=M.find(y=>y.id===c.id);
  const o=m.opt==='none'?null:normOpt(m,c.opt);
  const unit=calcPrice(m,o);
  return{id:m.id,name:m.name,price:unit,qty:c.qty,opt:o};
 });
 if(!items.length){busy=false;return go('beranda.html')}
 const n=ld('kk2_seq',0)+1;sv('kk2_seq',n);const id='KK-'+String(n).padStart(4,'0');
 O.unshift({id,email:u.email,name:u.name,items,total:items.reduce((a,i)=>a+i.price*i.qty,0),pay,code:mkCode(pay),paid:false,status:0,at:new Date().toISOString()});
 sv('kk2_orders',O);setCart([]);pay='';busy=false;toast('Pesanan #'+id+' berhasil dikonfirmasi.');go('pesanan.html?bayar='+encodeURIComponent(id));
}

reg(['keranjang'],{key:'keranjang',access:'auth',view:vCart});

/* pesanan.js — halaman Status Pesanan (pesanan.html) dan Riwayat (riwayat.html) */
function vStatus(withActive){
 const mine=O.filter(o=>o.email===me().email),act=mine.filter(o=>o.status<2);
 const stp=s=>`<div class="stp">${[0,1,2].map(i=>(i?`<i class="${s>=i?'on':''}"></i>`:'')+`<b class="${s>=i?'on':''}">${i+1}</b>`).join('')}</div><div class="stl">${ST.map(x=>`<span>${x}</span>`).join('')}</div>`;
 const hist=mine.length?`<div class="tw"><table class="t"><tr><th>No. Pesanan</th><th>Tanggal</th><th>Item</th><th>Pembayaran</th><th>Total</th><th>Status</th></tr>${mine.map(o=>`<tr><td><strong>#${o.id}</strong></td><td>${tgl(o.at)}</td><td>${o.items.reduce((a,i)=>a+i.qty,0)}<div class="mu sm">${lines(o)}</div></td><td>${esc(payN(o))}<div class="mu sm">${payState(o)}</div></td><td>${rp(o.total)}</td><td>${bd(o.status)}</td></tr>`).join('')}</table></div>`:'<div class="c em">Belum ada pesanan.<br><br><a class="b" href="menu.html">Lihat Menu</a></div>';
 if(!withActive)return `<h1>Riwayat Pesanan</h1><p class="mu">Daftar pesanan yang pernah kamu buat.</p><div style="margin-top:20px">${hist}</div>`;
 return `<h1>Status Pesanan</h1><p class="mu">Pantau perkembangan pesananmu.</p><div style="margin-top:20px">
${act.length?act.map(o=>`<div class="c" style="margin-bottom:16px"><div class="rw"><h3>Pesanan #${o.id}</h3>${bd(o.status)}</div><div class="mu sm">${lines(o)} · Total ${rp(o.total)}</div><div class="mu sm">Pembayaran: ${esc(payN(o))} · ${payState(o)}</div>${needsPay(o)?`<div style="margin-top:12px"><div class="mu sm" style="margin-bottom:8px">Pesanan diproses setelah pembayaran dilakukan.</div><button class="b" onclick="showPay('${o.id}')">Bayar Sekarang</button></div>`:''}${stp(o.status)}</div>`).join(''):'<div class="c mu" style="margin-bottom:16px">Tidak ada pesanan yang sedang berjalan.</div>'}
<h2 style="margin-top:28px">Riwayat Pesanan</h2>${hist}</div>`;
}

const IS_STATUS=document.body.dataset.page==='pesanan';
let payShown=false;
reg(['pesanan', 'riwayat'],{key:IS_STATUS?'pesanan':'riwayat',access:'auth',view:()=>vStatus(IS_STATUS),after(){
 /* Setelah konfirmasi pesanan, keranjang mengarah ke pesanan.html?bayar=ID untuk membuka dialog pembayaran */
 const id=QS.get('bayar');
 if(IS_STATUS&&id&&!payShown){payShown=true;history.replaceState(null,'','pesanan.html');showPay(id)}
}});

/* admin-menu.js — Admin: kelola data menu (tambah, ubah, hapus) */
function aMenu(){
 const e=ed?M.find(m=>m.id===ed):null;
 const subOpts=SUBS.map(s=>`<option value="${esc(s)}" ${e&&e.sub===s?'selected':''}>${esc(s)}</option>`).join('');
 return `<div class="hd"><div><h1>Kelola Data Menu</h1><p class="mu">Tambah, ubah, atau hapus produk kedai (${M.length} item).</p></div><button class="b" onclick="ed=null;pimg=null;route();$('#mn').focus()">+ Tambah Menu</button></div>
<div class="sd"><div class="tw"><table class="t"><tr><th>Nama</th><th>Kelompok / Sub</th><th>Harga (Reg / Lrg)</th><th>Aksi</th></tr>
${M.map(m=>`<tr><td><strong>${esc(m.name)}</strong><div class="mu sm">${esc(m.desc)}</div></td><td><strong>${esc(m.grp)}</strong><div class="mu sm">${esc(m.sub)}</div></td><td>${rp(m.price)}${m.priceMax?'–'+rp(m.priceMax):''}${m.large?' / '+rp(m.large):' (All Size)'}${m.jumbo?'<div class="mu sm">Jumbo: '+rp(m.jumbo)+'</div>':''}</td><td><div class="ac"><button class="b o" style="padding:6px 14px" onclick="ed=${m.id};pimg=null;route()">Ubah</button><button class="b d" style="padding:6px 14px" onclick="delMenu(${m.id})">Hapus</button></div></td></tr>`).join('')||'<tr><td colspan="4" class="em">Belum ada menu.</td></tr>'}</table></div>
<div class="c"><h2>${e?'Ubah Menu':'Form Menu'}</h2>
<label for="mn" style="margin-top:0">Nama produk</label><input id="mn" maxlength="60" placeholder="Nama produk" value="${e?esc(e.name):''}">
<label for="mg">Kelompok</label><select id="mg"><option value="Kopi" ${!e||e.grp==='Kopi'?'selected':''}>Kopi</option><option value="Non-Kopi" ${e&&e.grp==='Non-Kopi'?'selected':''}>Non-Kopi</option></select>
<label for="ms">Subkategori</label><select id="ms">${subOpts}</select>
<label for="md">Deskripsi</label><textarea id="md" rows="2" maxlength="180" placeholder="Deskripsi singkat">${e?esc(e.desc):''}</textarea>
<label for="mp">Harga Regular (Rp)</label><input id="mp" type="number" min="1000" step="500" placeholder="0" value="${e?e.price:''}">
<label for="mpx">Harga Batas Atas Rentang (opsional)</label><input id="mpx" type="number" min="1000" step="500" placeholder="Kosongkan jika harga tetap" value="${e&&e.priceMax?e.priceMax:''}">
<label for="mlg">Harga Large (kosongkan jika All Size)</label><input id="mlg" type="number" min="1000" step="500" placeholder="All Size" value="${e&&e.large!=null?e.large:''}">
<label for="mjb">Harga Jumbo (opsional)</label><input id="mjb" type="number" min="1000" step="500" placeholder="Belum tersedia" value="${e&&e.jumbo!=null?e.jumbo:''}">
<label for="mt">Suhu tersedia</label><select id="mt"><option value="both" ${!e||e.temp==='both'?'selected':''}>Hot &amp; Ice</option><option value="ice" ${e&&e.temp==='ice'?'selected':''}>Ice saja</option></select>
<label for="mo">Opsi penyajian</label><select id="mo"><option value="std" ${!e||e.opt==='std'?'selected':''}>Standar (Suhu, Ukuran, Gula, Es)</option><option value="nosugar" ${e&&e.opt==='nosugar'?'selected':''}>Tanpa grup gula</option><option value="none" ${e&&e.opt==='none'?'selected':''}>Tanpa opsi (Air Mineral / Botol)</option></select>
<label for="mi">Gambar produk</label><input id="mi" type="file" accept="image/*" onchange="pickImg(this)">
<div class="er" id="fe" role="alert"></div><div class="ac"><button class="b" onclick="saveMenu()">Simpan</button><button class="b o" onclick="ed=null;pimg=null;route()">Batal</button></div></div></div>`;
}
function pickImg(inp){
 const f=inp.files[0];if(!f)return;
 if(!f.type.startsWith('image/')){$('#fe').textContent='Berkas harus berupa gambar.';inp.value='';return}
 const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);pimg=c.toDataURL('image/jpeg',.8);$('#fe').textContent=''};im.onerror=()=>{$('#fe').textContent='Gambar tidak dapat dibaca.'};im.src=r.result};r.readAsDataURL(f);
}
function saveMenu(){
 if(!isAdm())return go('admin-login.html');
 const n=$('#mn').value.trim(),grp=$('#mg').value,sub=$('#ms').value,d=$('#md').value.trim();
 const p=Number($('#mp').value);
 const pxRaw=$('#mpx').value.trim(),px=pxRaw===''?null:Number(pxRaw);
 const lgRaw=$('#mlg').value.trim(),lg=lgRaw===''?null:Number(lgRaw);
 const jbRaw=$('#mjb').value.trim(),jb=jbRaw===''?null:Number(jbRaw);
 const temp=$('#mt').value,opt=$('#mo').value,er=$('#fe');
 if(n.length<2)return er.textContent='Nama produk minimal 2 karakter.';
 if(!d)return er.textContent='Deskripsi wajib diisi.';
 if(!Number.isInteger(p)||p<1000)return er.textContent='Harga Regular harus bilangan bulat, minimal Rp1.000.';
 if(px!==null&&(!Number.isInteger(px)||px<p))return er.textContent='Harga batas atas harus bilangan bulat ≥ harga Regular.';
 if(lg!==null&&(!Number.isInteger(lg)||lg<1000))return er.textContent='Harga Large harus bilangan bulat, minimal Rp1.000.';
 if(jb!==null&&(!Number.isInteger(jb)||jb<1000))return er.textContent='Harga Jumbo harus bilangan bulat, minimal Rp1.000.';
 load();
 if(ed){
  const m=M.find(x=>x.id===ed);
  Object.assign(m,{name:n,grp,sub,desc:d,price:p,priceMax:px,large:lg,jumbo:jb,temp,opt});
  if(pimg)m.img=pimg;
  toast('Menu diperbarui.');
 }else{
  M.push({id:Math.max(0,...M.map(m=>m.id))+1,name:n,grp,sub,desc:d,price:p,priceMax:px,large:lg,jumbo:jb,temp,opt,rating:4.8,img:pimg||''});
  toast('Menu ditambahkan.');
 }
 sv('kk3_menu',M);ed=null;pimg=null;route();
}
function delMenu(id){
 if(!isAdm())return go('admin-login.html');
 const m=M.find(x=>x.id===id);if(!m)return;
 const d=$('#dlg');
 d.innerHTML=`<h2>Hapus Menu?</h2><p class="mu">Menu <strong>${esc(m.name)}</strong> akan dihapus permanen dari daftar.</p><div class="ac" style="justify-content:flex-end"><button class="b o" onclick="$('#dlg').close()">Batal</button><button class="b d" onclick="$('#dlg').close();execDelMenu(${id})">Ya, Hapus</button></div>`;
 d.showModal();
}
function execDelMenu(id){
 if(!isAdm())return go('admin-login.html');
 load();M=M.filter(x=>x.id!==id);sv('kk3_menu',M);toast('Menu dihapus.');route();
}

reg(['admin-menu'],{key:'admin-menu',access:'admin',view:aMenu});

/* admin-pesanan.js — Admin: kelola pesanan & ubah status */
function aOrders(){
 if(!O.some(o=>o.id===sel))sel=O.length?O[0].id:null;
 const o=O.find(x=>x.id===sel);
 return `<h1>Kelola Pesanan</h1><p class="mu">Lihat pesanan masuk dan perbarui statusnya.</p>
<div class="stt">${[['Menunggu',O.filter(x=>x.status===0).length],['Diproses',O.filter(x=>x.status===1).length],['Selesai',O.filter(x=>x.status===2).length],['Belum dibayar',O.filter(needsPay).length]].map(a=>`<div><b>${a[1]}</b>${a[0]}</div>`).join('')}</div>
${O.length?`<div class="sd" style="margin-top:20px"><div class="tw"><table class="t"><tr><th>No.</th><th>Pelanggan</th><th>Total</th><th>Status</th></tr>
${O.map(x=>`<tr class="ck ${x.id===sel?'sel':''}" tabindex="0" onclick="sel='${x.id}';route();if(innerWidth<=980)setTimeout(()=>$('#ordDet')?.scrollIntoView({behavior:'smooth',block:'nearest'}),50)" onkeydown="if(event.key==='Enter'){sel='${x.id}';route()}"><td><strong>#${x.id}</strong></td><td>${esc(x.name)}<div class="mu sm">${esc(x.email)}</div></td><td>${rp(x.total)}</td><td>${bd(x.status)}</td></tr>`).join('')}</table></div>
<div class="c" id="ordDet"><h2>Detail #${o.id}</h2><div class="mu sm" style="margin-bottom:8px">Pelanggan: ${esc(o.name)} (${esc(o.email)}) · ${tgl(o.at)} · Bayar: ${esc(payN(o))} (${payState(o)})${o.code&&o.pay!=='tunai'?' · Ref: '+esc(o.code):''}</div>
${o.items.map(i=>{
 const m=M.find(x=>x.id===i.id);
 const op=i.opt?fmtOpt(i.opt,m):fmtOpt(normOpt(m,null),m);
 return `<div style="margin-bottom:4px">${i.qty}× <strong>${esc(i.name)}</strong> — ${rp(i.price*i.qty)}${op?`<div class="mu sm" style="padding-left:14px">• ${esc(op)}</div>`:''}</div>`;
}).join('')}<div style="margin-top:8px"><strong>Total: ${rp(o.total)}</strong></div>
<label for="st">Ubah status</label><select id="st">${ST.map((s,i)=>`<option value="${i}" ${o.status===i?'selected':''}>${s}</option>`).join('')}</select>
<div class="er" id="se" role="alert"></div><button class="b" onclick="saveStatus()">Simpan Status</button></div></div>`:'<div class="em">Belum ada pesanan masuk.</div>'}`;
}
function saveStatus(){
 if(!isAdm())return go('admin-login.html');
 load();const o=O.find(x=>x.id===sel);if(!o)return;const v=+$('#st').value,er=$('#se');
 if(v===o.status)return er.textContent='Status tidak berubah.';
 if(v===1&&needsPay(o))return er.textContent='Pesanan belum dibayar. Pelanggan harus menekan Sudah Bayar terlebih dahulu.';
 if(v!==o.status+1)return er.textContent='Perubahan tidak valid. Urutan yang diizinkan: Menunggu → Diproses → Selesai.';
 o.status=v;sv('kk2_orders',O);toast('Status #'+o.id+': '+ST[v]);route();
}

reg(['admin-pesanan'],{key:'admin-pesanan',access:'admin',view:aOrders});

/* login.js — halaman Masuk pelanggan */
reg(['login'],{key:'login',access:'guest',view:vLogin});

/* daftar.js — halaman Daftar Akun */
reg(['daftar'],{key:'daftar',access:'guest',view:vDaftar});

/* admin-login.js — halaman Login Admin */
reg(['admin-login'],{key:'admin-login',access:'adminLogin',view:vAdminLogin});


/* ===== Jalankan halaman aktif ===== */
PAGE=PAGES[document.body.dataset.page];
init();

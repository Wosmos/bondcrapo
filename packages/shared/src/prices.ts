/**
 * Catalogue of the essential-item prices the Pakistan Bureau of Statistics (PBS) publishes in its
 * weekly Sensitive Price Indicator (SPI) report: 51 items in 17 cities. Prices themselves live in
 * the database; this file only names things. Urdu labels are drafts to be checked by a native reader.
 */

export const PRICE_CATEGORIES = ["staples", "dairy-meat", "produce", "kitchen", "eating-out", "energy", "household", "clothing"] as const;
export type PriceCategory = (typeof PRICE_CATEGORIES)[number];

export interface PriceCity {
  /** PBS city number in the SPI report (01 to 17). */
  pbsCode: number;
  slug: string;
  en: string;
  ur: string;
  province: "ICT" | "Punjab" | "Sindh" | "KP" | "Balochistan";
}

/** The national average row of the SPI report, stored like a city. */
export const NATIONAL = "pakistan";

export const PRICE_CITIES: readonly PriceCity[] = [
  { pbsCode: 1, slug: "islamabad", en: "Islamabad", ur: "اسلام آباد", province: "ICT" },
  { pbsCode: 2, slug: "rawalpindi", en: "Rawalpindi", ur: "راولپنڈی", province: "Punjab" },
  { pbsCode: 3, slug: "gujranwala", en: "Gujranwala", ur: "گوجرانوالہ", province: "Punjab" },
  { pbsCode: 4, slug: "sialkot", en: "Sialkot", ur: "سیالکوٹ", province: "Punjab" },
  { pbsCode: 5, slug: "lahore", en: "Lahore", ur: "لاہور", province: "Punjab" },
  { pbsCode: 6, slug: "faisalabad", en: "Faisalabad", ur: "فیصل آباد", province: "Punjab" },
  { pbsCode: 7, slug: "sargodha", en: "Sargodha", ur: "سرگودھا", province: "Punjab" },
  { pbsCode: 8, slug: "multan", en: "Multan", ur: "ملتان", province: "Punjab" },
  { pbsCode: 9, slug: "bahawalpur", en: "Bahawalpur", ur: "بہاولپور", province: "Punjab" },
  { pbsCode: 10, slug: "karachi", en: "Karachi", ur: "کراچی", province: "Sindh" },
  { pbsCode: 11, slug: "hyderabad", en: "Hyderabad", ur: "حیدرآباد", province: "Sindh" },
  { pbsCode: 12, slug: "sukkur", en: "Sukkur", ur: "سکھر", province: "Sindh" },
  { pbsCode: 13, slug: "larkana", en: "Larkana", ur: "لاڑکانہ", province: "Sindh" },
  { pbsCode: 14, slug: "peshawar", en: "Peshawar", ur: "پشاور", province: "KP" },
  { pbsCode: 15, slug: "bannu", en: "Bannu", ur: "بنوں", province: "KP" },
  { pbsCode: 16, slug: "quetta", en: "Quetta", ur: "کوئٹہ", province: "Balochistan" },
  { pbsCode: 17, slug: "khuzdar", en: "Khuzdar", ur: "خضدار", province: "Balochistan" },
];

export interface PriceItem {
  /** Item number in the SPI report (1 to 51). */
  spiNo: number;
  slug: string;
  category: PriceCategory;
  /** The description exactly as PBS prints it; ingest rejects a file whose rows no longer match. */
  pbsName: string;
  /** Other labels PBS has used for the same item in some weeks. */
  pbsAliases?: readonly string[];
  en: string;
  ur: string;
  unitEn: string;
  unitUr: string;
}

const item = (
  spiNo: number,
  slug: string,
  category: PriceCategory,
  pbsName: string,
  en: string,
  ur: string,
  unitEn: string,
  unitUr: string,
): PriceItem => ({ spiNo, slug, category, pbsName, en, ur, unitEn, unitUr });

export const PRICE_ITEMS: readonly PriceItem[] = [
  item(1, "wheat-flour", "staples", "Wheat Flour Bag", "Wheat flour (atta)", "آٹا", "20 kg bag", "20 کلو تھیلا"),
  item(2, "rice-basmati-broken", "staples", "Rice Basmati Broken (Average Quality)", "Basmati rice, broken", "باسمتی چاول (ٹوٹا)", "1 kg", "1 کلو"),
  item(3, "rice-irri", "staples", "Rice IRRI-6/9 (Sindh/Punjab)", "IRRI rice", "اری چاول", "1 kg", "1 کلو"),
  item(4, "bread", "staples", "Bread plain (Small Size)", "Bread, small loaf", "ڈبل روٹی (چھوٹی)", "each", "فی عدد"),
  item(5, "beef", "dairy-meat", "Beef with Bone (Average Quality)", "Beef with bone", "گائے کا گوشت (ہڈی والا)", "1 kg", "1 کلو"),
  item(6, "mutton", "dairy-meat", "Mutton (Average Quality)", "Mutton", "بکرے کا گوشت", "1 kg", "1 کلو"),
  item(7, "chicken-live", "dairy-meat", "Chicken Farm Broiler (Live)", "Chicken, live broiler", "برائلر مرغی (زندہ)", "1 kg", "1 کلو"),
  item(8, "milk", "dairy-meat", "Milk fresh (Un-boiled)", "Fresh milk", "تازہ دودھ", "1 litre", "1 لیٹر"),
  item(9, "curd", "dairy-meat", "Curd (Dahi) Loose", "Yoghurt (dahi)", "دہی", "1 kg", "1 کلو"),
  item(10, "powdered-milk", "dairy-meat", "Powdered Milk NIDO 390 gm Polybag", "Powdered milk, Nido 390 g", "خشک دودھ نیڈو 390 گرام", "each", "فی پیکٹ"),
  item(11, "eggs", "dairy-meat", "Eggs Hen (Farm)", "Eggs, farm", "انڈے (فارمی)", "1 dozen", "1 درجن"),
  item(12, "mustard-oil", "kitchen", "Mustard Oil (Average Quality)", "Mustard oil", "سرسوں کا تیل", "1 kg", "1 کلو"),
  item(13, "cooking-oil-5l", "kitchen", "Cooking Oil DALDA or Other Similar Brand (SN), 5 Litre Tin", "Cooking oil, 5 litre tin", "کوکنگ آئل 5 لیٹر ڈبہ", "each", "فی ڈبہ"),
  item(14, "ghee-2-5kg", "kitchen", "Vegetable Ghee DALDA/HABIB 2.5 kg Tin", "Ghee, 2.5 kg tin", "بناسپتی گھی 2.5 کلو ڈبہ", "each", "فی ڈبہ"),
  item(15, "ghee-1kg", "kitchen", "Vegetable Ghee DALDA/HABIB or Other superior Quality 1 kg Pouch", "Ghee, 1 kg pouch", "بناسپتی گھی 1 کلو پاؤچ", "each", "فی پاؤچ"),
  item(16, "bananas", "produce", "Bananas (Kela) Local", "Bananas", "کیلے", "1 dozen", "1 درجن"),
  item(17, "daal-masoor", "staples", "Pulse Masoor (Washed)", "Masoor daal", "دال مسور", "1 kg", "1 کلو"),
  item(18, "daal-moong", "staples", "Pulse Moong (Washed)", "Moong daal", "دال مونگ", "1 kg", "1 کلو"),
  item(19, "daal-mash", "staples", "Pulse Mash (Washed)", "Mash daal", "دال ماش", "1 kg", "1 کلو"),
  item(20, "daal-chana", "staples", "Pulse Gram", "Chana daal", "دال چنا", "1 kg", "1 کلو"),
  item(21, "potatoes", "produce", "Potatoes", "Potatoes", "آلو", "1 kg", "1 کلو"),
  item(22, "onions", "produce", "Onions", "Onions", "پیاز", "1 kg", "1 کلو"),
  item(23, "tomatoes", "produce", "Tomatoes", "Tomatoes", "ٹماٹر", "1 kg", "1 کلو"),
  item(24, "sugar", "kitchen", "Sugar Refined", "Sugar", "چینی", "1 kg", "1 کلو"),
  item(25, "gur", "kitchen", "Gur (Average Quality)", "Gur (jaggery)", "گڑ", "1 kg", "1 کلو"),
  item(26, "salt", "kitchen", "Salt Powdered (NATIONAL/SHAN) 800 gm Packet", "Salt, 800 g pack", "نمک 800 گرام پیکٹ", "each", "فی پیکٹ"),
  item(27, "chilli-powder", "kitchen", "Chilies Powder NATIONAL 200 gm Packet", "Chilli powder, 200 g pack", "لال مرچ پاؤڈر 200 گرام", "each", "فی پیکٹ"),
  item(28, "garlic", "produce", "Garlic (Lehsun)", "Garlic", "لہسن", "1 kg", "1 کلو"),
  item(29, "tea-leaves", "kitchen", "Tea Lipton Yellow Label 190 gm Packet", "Tea leaves, Lipton 190 g", "چائے کی پتی لپٹن 190 گرام", "each", "فی پیکٹ"),
  item(30, "cooked-beef", "eating-out", "Cooked Beef at Average Hotel", "Cooked beef, hotel plate", "ہوٹل پر پکا گوشت", "per plate", "فی پلیٹ"),
  item(31, "cooked-daal", "eating-out", "Cooked Daal at Average Hotel", "Cooked daal, hotel plate", "ہوٹل پر پکی دال", "per plate", "فی پلیٹ"),
  item(32, "tea-cup", "eating-out", "Tea Prepared Ordinary", "Tea, one cup", "چائے (ایک کپ)", "per cup", "فی کپ"),
  item(33, "cigarettes", "household", "Cigarettes Capstan 20'S Packet", "Cigarettes, Capstan 20", "سگریٹ کیپسٹن 20", "each", "فی پیکٹ"),
  item(34, "long-cloth", "clothing", "Long Cloth 57\" Gul Ahmed/Al Karam", "Long cloth 57\"", "لٹھا 57 انچ", "1 metre", "1 میٹر"),
  item(35, "shirting", "clothing", "Shirting (Average Quality)", "Shirting cloth", "شرٹنگ کپڑا", "1 metre", "1 میٹر"),
  item(36, "lawn", "clothing", "Lawn Printed Gul Ahmed/Al Karam", "Printed lawn", "پرنٹڈ لان", "1 metre", "1 میٹر"),
  item(37, "georgette", "clothing", "Georgette (Average Quality)", "Georgette", "جارجٹ", "1 metre", "1 میٹر"),
  item(38, "gents-sandal", "clothing", "Gents Sandal Bata", "Men's sandal, Bata", "مردانہ سینڈل باٹا", "pair", "جوڑا"),
  item(39, "gents-chappal", "clothing", "Gents Sponge Chappal Bata", "Men's sponge chappal, Bata", "مردانہ ہوائی چپل باٹا", "pair", "جوڑا"),
  item(40, "ladies-sandal", "clothing", "Ladies Sandal Bata", "Women's sandal, Bata", "زنانہ سینڈل باٹا", "pair", "جوڑا"),
  item(41, "electricity-q1", "energy", "Electricity Charges for Q1*", "Electricity, lowest-use households", "بجلی (کم استعمال والے گھر)", "per unit", "فی یونٹ"),
  { ...item(42, "gas-q1", "energy", "Gas Charges for Q1", "Gas, lowest-use households", "گیس (کم استعمال والے گھر)", "per MMBTU", "فی ایم ایم بی ٹی یو"), pbsAliases: ["Gas Charges upto 3.3719 MMBTU"] },
  item(43, "firewood", "energy", "Firewood Whole", "Firewood", "لکڑی (ایندھن)", "40 kg", "40 کلو"),
  item(44, "energy-saver", "household", "Energy Saver Philips 14 Watt", "Energy saver bulb, 14 W", "انرجی سیور 14 واٹ", "each", "فی عدد"),
  item(45, "washing-soap", "household", "Sufi Washing Soap 250 gm Cake", "Washing soap, 250 g", "کپڑے دھونے کا صابن 250 گرام", "each", "فی ٹکیہ"),
  item(46, "matchbox", "household", "Match Box", "Matchbox", "ماچس", "each", "فی ڈبیا"),
  item(47, "petrol", "energy", "Petrol Super", "Petrol", "پیٹرول", "per litre", "فی لیٹر"),
  item(48, "diesel", "energy", "Hi-Speed Diesel", "Diesel", "ڈیزل", "per litre", "فی لیٹر"),
  item(49, "lpg-cylinder", "energy", "LPG 11.67 kg Cylinder", "LPG, 11.67 kg cylinder", "ایل پی جی سلنڈر 11.67 کلو", "each", "فی سلنڈر"),
  item(50, "phone-call", "household", "Telephone Call Charges", "Landline call", "ٹیلی فون کال", "per minute", "فی منٹ"),
  item(51, "bath-soap", "household", "Toilet Soap LIFEBUOY 115 gm", "Bath soap, Lifebuoy 115 g", "نہانے کا صابن لائف بوائے", "each", "فی ٹکیہ"),
];

export const priceItemBySlug = (slug: string): PriceItem | undefined => PRICE_ITEMS.find((i) => i.slug === slug);
export const priceCityBySlug = (slug: string): PriceCity | undefined => PRICE_CITIES.find((c) => c.slug === slug);

/** Collapses whitespace and case so a cosmetic change in a PBS label does not break ingest. */
export const normalisePbsName = (name: string): string => name.replace(/\s+/g, " ").trim().toLowerCase();

/** True when a PBS row label names this item (its usual label or a known alias). */
export const matchesPbsName = (item: PriceItem, label: string): boolean =>
  [item.pbsName, ...(item.pbsAliases ?? [])].some((n) => normalisePbsName(n) === normalisePbsName(label));

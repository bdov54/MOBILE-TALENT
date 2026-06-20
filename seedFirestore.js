/**
 * seedFirestore.js
 *
 * Project: AI Travel Planner MVP
 * Purpose:
 * - Seed Cloud Firestore with high-quality sample data for:
 *   1. destinations
 *   2. services
 *   3. user_preferences
 *   4. bookings
 *
 * Notes:
 * - This dataset is sample/semi-synthetic for academic demo purposes.
 * - Prices, service names, image URLs, and availability are not real-time commercial data.
 * - Do NOT commit serviceAccountKey.json to a public repository.
 *
 * Setup:
 *   npm init -y
 *   npm install firebase-admin
 *
 * Run:
 *   node seedFirestore.js
 */

const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");

const serviceAccount = require("./serviceAccountKey.json");

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();

function ts(dateString) {
  return Timestamp.fromDate(new Date(dateString));
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Collection: destinations
 * Required fields:
 * - destinationId
 * - name
 * - city
 * - province
 * - description
 * - imageUrl
 * - tags
 * - geminiKeywords
 */
const destinations = [
  {
    destinationId: "dest_da_lat_001",
    name: "Đà Lạt",
    city: "Đà Lạt",
    province: "Lâm Đồng",
    description:
      "Đà Lạt là điểm đến nổi bật với khí hậu mát mẻ, rừng thông, hồ nước, vườn hoa và không gian nghỉ dưỡng phù hợp cho cặp đôi, nhóm bạn hoặc du khách muốn thư giãn.",
    imageUrl: "https://picsum.photos/seed/da-lat/900/600",
    tags: ["nature", "relaxing", "romantic", "cultural", "cool-weather"],
    geminiKeywords: [
      "Đà Lạt",
      "Da Lat",
      "rừng thông",
      "pine forest",
      "khí hậu mát",
      "cool weather",
      "hồ",
      "lake",
      "vườn hoa",
      "flower garden",
      "núi",
      "mountain",
      "romantic",
      "relaxing",
    ],
  },
  {
    destinationId: "dest_da_nang_001",
    name: "Đà Nẵng",
    city: "Đà Nẵng",
    province: "Đà Nẵng",
    description:
      "Đà Nẵng là thành phố biển năng động, nổi bật với bãi biển, cầu biểu tượng, ẩm thực hải sản và nhiều điểm tham quan phù hợp cho gia đình, nhóm bạn và du lịch ngắn ngày.",
    imageUrl: "https://picsum.photos/seed/da-nang/900/600",
    tags: ["beach", "food", "family", "adventure", "city"],
    geminiKeywords: [
      "Đà Nẵng",
      "Da Nang",
      "biển",
      "beach",
      "cầu Rồng",
      "Dragon Bridge",
      "hải sản",
      "seafood",
      "sông Hàn",
      "Han River",
      "Bà Nà",
      "Ba Na Hills",
      "family",
    ],
  },
  {
    destinationId: "dest_hoi_an_001",
    name: "Hội An",
    city: "Hội An",
    province: "Quảng Nam",
    description:
      "Hội An là đô thị cổ nổi tiếng với kiến trúc truyền thống, đèn lồng, phố đi bộ, ẩm thực địa phương và trải nghiệm văn hóa nhẹ nhàng.",
    imageUrl: "https://picsum.photos/seed/hoi-an/900/600",
    tags: ["cultural", "food", "walking", "heritage", "romantic"],
    geminiKeywords: [
      "Hội An",
      "Hoi An",
      "phố cổ",
      "ancient town",
      "đèn lồng",
      "lantern",
      "cao lầu",
      "heritage",
      "yellow wall",
      "walking street",
      "cultural",
      "food",
    ],
  },
  {
    destinationId: "dest_hue_001",
    name: "Huế",
    city: "Huế",
    province: "Thừa Thiên Huế",
    description:
      "Huế là điểm đến văn hóa nổi bật với di sản cung đình, sông Hương, lăng tẩm, chùa cổ và ẩm thực truyền thống phù hợp với du khách yêu lịch sử.",
    imageUrl: "https://picsum.photos/seed/hue/900/600",
    tags: ["cultural", "heritage", "history", "food", "relaxing"],
    geminiKeywords: [
      "Huế",
      "Hue",
      "cố đô",
      "imperial city",
      "Đại Nội",
      "citadel",
      "sông Hương",
      "Perfume River",
      "lăng tẩm",
      "royal tomb",
      "chùa",
      "pagoda",
      "bún bò Huế",
      "history",
    ],
  },
  {
    destinationId: "dest_nha_trang_001",
    name: "Nha Trang",
    city: "Nha Trang",
    province: "Khánh Hòa",
    description:
      "Nha Trang là thành phố biển nổi tiếng với bãi biển, đảo, hoạt động lặn biển, resort nghỉ dưỡng và các trải nghiệm phù hợp cho gia đình hoặc nhóm bạn.",
    imageUrl: "https://picsum.photos/seed/nha-trang/900/600",
    tags: ["beach", "island", "adventure", "family", "relaxing"],
    geminiKeywords: [
      "Nha Trang",
      "beach",
      "biển",
      "island",
      "đảo",
      "snorkeling",
      "lặn biển",
      "resort",
      "seafood",
      "hải sản",
      "family",
    ],
  },
  {
    destinationId: "dest_phu_quoc_001",
    name: "Phú Quốc",
    city: "Phú Quốc",
    province: "Kiên Giang",
    description:
      "Phú Quốc là đảo du lịch nổi tiếng với biển xanh, resort, hoàng hôn, chợ đêm và các hoạt động nghỉ dưỡng phù hợp với cặp đôi hoặc gia đình.",
    imageUrl: "https://picsum.photos/seed/phu-quoc/900/600",
    tags: ["beach", "island", "luxury", "relaxing", "family"],
    geminiKeywords: [
      "Phú Quốc",
      "Phu Quoc",
      "island",
      "đảo",
      "beach",
      "biển",
      "sunset",
      "hoàng hôn",
      "resort",
      "night market",
      "chợ đêm",
      "relaxing",
    ],
  },
  {
    destinationId: "dest_sa_pa_001",
    name: "Sa Pa",
    city: "Sa Pa",
    province: "Lào Cai",
    description:
      "Sa Pa là điểm đến vùng núi nổi bật với ruộng bậc thang, bản làng, trekking, khí hậu mát và cảnh quan thiên nhiên phù hợp với du lịch khám phá.",
    imageUrl: "https://picsum.photos/seed/sa-pa/900/600",
    tags: ["mountain", "adventure", "cultural", "nature", "trekking"],
    geminiKeywords: [
      "Sa Pa",
      "Sapa",
      "ruộng bậc thang",
      "terraced rice fields",
      "mountain",
      "núi",
      "trekking",
      "bản làng",
      "village",
      "Fansipan",
      "fog",
      "sương mù",
      "adventure",
    ],
  },
  {
    destinationId: "dest_ha_long_001",
    name: "Hạ Long",
    city: "Hạ Long",
    province: "Quảng Ninh",
    description:
      "Hạ Long nổi bật với vịnh biển, núi đá vôi, du thuyền, hang động và các trải nghiệm ngắm cảnh phù hợp cho gia đình, cặp đôi và nhóm bạn.",
    imageUrl: "https://picsum.photos/seed/ha-long/900/600",
    tags: ["bay", "nature", "cruise", "family", "relaxing"],
    geminiKeywords: [
      "Hạ Long",
      "Ha Long",
      "bay",
      "vịnh",
      "limestone",
      "núi đá vôi",
      "cruise",
      "du thuyền",
      "cave",
      "hang động",
      "sea",
      "nature",
    ],
  },
  {
    destinationId: "dest_ha_noi_001",
    name: "Hà Nội",
    city: "Hà Nội",
    province: "Hà Nội",
    description:
      "Hà Nội là thủ đô với phố cổ, hồ, di tích lịch sử, cà phê, ẩm thực đường phố và trải nghiệm văn hóa đô thị phù hợp với nhiều phong cách du lịch.",
    imageUrl: "https://picsum.photos/seed/ha-noi/900/600",
    tags: ["city", "cultural", "food", "history", "walking"],
    geminiKeywords: [
      "Hà Nội",
      "Ha Noi",
      "Hanoi",
      "phố cổ",
      "old quarter",
      "hồ Gươm",
      "Hoan Kiem Lake",
      "street food",
      "ẩm thực đường phố",
      "cafe",
      "history",
      "city",
    ],
  },
  {
    destinationId: "dest_can_tho_001",
    name: "Cần Thơ",
    city: "Cần Thơ",
    province: "Cần Thơ",
    description:
      "Cần Thơ là trung tâm miền Tây với chợ nổi, sông nước, vườn trái cây và ẩm thực địa phương phù hợp cho trải nghiệm văn hóa và du lịch gia đình.",
    imageUrl: "https://picsum.photos/seed/can-tho/900/600",
    tags: ["river", "food", "cultural", "family", "relaxing"],
    geminiKeywords: [
      "Cần Thơ",
      "Can Tho",
      "chợ nổi",
      "floating market",
      "sông nước",
      "river",
      "Mekong",
      "vườn trái cây",
      "fruit garden",
      "food",
      "family",
    ],
  },
  {
    destinationId: "dest_ninh_binh_001",
    name: "Ninh Bình",
    city: "Ninh Bình",
    province: "Ninh Bình",
    description:
      "Ninh Bình nổi bật với cảnh quan núi đá, sông nước, hang động, chùa cổ và các tuyến tham quan thiên nhiên phù hợp cho du lịch khám phá nhẹ.",
    imageUrl: "https://picsum.photos/seed/ninh-binh/900/600",
    tags: ["nature", "cultural", "boat", "heritage", "adventure"],
    geminiKeywords: [
      "Ninh Bình",
      "Ninh Binh",
      "Tràng An",
      "Trang An",
      "Tam Cốc",
      "Tam Coc",
      "boat",
      "thuyền",
      "limestone",
      "núi đá",
      "pagoda",
      "chùa",
      "nature",
    ],
  },
  {
    destinationId: "dest_mui_ne_001",
    name: "Mũi Né",
    city: "Phan Thiết",
    province: "Bình Thuận",
    description:
      "Mũi Né là điểm đến ven biển nổi bật với đồi cát, bãi biển, hoạt động ngoài trời và không gian nghỉ dưỡng phù hợp cho nhóm bạn hoặc gia đình.",
    imageUrl: "https://picsum.photos/seed/mui-ne/900/600",
    tags: ["beach", "adventure", "family", "nature", "outdoor"],
    geminiKeywords: [
      "Mũi Né",
      "Mui Ne",
      "đồi cát",
      "sand dunes",
      "beach",
      "biển",
      "sunrise",
      "bình minh",
      "outdoor",
      "adventure",
      "seafood",
      "hải sản",
    ],
  },
];

/**
 * Collection: services
 * Required fields:
 * - serviceId
 * - destinationId
 * - type: hotel | tour | restaurant
 * - name
 * - price
 * - currency
 * - capacity
 * - available
 * - description
 * - imageUrl
 */
const services = [
  // Đà Lạt
  {
    serviceId: "svc_hotel_da_lat_001",
    destinationId: "dest_da_lat_001",
    type: "hotel",
    name: "Đà Lạt Garden Hotel",
    price: 850000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn phong cách vườn gần trung tâm, phù hợp cho cặp đôi hoặc nhóm nhỏ muốn nghỉ dưỡng nhẹ nhàng.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-da-lat-1/900/600",
  },
  {
    serviceId: "svc_hotel_da_lat_002",
    destinationId: "dest_da_lat_001",
    type: "hotel",
    name: "Pine Valley Homestay",
    price: 620000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Homestay gần rừng thông, phù hợp cho nhóm bạn thích không gian yên tĩnh và check-in thiên nhiên.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-da-lat-2/900/600",
  },
  {
    serviceId: "svc_tour_da_lat_001",
    destinationId: "dest_da_lat_001",
    type: "tour",
    name: "Tour săn mây Cầu Đất",
    price: 450000,
    currency: "VND",
    capacity: 10,
    available: true,
    description:
      "Tour buổi sáng tham quan đồi chè, săn mây và chụp ảnh tại các điểm thiên nhiên nổi bật.",
    imageUrl: "https://picsum.photos/seed/svc-tour-da-lat-1/900/600",
  },
  {
    serviceId: "svc_restaurant_da_lat_001",
    destinationId: "dest_da_lat_001",
    type: "restaurant",
    name: "Nhà hàng Lẩu Gà Lá É Đà Lạt",
    price: 180000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Nhà hàng phục vụ món lẩu gà lá é, phù hợp cho nhóm bạn và gia đình sau lịch trình tham quan.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-da-lat-1/900/600",
  },

  // Đà Nẵng
  {
    serviceId: "svc_hotel_da_nang_001",
    destinationId: "dest_da_nang_001",
    type: "hotel",
    name: "Han River View Hotel",
    price: 1200000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn gần sông Hàn, thuận tiện di chuyển đến trung tâm, biển và các điểm ăn uống.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-da-nang-1/900/600",
  },
  {
    serviceId: "svc_hotel_da_nang_002",
    destinationId: "dest_da_nang_001",
    type: "hotel",
    name: "My Khe Beach Stay",
    price: 980000,
    currency: "VND",
    capacity: 3,
    available: true,
    description:
      "Lưu trú gần biển Mỹ Khê, phù hợp cho gia đình nhỏ hoặc nhóm bạn muốn ưu tiên biển.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-da-nang-2/900/600",
  },
  {
    serviceId: "svc_tour_da_nang_001",
    destinationId: "dest_da_nang_001",
    type: "tour",
    name: "Tour Bà Nà Hills trong ngày",
    price: 950000,
    currency: "VND",
    capacity: 20,
    available: true,
    description:
      "Tour tham quan Bà Nà Hills, cầu Vàng và các khu vui chơi trong ngày.",
    imageUrl: "https://picsum.photos/seed/svc-tour-da-nang-1/900/600",
  },
  {
    serviceId: "svc_restaurant_da_nang_001",
    destinationId: "dest_da_nang_001",
    type: "restaurant",
    name: "Nhà hàng Hải sản Mỹ Khê",
    price: 300000,
    currency: "VND",
    capacity: 6,
    available: true,
    description:
      "Nhà hàng hải sản gần biển, phù hợp cho gia đình và nhóm bạn muốn trải nghiệm ẩm thực biển.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-da-nang-1/900/600",
  },

  // Hội An
  {
    serviceId: "svc_hotel_hoi_an_001",
    destinationId: "dest_hoi_an_001",
    type: "hotel",
    name: "Hội An Ancient House",
    price: 900000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Homestay phong cách cổ gần phố cổ, phù hợp cho du lịch văn hóa và nghỉ dưỡng nhẹ.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-hoi-an-1/900/600",
  },
  {
    serviceId: "svc_hotel_hoi_an_002",
    destinationId: "dest_hoi_an_001",
    type: "hotel",
    name: "Lantern Riverside Stay",
    price: 760000,
    currency: "VND",
    capacity: 3,
    available: true,
    description:
      "Lưu trú gần khu phố đi bộ, phù hợp cho du khách thích đi bộ buổi tối và chụp ảnh đèn lồng.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-hoi-an-2/900/600",
  },
  {
    serviceId: "svc_tour_hoi_an_001",
    destinationId: "dest_hoi_an_001",
    type: "tour",
    name: "Tour phố cổ Hội An buổi tối",
    price: 350000,
    currency: "VND",
    capacity: 15,
    available: true,
    description:
      "Tour đi bộ khám phá phố cổ, đèn lồng, chùa Cầu và ẩm thực địa phương vào buổi tối.",
    imageUrl: "https://picsum.photos/seed/svc-tour-hoi-an-1/900/600",
  },
  {
    serviceId: "svc_restaurant_hoi_an_001",
    destinationId: "dest_hoi_an_001",
    type: "restaurant",
    name: "Cao Lầu Hội An",
    price: 90000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Quán phục vụ cao lầu và các món đặc sản Hội An, phù hợp cho du khách muốn trải nghiệm ẩm thực địa phương.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-hoi-an-1/900/600",
  },

  // Huế
  {
    serviceId: "svc_hotel_hue_001",
    destinationId: "dest_hue_001",
    type: "hotel",
    name: "Hue Heritage Boutique Hotel",
    price: 820000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn boutique gần khu trung tâm, phù hợp cho du khách yêu thích không gian văn hóa và di sản.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-hue-1/900/600",
  },
  {
    serviceId: "svc_tour_hue_001",
    destinationId: "dest_hue_001",
    type: "tour",
    name: "Tour Đại Nội và lăng tẩm Huế",
    price: 520000,
    currency: "VND",
    capacity: 12,
    available: true,
    description:
      "Tour tham quan Đại Nội, một số lăng tẩm và các điểm văn hóa tiêu biểu trong ngày.",
    imageUrl: "https://picsum.photos/seed/svc-tour-hue-1/900/600",
  },
  {
    serviceId: "svc_tour_hue_002",
    destinationId: "dest_hue_001",
    type: "tour",
    name: "Trải nghiệm thuyền sông Hương",
    price: 280000,
    currency: "VND",
    capacity: 8,
    available: true,
    description:
      "Trải nghiệm ngắm cảnh sông Hương, phù hợp cho lịch trình nhẹ nhàng vào chiều hoặc tối.",
    imageUrl: "https://picsum.photos/seed/svc-tour-hue-2/900/600",
  },
  {
    serviceId: "svc_restaurant_hue_001",
    destinationId: "dest_hue_001",
    type: "restaurant",
    name: "Quán Bún Bò Huế Cố Đô",
    price: 75000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Quán phục vụ bún bò Huế và một số món địa phương, phù hợp với nhóm du khách thích ẩm thực truyền thống.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-hue-1/900/600",
  },

  // Nha Trang
  {
    serviceId: "svc_hotel_nha_trang_001",
    destinationId: "dest_nha_trang_001",
    type: "hotel",
    name: "Nha Trang Seaside Hotel",
    price: 1100000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn gần biển, phù hợp cho du khách muốn ưu tiên nghỉ dưỡng và di chuyển ngắn ra bãi biển.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-nha-trang-1/900/600",
  },
  {
    serviceId: "svc_hotel_nha_trang_002",
    destinationId: "dest_nha_trang_001",
    type: "hotel",
    name: "Island Family Resort",
    price: 1800000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Resort phù hợp cho gia đình hoặc nhóm nhỏ muốn nghỉ dưỡng dài hơn với không gian gần biển.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-nha-trang-2/900/600",
  },
  {
    serviceId: "svc_tour_nha_trang_001",
    destinationId: "dest_nha_trang_001",
    type: "tour",
    name: "Tour đảo và lặn biển Nha Trang",
    price: 780000,
    currency: "VND",
    capacity: 15,
    available: true,
    description:
      "Tour tham quan đảo, tắm biển và trải nghiệm lặn ngắm san hô cơ bản cho du khách mới.",
    imageUrl: "https://picsum.photos/seed/svc-tour-nha-trang-1/900/600",
  },
  {
    serviceId: "svc_restaurant_nha_trang_001",
    destinationId: "dest_nha_trang_001",
    type: "restaurant",
    name: "Nhà hàng Hải sản Vịnh Nha Trang",
    price: 320000,
    currency: "VND",
    capacity: 6,
    available: true,
    description:
      "Nhà hàng hải sản phù hợp cho nhóm bạn hoặc gia đình sau lịch trình biển đảo.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-nha-trang-1/900/600",
  },

  // Phú Quốc
  {
    serviceId: "svc_hotel_phu_quoc_001",
    destinationId: "dest_phu_quoc_001",
    type: "hotel",
    name: "Phu Quoc Sunset Resort",
    price: 2200000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Resort hướng biển phù hợp cho cặp đôi hoặc du khách muốn nghỉ dưỡng cao cấp và ngắm hoàng hôn.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-phu-quoc-1/900/600",
  },
  {
    serviceId: "svc_hotel_phu_quoc_002",
    destinationId: "dest_phu_quoc_001",
    type: "hotel",
    name: "Island Budget Stay",
    price: 700000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Lưu trú tiết kiệm gần khu ăn uống và chợ đêm, phù hợp cho du khách ngân sách vừa phải.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-phu-quoc-2/900/600",
  },
  {
    serviceId: "svc_tour_phu_quoc_001",
    destinationId: "dest_phu_quoc_001",
    type: "tour",
    name: "Tour đảo Nam Phú Quốc",
    price: 890000,
    currency: "VND",
    capacity: 18,
    available: true,
    description:
      "Tour tham quan các đảo phía Nam, tắm biển và trải nghiệm hoạt động ngoài trời trong ngày.",
    imageUrl: "https://picsum.photos/seed/svc-tour-phu-quoc-1/900/600",
  },
  {
    serviceId: "svc_restaurant_phu_quoc_001",
    destinationId: "dest_phu_quoc_001",
    type: "restaurant",
    name: "Nhà hàng Hải sản Chợ Đêm Phú Quốc",
    price: 350000,
    currency: "VND",
    capacity: 5,
    available: true,
    description:
      "Nhà hàng hải sản gần khu chợ đêm, phù hợp cho du khách muốn trải nghiệm ẩm thực đảo.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-phu-quoc-1/900/600",
  },

  // Sa Pa
  {
    serviceId: "svc_hotel_sa_pa_001",
    destinationId: "dest_sa_pa_001",
    type: "hotel",
    name: "Sa Pa Mountain Lodge",
    price: 950000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Lodge nhìn ra núi, phù hợp cho du khách thích khí hậu mát và cảnh quan thiên nhiên.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-sa-pa-1/900/600",
  },
  {
    serviceId: "svc_hotel_sa_pa_002",
    destinationId: "dest_sa_pa_001",
    type: "hotel",
    name: "Village Trek Homestay",
    price: 480000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Homestay gần bản làng, phù hợp cho nhóm thích trải nghiệm văn hóa địa phương và trekking nhẹ.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-sa-pa-2/900/600",
  },
  {
    serviceId: "svc_tour_sa_pa_001",
    destinationId: "dest_sa_pa_001",
    type: "tour",
    name: "Tour trekking bản làng Sa Pa",
    price: 650000,
    currency: "VND",
    capacity: 10,
    available: true,
    description:
      "Tour trekking qua bản làng, ruộng bậc thang và điểm ngắm cảnh phù hợp cho người thích khám phá.",
    imageUrl: "https://picsum.photos/seed/svc-tour-sa-pa-1/900/600",
  },
  {
    serviceId: "svc_restaurant_sa_pa_001",
    destinationId: "dest_sa_pa_001",
    type: "restaurant",
    name: "Nhà hàng Cá Hồi Sa Pa",
    price: 260000,
    currency: "VND",
    capacity: 5,
    available: true,
    description:
      "Nhà hàng phục vụ cá hồi và món vùng cao, phù hợp cho nhóm sau lịch trình trekking.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-sa-pa-1/900/600",
  },

  // Hạ Long
  {
    serviceId: "svc_hotel_ha_long_001",
    destinationId: "dest_ha_long_001",
    type: "hotel",
    name: "Ha Long Bay View Hotel",
    price: 1300000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn có hướng nhìn ra vịnh, phù hợp cho du khách muốn nghỉ dưỡng và tham quan vịnh.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-ha-long-1/900/600",
  },
  {
    serviceId: "svc_tour_ha_long_001",
    destinationId: "dest_ha_long_001",
    type: "tour",
    name: "Du thuyền tham quan vịnh Hạ Long",
    price: 1500000,
    currency: "VND",
    capacity: 25,
    available: true,
    description:
      "Tour du thuyền tham quan vịnh, hang động và các điểm ngắm cảnh đặc trưng.",
    imageUrl: "https://picsum.photos/seed/svc-tour-ha-long-1/900/600",
  },
  {
    serviceId: "svc_tour_ha_long_002",
    destinationId: "dest_ha_long_001",
    type: "tour",
    name: "Tour chèo kayak vịnh Hạ Long",
    price: 680000,
    currency: "VND",
    capacity: 12,
    available: true,
    description:
      "Hoạt động chèo kayak và tham quan cảnh quan vịnh, phù hợp cho nhóm thích vận động nhẹ.",
    imageUrl: "https://picsum.photos/seed/svc-tour-ha-long-2/900/600",
  },
  {
    serviceId: "svc_restaurant_ha_long_001",
    destinationId: "dest_ha_long_001",
    type: "restaurant",
    name: "Nhà hàng Hải sản Bãi Cháy",
    price: 340000,
    currency: "VND",
    capacity: 6,
    available: true,
    description:
      "Nhà hàng hải sản phù hợp cho gia đình và nhóm bạn sau lịch trình tham quan vịnh.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-ha-long-1/900/600",
  },

  // Hà Nội
  {
    serviceId: "svc_hotel_ha_noi_001",
    destinationId: "dest_ha_noi_001",
    type: "hotel",
    name: "Old Quarter City Hotel",
    price: 980000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn trong khu phố cổ, phù hợp cho du khách muốn đi bộ khám phá văn hóa và ẩm thực.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-ha-noi-1/900/600",
  },
  {
    serviceId: "svc_hotel_ha_noi_002",
    destinationId: "dest_ha_noi_001",
    type: "hotel",
    name: "Hoan Kiem Comfort Stay",
    price: 720000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Lưu trú gần hồ Gươm, phù hợp cho lịch trình city walk và trải nghiệm cà phê.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-ha-noi-2/900/600",
  },
  {
    serviceId: "svc_tour_ha_noi_001",
    destinationId: "dest_ha_noi_001",
    type: "tour",
    name: "Tour phố cổ và ẩm thực Hà Nội",
    price: 420000,
    currency: "VND",
    capacity: 10,
    available: true,
    description:
      "Tour đi bộ khám phá phố cổ, món ăn đường phố và một số điểm văn hóa trung tâm.",
    imageUrl: "https://picsum.photos/seed/svc-tour-ha-noi-1/900/600",
  },
  {
    serviceId: "svc_restaurant_ha_noi_001",
    destinationId: "dest_ha_noi_001",
    type: "restaurant",
    name: "Quán Phở Phố Cổ",
    price: 85000,
    currency: "VND",
    capacity: 4,
    available: true,
    description:
      "Quán phở và món Hà Nội cơ bản, phù hợp cho du khách muốn trải nghiệm ẩm thực địa phương.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-ha-noi-1/900/600",
  },

  // Cần Thơ
  {
    serviceId: "svc_hotel_can_tho_001",
    destinationId: "dest_can_tho_001",
    type: "hotel",
    name: "Can Tho Riverside Hotel",
    price: 760000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Khách sạn gần bến sông, thuận tiện cho lịch trình chợ nổi và tham quan miền Tây.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-can-tho-1/900/600",
  },
  {
    serviceId: "svc_tour_can_tho_001",
    destinationId: "dest_can_tho_001",
    type: "tour",
    name: "Tour chợ nổi Cái Răng buổi sáng",
    price: 390000,
    currency: "VND",
    capacity: 12,
    available: true,
    description:
      "Tour sáng sớm tham quan chợ nổi, trải nghiệm sông nước và ẩm thực địa phương.",
    imageUrl: "https://picsum.photos/seed/svc-tour-can-tho-1/900/600",
  },
  {
    serviceId: "svc_tour_can_tho_002",
    destinationId: "dest_can_tho_001",
    type: "tour",
    name: "Trải nghiệm vườn trái cây miền Tây",
    price: 280000,
    currency: "VND",
    capacity: 15,
    available: true,
    description:
      "Tour tham quan vườn trái cây và trải nghiệm không gian nông thôn miền Tây.",
    imageUrl: "https://picsum.photos/seed/svc-tour-can-tho-2/900/600",
  },
  {
    serviceId: "svc_restaurant_can_tho_001",
    destinationId: "dest_can_tho_001",
    type: "restaurant",
    name: "Nhà hàng Món Ngon Miền Tây",
    price: 160000,
    currency: "VND",
    capacity: 5,
    available: true,
    description:
      "Nhà hàng phục vụ các món miền Tây, phù hợp cho gia đình và nhóm bạn.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-can-tho-1/900/600",
  },

  // Ninh Bình
  {
    serviceId: "svc_hotel_ninh_binh_001",
    destinationId: "dest_ninh_binh_001",
    type: "hotel",
    name: "Trang An Eco Lodge",
    price: 880000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Lodge gần khu thiên nhiên, phù hợp cho lịch trình thuyền, chùa và ngắm cảnh.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-ninh-binh-1/900/600",
  },
  {
    serviceId: "svc_tour_ninh_binh_001",
    destinationId: "dest_ninh_binh_001",
    type: "tour",
    name: "Tour Tràng An và chùa Bái Đính",
    price: 590000,
    currency: "VND",
    capacity: 18,
    available: true,
    description:
      "Tour kết hợp tham quan Tràng An bằng thuyền và chùa Bái Đính trong ngày.",
    imageUrl: "https://picsum.photos/seed/svc-tour-ninh-binh-1/900/600",
  },
  {
    serviceId: "svc_tour_ninh_binh_002",
    destinationId: "dest_ninh_binh_001",
    type: "tour",
    name: "Tour Tam Cốc và Hang Múa",
    price: 520000,
    currency: "VND",
    capacity: 14,
    available: true,
    description:
      "Lịch trình thuyền Tam Cốc và ngắm cảnh từ Hang Múa, phù hợp cho nhóm thích chụp ảnh.",
    imageUrl: "https://picsum.photos/seed/svc-tour-ninh-binh-2/900/600",
  },
  {
    serviceId: "svc_restaurant_ninh_binh_001",
    destinationId: "dest_ninh_binh_001",
    type: "restaurant",
    name: "Nhà hàng Đặc sản Dê Núi",
    price: 220000,
    currency: "VND",
    capacity: 5,
    available: true,
    description:
      "Nhà hàng đặc sản địa phương, phù hợp cho nhóm sau lịch trình tham quan thiên nhiên.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-ninh-binh-1/900/600",
  },

  // Mũi Né
  {
    serviceId: "svc_hotel_mui_ne_001",
    destinationId: "dest_mui_ne_001",
    type: "hotel",
    name: "Mui Ne Sand Beach Resort",
    price: 1250000,
    currency: "VND",
    capacity: 2,
    available: true,
    description:
      "Resort gần biển và đồi cát, phù hợp cho nhóm bạn hoặc gia đình muốn nghỉ dưỡng ngắn ngày.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-mui-ne-1/900/600",
  },
  {
    serviceId: "svc_hotel_mui_ne_002",
    destinationId: "dest_mui_ne_001",
    type: "hotel",
    name: "Phan Thiet Budget Beach Stay",
    price: 560000,
    currency: "VND",
    capacity: 3,
    available: true,
    description:
      "Lưu trú tiết kiệm gần biển, phù hợp cho nhóm nhỏ muốn tối ưu chi phí.",
    imageUrl: "https://picsum.photos/seed/svc-hotel-mui-ne-2/900/600",
  },
  {
    serviceId: "svc_tour_mui_ne_001",
    destinationId: "dest_mui_ne_001",
    type: "tour",
    name: "Tour đồi cát Mũi Né ngắm bình minh",
    price: 420000,
    currency: "VND",
    capacity: 12,
    available: true,
    description:
      "Tour sáng sớm tham quan đồi cát, làng chài và các điểm chụp ảnh ngoài trời.",
    imageUrl: "https://picsum.photos/seed/svc-tour-mui-ne-1/900/600",
  },
  {
    serviceId: "svc_restaurant_mui_ne_001",
    destinationId: "dest_mui_ne_001",
    type: "restaurant",
    name: "Nhà hàng Hải sản Mũi Né",
    price: 280000,
    currency: "VND",
    capacity: 6,
    available: true,
    description:
      "Nhà hàng hải sản ven biển, phù hợp cho nhóm bạn hoặc gia đình sau lịch trình ngoài trời.",
    imageUrl: "https://picsum.photos/seed/svc-restaurant-mui-ne-1/900/600",
  },
];

/**
 * Collection: user_preferences
 */
const userPreferences = [
  {
    userId: "user01",
    preferredCities: ["Đà Lạt", "Hội An", "Ninh Bình"],
    travelStyle: "relaxing",
    budgetRange: "mid",
    groupSize: 2,
    pastItineraries: [
      {
        itineraryId: "iti_user01_001",
        destinationId: "dest_da_lat_001",
        destinationName: "Đà Lạt",
        days: 3,
        summary:
          "Lịch trình nghỉ dưỡng 3 ngày tại Đà Lạt với cà phê, hồ nước, vườn hoa và không gian yên tĩnh.",
        createdAt: "2026-05-12",
      },
      {
        itineraryId: "iti_user01_002",
        destinationId: "dest_hoi_an_001",
        destinationName: "Hội An",
        days: 2,
        summary:
          "Lịch trình trải nghiệm phố cổ Hội An, ẩm thực địa phương và đi bộ ngắm đèn lồng buổi tối.",
        createdAt: "2026-06-01",
      },
    ],
  },
  {
    userId: "user02",
    preferredCities: ["Đà Nẵng", "Nha Trang", "Phú Quốc"],
    travelStyle: "food",
    budgetRange: "budget",
    groupSize: 4,
    pastItineraries: [
      {
        itineraryId: "iti_user02_001",
        destinationId: "dest_da_nang_001",
        destinationName: "Đà Nẵng",
        days: 3,
        summary:
          "Lịch trình nhóm bạn tại Đà Nẵng với biển Mỹ Khê, hải sản và tham quan Bà Nà Hills.",
        createdAt: "2026-04-18",
      },
    ],
  },
  {
    userId: "user03",
    preferredCities: ["Sa Pa", "Ninh Bình", "Hạ Long"],
    travelStyle: "adventure",
    budgetRange: "mid",
    groupSize: 3,
    pastItineraries: [
      {
        itineraryId: "iti_user03_001",
        destinationId: "dest_sa_pa_001",
        destinationName: "Sa Pa",
        days: 4,
        summary:
          "Lịch trình khám phá Sa Pa với trekking bản làng, ruộng bậc thang và trải nghiệm vùng núi.",
        createdAt: "2026-03-20",
      },
    ],
  },
  {
    userId: "user04",
    preferredCities: ["Huế", "Hà Nội", "Hội An"],
    travelStyle: "cultural",
    budgetRange: "mid",
    groupSize: 2,
    pastItineraries: [
      {
        itineraryId: "iti_user04_001",
        destinationId: "dest_hue_001",
        destinationName: "Huế",
        days: 2,
        summary:
          "Lịch trình văn hóa Huế với Đại Nội, lăng tẩm, sông Hương và ẩm thực địa phương.",
        createdAt: "2026-02-14",
      },
    ],
  },
  {
    userId: "user05",
    preferredCities: ["Phú Quốc", "Mũi Né", "Nha Trang"],
    travelStyle: "relaxing",
    budgetRange: "luxury",
    groupSize: 2,
    pastItineraries: [],
  },
];

/**
 * Collection: bookings
 */
const bookings = [
  {
    bookingId: "book_user01_001",
    userId: "user01",
    serviceId: "svc_hotel_da_lat_001",
    destinationId: "dest_da_lat_001",
    status: "pending",
    bookingDate: ts("2026-06-01T09:00:00+07:00"),
    travelDate: "2026-07-15",
    guestCount: 2,
    totalPrice: 1700000,
    createdAt: ts("2026-06-01T09:00:00+07:00"),
  },
  {
    bookingId: "book_user01_002",
    userId: "user01",
    serviceId: "svc_tour_hoi_an_001",
    destinationId: "dest_hoi_an_001",
    status: "confirmed",
    bookingDate: ts("2026-06-03T14:30:00+07:00"),
    travelDate: "2026-07-20",
    guestCount: 2,
    totalPrice: 700000,
    createdAt: ts("2026-06-03T14:30:00+07:00"),
  },
  {
    bookingId: "book_user02_001",
    userId: "user02",
    serviceId: "svc_restaurant_da_nang_001",
    destinationId: "dest_da_nang_001",
    status: "pending",
    bookingDate: ts("2026-06-05T18:15:00+07:00"),
    travelDate: "2026-07-02",
    guestCount: 4,
    totalPrice: 1200000,
    createdAt: ts("2026-06-05T18:15:00+07:00"),
  },
  {
    bookingId: "book_user02_002",
    userId: "user02",
    serviceId: "svc_tour_nha_trang_001",
    destinationId: "dest_nha_trang_001",
    status: "confirmed",
    bookingDate: ts("2026-06-08T10:20:00+07:00"),
    travelDate: "2026-08-10",
    guestCount: 4,
    totalPrice: 3120000,
    createdAt: ts("2026-06-08T10:20:00+07:00"),
  },
  {
    bookingId: "book_user03_001",
    userId: "user03",
    serviceId: "svc_tour_sa_pa_001",
    destinationId: "dest_sa_pa_001",
    status: "confirmed",
    bookingDate: ts("2026-06-10T08:45:00+07:00"),
    travelDate: "2026-07-28",
    guestCount: 3,
    totalPrice: 1950000,
    createdAt: ts("2026-06-10T08:45:00+07:00"),
  },
  {
    bookingId: "book_user03_002",
    userId: "user03",
    serviceId: "svc_hotel_ninh_binh_001",
    destinationId: "dest_ninh_binh_001",
    status: "pending",
    bookingDate: ts("2026-06-11T12:00:00+07:00"),
    travelDate: "2026-08-03",
    guestCount: 3,
    totalPrice: 2640000,
    createdAt: ts("2026-06-11T12:00:00+07:00"),
  },
  {
    bookingId: "book_user04_001",
    userId: "user04",
    serviceId: "svc_tour_hue_001",
    destinationId: "dest_hue_001",
    status: "confirmed",
    bookingDate: ts("2026-06-12T15:10:00+07:00"),
    travelDate: "2026-07-08",
    guestCount: 2,
    totalPrice: 1040000,
    createdAt: ts("2026-06-12T15:10:00+07:00"),
  },
  {
    bookingId: "book_user05_001",
    userId: "user05",
    serviceId: "svc_hotel_phu_quoc_001",
    destinationId: "dest_phu_quoc_001",
    status: "pending",
    bookingDate: ts("2026-06-15T19:40:00+07:00"),
    travelDate: "2026-09-05",
    guestCount: 2,
    totalPrice: 4400000,
    createdAt: ts("2026-06-15T19:40:00+07:00"),
  },
];

const VALID_SERVICE_TYPES = new Set(["hotel", "tour", "restaurant"]);
const VALID_BOOKING_STATUS = new Set(["pending", "confirmed"]);
const VALID_TRAVEL_STYLES = new Set(["adventure", "relaxing", "cultural", "food"]);
const VALID_BUDGET_RANGES = new Set(["budget", "mid", "luxury"]);

function validateSeedData() {
  const destinationIds = new Set(destinations.map((d) => d.destinationId));
  const serviceIds = new Set(services.map((s) => s.serviceId));
  const userIds = new Set(userPreferences.map((u) => u.userId));

  const errors = [];

  destinations.forEach((d) => {
    if (!d.destinationId || !d.name || !d.city || !d.province) {
      errors.push(`Destination missing required fields: ${JSON.stringify(d)}`);
    }
    if (!Array.isArray(d.tags) || d.tags.length === 0) {
      errors.push(`Destination ${d.destinationId} must have non-empty tags array`);
    }
    if (!Array.isArray(d.geminiKeywords) || d.geminiKeywords.length === 0) {
      errors.push(`Destination ${d.destinationId} must have non-empty geminiKeywords array`);
    }
  });

  services.forEach((s) => {
    if (!destinationIds.has(s.destinationId)) {
      errors.push(`Service ${s.serviceId} references missing destinationId ${s.destinationId}`);
    }
    if (!VALID_SERVICE_TYPES.has(s.type)) {
      errors.push(`Service ${s.serviceId} has invalid type ${s.type}`);
    }
    if (typeof s.price !== "number" || s.price < 0) {
      errors.push(`Service ${s.serviceId} has invalid price`);
    }
    if (s.currency !== "VND") {
      errors.push(`Service ${s.serviceId} must use currency VND`);
    }
    if (typeof s.capacity !== "number" || s.capacity <= 0) {
      errors.push(`Service ${s.serviceId} has invalid capacity`);
    }
    if (typeof s.available !== "boolean") {
      errors.push(`Service ${s.serviceId} has invalid available value`);
    }
  });

  userPreferences.forEach((u) => {
    if (!VALID_TRAVEL_STYLES.has(u.travelStyle)) {
      errors.push(`User ${u.userId} has invalid travelStyle ${u.travelStyle}`);
    }
    if (!VALID_BUDGET_RANGES.has(u.budgetRange)) {
      errors.push(`User ${u.userId} has invalid budgetRange ${u.budgetRange}`);
    }
    if (typeof u.groupSize !== "number" || u.groupSize <= 0) {
      errors.push(`User ${u.userId} has invalid groupSize`);
    }
    if (!Array.isArray(u.preferredCities)) {
      errors.push(`User ${u.userId} must have preferredCities array`);
    }
    if (!Array.isArray(u.pastItineraries)) {
      errors.push(`User ${u.userId} must have pastItineraries array`);
    }
  });

  bookings.forEach((b) => {
    if (!userIds.has(b.userId)) {
      errors.push(`Booking ${b.bookingId} references missing userId ${b.userId}`);
    }
    if (!serviceIds.has(b.serviceId)) {
      errors.push(`Booking ${b.bookingId} references missing serviceId ${b.serviceId}`);
    }
    if (!destinationIds.has(b.destinationId)) {
      errors.push(`Booking ${b.bookingId} references missing destinationId ${b.destinationId}`);
    }
    if (!VALID_BOOKING_STATUS.has(b.status)) {
      errors.push(`Booking ${b.bookingId} has invalid status ${b.status}`);
    }
    if (typeof b.guestCount !== "number" || b.guestCount <= 0) {
      errors.push(`Booking ${b.bookingId} has invalid guestCount`);
    }
    if (typeof b.totalPrice !== "number" || b.totalPrice < 0) {
      errors.push(`Booking ${b.bookingId} has invalid totalPrice`);
    }
  });

  if (errors.length > 0) {
    throw new Error(`Seed data validation failed:\n- ${errors.join("\n- ")}`);
  }
}

async function seedCollection(collectionName, documents, idField) {
  const batch = db.batch();

  documents.forEach((item) => {
    const docId = item[idField];
    const docRef = db.collection(collectionName).doc(docId);
    batch.set(docRef, item);
  });

  await batch.commit();
  console.log(`Seeded ${documents.length} documents into ${collectionName}`);
}

async function verifyAfterSeed() {
  const collectionsToVerify = [
    { name: "destinations", expected: destinations.length },
    { name: "services", expected: services.length },
    { name: "user_preferences", expected: userPreferences.length },
    { name: "bookings", expected: bookings.length },
  ];

  for (const item of collectionsToVerify) {
    const snapshot = await db.collection(item.name).get();
    console.log(`Verified ${item.name}: ${snapshot.size}/${item.expected} documents`);
  }

  const daLatServices = await db
    .collection("services")
    .where("destinationId", "==", "dest_da_lat_001")
    .get();

  console.log(`Verified services for Đà Lạt: ${daLatServices.size} documents`);

  const user01Bookings = await db
    .collection("bookings")
    .where("userId", "==", "user01")
    .get();

  console.log(`Verified bookings for user01: ${user01Bookings.size} documents`);
}

async function main() {
  try {
    console.log("Validating seed data...");
    validateSeedData();

    console.log("Starting Firestore seeding...");
    await seedCollection("destinations", destinations, "destinationId");
    await seedCollection("services", services, "serviceId");
    await seedCollection("user_preferences", userPreferences, "userId");
    await seedCollection("bookings", bookings, "bookingId");

    console.log("Running verification queries...");
    await verifyAfterSeed();

    console.log("Firestore seeding completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding Firestore:");
    console.error(error);
    process.exit(1);
  }
}

main();

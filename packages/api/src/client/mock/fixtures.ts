import { EMPTY_MASTER_TERMS } from '../../dicts';
import type { Category, GeoPoint, JobStatus, MasterTerms, Media, ModStatus, PriceUnit, Rejection, ReportReason, ReportStatus, ReportTarget, ReviewScore, Role } from '../../model';

// New categories have no demo photos yet and borrow the general set.
const PHOTOS: Partial<Record<Category, string[]>> & { GENERAL: string[] } = {
  TILING: ['1584622650111-993a426fbf0a', '1552321554-5fefe8c9ef14', '1600566752355-35792bedcfea', '1620626011761-996317b8d101', '1507652313519-d4e9174996dd', '1564540586988-aa4e53c3d799'],
  ELECTRICAL: ['1621905251189-08b45d6a269e', '1558618666-fcd25c85cd64', '1621905252507-b35492cc74b4', '1555963966-b7ae5404b6ed'],
  PLUMBING: ['1585704032915-c3400ca199e7', '1607472586893-edb57bdc0e39', '1581244277943-fe4a9c777189'],
  DRYWALL: ['1586023492125-27b2c045efd7', '1600210492486-724fe5c67fb0', '1618221195710-dd6b41faaea6', '1600585154340-be6161a56a0c'],
  PAINTING: ['1589939705384-5185137a7f0f', '1562259949-e8e7689d7828', '1595814433015-e6f5ce69614e', '1604709177225-055f99402ea3'],
  AIR_CONDITIONING: ['1621905251918-48416bd8575a', '1563720223185-11003d516935', '1503387762-592deb58ef4e'],
  GENERAL: ['1503387762-592deb58ef4e', '1581858726788-75bc0f6a952d', '1504307651254-35680f356dfd'],
};

const SAMPLE_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

const photoUrl = (category: Category | 'GENERAL', index: number) => {
  const list = PHOTOS[category] ?? PHOTOS.GENERAL;
  return `https://images.unsplash.com/photo-${list[index % list.length]}?w=1200&q=75&auto=format&fit=crop`;
};

export function buildMedia(prefix: string, category: Category | 'GENERAL', photos: number, videos: number): Media[] {
  const total = photos + videos;
  return Array.from({ length: total }, (_, index) => {
    const isVideo = index % 3 === 2 && Math.floor(index / 3) < videos;
    const url = photoUrl(category, index);
    return {
      id: `${prefix}-m${index}`,
      kind: isVideo ? 'VIDEO' : 'PHOTO',
      url: isVideo ? SAMPLE_VIDEO : url,
      posterUrl: isVideo ? url : null,
      duration: isVideo ? 20 + index * 7 : null,
    };
  });
}

export type UserRow = { id: string; phone: string; name: string | null; email?: string | null; googleId?: string | null; role: Role; status: ModStatus; createdAt: string };

export type MasterRow = MasterTerms & {
  userId: string;
  category: Category;
  experience: number;
  priceFrom: number;
  priceUnit: PriceUnit;
  telegram: string | null;
  about: string;
  districts: string[];
  busy: boolean;
  status: ModStatus;
  rejection: Rejection | null;
  media: Media[];
  services: { id: string; title: string; price: number; unit: PriceUnit }[];
};

export type JobRow = {
  id: string;
  ownerId: string;
  category: Category;
  title: string;
  description: string | null;
  budget: string | null;
  area: string | null;
  start: string | null;
  district: string;
  address: string | null;
  location: GeoPoint;
  status: JobStatus;
  rejection: Rejection | null;
  media: Media[];
  createdAt: string;
  expiresAt: string;
};

/** `authorId` is null for reviews imported from before accounts existed; they keep only the name. */
export type ReviewRow = {
  id: string;
  masterId: string;
  authorId: string | null;
  authorName: string;
  score: ReviewScore;
  text: string;
  createdAt: string;
  updatedAt: string | null;
};

/** A client called or wrote to a master from the app. A backend keeps this as a contact log. */
export type ContactRow = { userId: string; masterId: string; at: string };

export type ReportRow = {
  id: string;
  reporterId: string;
  targetType: ReportTarget;
  targetId: string;
  reason: ReportReason;
  comment: string | null;
  status: ReportStatus;
  createdAt: string;
};

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const ago = (ms: number) => new Date(Date.now() - ms).toISOString();
const later = (ms: number) => new Date(Date.now() + ms).toISOString();

export function seedDatabase() {
  const users: UserRow[] = [
    { id: 'u-master-1', phone: '+998901234567', name: 'Jasur Toshmatov', role: 'MASTER', status: 'ACTIVE', createdAt: ago(200 * DAY) },
    { id: 'u-master-2', phone: '+998972223344', name: 'Dilshod Rahimov', role: 'MASTER', status: 'ACTIVE', createdAt: ago(150 * DAY) },
    { id: 'u-master-3', phone: '+998993334455', name: 'Sardor Yusupov', role: 'MASTER', status: 'ACTIVE', createdAt: ago(120 * DAY) },
    { id: 'u-master-4', phone: '+998934445566', name: 'Rustam Qodirov', role: 'MASTER', status: 'ACTIVE', createdAt: ago(300 * DAY) },
    { id: 'u-master-5', phone: '+998945556677', name: 'Bekzod Aliyev', role: 'MASTER', status: 'ACTIVE', createdAt: ago(40 * DAY) },
    { id: 'u-master-6', phone: '+998916667788', name: 'Anvar Karimov', role: 'MASTER', status: 'ACTIVE', createdAt: ago(2 * DAY) },
    { id: 'u-owner-1', phone: '+998935551234', name: 'Nodira Xasanova', role: 'USER', status: 'ACTIVE', createdAt: ago(60 * DAY) },
    { id: 'u-owner-2', phone: '+998971112233', name: 'Bobur Saidov', role: 'USER', status: 'ACTIVE', createdAt: ago(30 * DAY) },
    { id: 'u-owner-3', phone: '+998907778899', name: 'Malika Karimova', role: 'USER', status: 'ACTIVE', createdAt: ago(20 * DAY) },
    { id: 'u-owner-4', phone: '+998994445566', name: 'Sherzod Abdullayev', role: 'USER', status: 'ACTIVE', createdAt: ago(10 * DAY) },
    { id: 'u-owner-5', phone: '+998942223344', name: 'Dilnoza Rasulova', role: 'USER', status: 'ACTIVE', createdAt: ago(9 * DAY) },
    { id: 'u-owner-6', phone: '+998908889900', name: 'Kamola Yo‘ldosheva', role: 'USER', status: 'ACTIVE', createdAt: ago(8 * DAY) },
    { id: 'u-owner-7', phone: '+998916667700', name: 'Akmal To‘xtayev', role: 'USER', status: 'ACTIVE', createdAt: ago(5 * DAY) },
    { id: 'u-spam', phone: '+998990000001', name: 'Spam akkaunt', role: 'USER', status: 'BLOCKED', createdAt: ago(3 * DAY) },
  ];


  // Demo work terms; a master who skipped a field keeps the empty default.
  const TERMS: Record<string, Partial<MasterTerms>> = {
    'u-master-1': {
      skills: ['Hammom', 'Oshxona fartugi', 'Keramogranit', 'Mozaika', 'Lazer nivelir', 'Issiq pol'],
      workDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
      workHours: { from: '08:00', to: '19:00' },
      visitFee: 0,
      warrantyMonths: 12,
      teamSize: 2,
      payments: ['CASH', 'CARD', 'TRANSFER'],
      terms: ['OWN_TOOLS', 'CLEANUP', 'CONTRACT'],
      languages: ['uz', 'ru'],
    },
    'u-master-2': {
      skills: ['Elektr shit', 'Kabel tortish', 'Yoritish', 'Avtomat almashtirish', 'Yer ulash'],
      workDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      workHours: { from: '09:00', to: '21:00' },
      visitFee: 50000,
      warrantyMonths: 6,
      teamSize: 1,
      payments: ['CASH', 'CARD'],
      terms: ['OWN_TOOLS', 'MATERIALS'],
      languages: ['uz', 'ru'],
    },
    'u-master-3': {
      skills: ['Osma shift', 'Peregorodka', 'Nisha', 'LED yoritish', 'Knauf'],
      workDays: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
      workHours: { from: '08:00', to: '18:00' },
      visitFee: 0,
      warrantyMonths: 12,
      teamSize: 3,
      payments: ['CASH', 'TRANSFER'],
      terms: ['OWN_TOOLS', 'MATERIALS', 'CLEANUP', 'CONTRACT'],
      languages: ['uz'],
    },
    'u-master-4': {
      skills: ['Truba almashtirish', 'Isitish tizimi', 'Kanalizatsiya', 'Kotyol ulash', 'Unitaz', 'Hovli uy'],
      workDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
      workHours: { from: '08:00', to: '20:00' },
      visitFee: 0,
      warrantyMonths: 24,
      teamSize: 2,
      payments: ['CASH', 'CARD', 'TRANSFER'],
      terms: ['OWN_TOOLS', 'MATERIALS', 'CONTRACT'],
      languages: ['uz', 'ru'],
    },
    'u-master-5': {
      skills: ['Shpaklyovka', 'Bo‘yash', 'Devor tekislash', 'Dekorativ suvoq'],
      workDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
      workHours: { from: '09:00', to: '18:00' },
      visitFee: null,
      warrantyMonths: null,
      teamSize: 1,
      payments: ['CASH'],
      terms: ['OWN_TOOLS'],
      languages: ['uz'],
    },
    'u-master-6': {
      skills: ['Konditsioner o‘rnatish', 'Trassa', 'Freon', 'Tozalash'],
      workDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      workHours: { from: '09:00', to: '20:00' },
      visitFee: 0,
      warrantyMonths: 6,
      teamSize: 2,
      payments: ['CASH', 'CARD'],
      terms: ['OWN_TOOLS', 'MATERIALS', 'CLEANUP'],
      languages: ['uz', 'ru'],
    },
  };

  const master = (
    userId: string,
    category: Category,
    experience: number,
    priceFrom: number,
    priceUnit: PriceUnit,
    districts: string[],
    photos: number,
    videos: number,
    telegram: string,
    about: string,
    services: [string, number, PriceUnit][],
    status: ModStatus = 'ACTIVE',
  ): MasterRow => ({
    ...EMPTY_MASTER_TERMS,
    ...TERMS[userId],
    userId,
    category,
    experience,
    priceFrom,
    priceUnit,
    districts,
    telegram,
    about,
    busy: false,
    status,
    rejection: null,
    media: buildMedia(userId, category, photos, videos),
    services: services.map(([title, price, unit], index) => ({ id: `${userId}-s${index}`, title, price, unit })),
  });

  const masters: MasterRow[] = [
    master('u-master-1', 'TILING', 9, 80000, 'SQUARE_METER', ['yunusobod', 'mirzo-ulugbek'], 7, 2, 'jasur_kafel', 'Hammom va oshxona bo‘yicha 9 yillik tajriba. Kafelni lazer nivelir bilan yotqizaman, choklar bir xil chiqadi.', [['Pol kafeli', 80000, 'SQUARE_METER'], ['Devor kafeli', 110000, 'SQUARE_METER'], ['Smesitel o‘rnatish', 150000, 'PIECE']]),
    master('u-master-2', 'ELECTRICAL', 7, 60000, 'POINT', ['chilonzor', 'yakkasaroy', 'olmazor'], 6, 2, 'dilshod_elektr', 'Kvartira elektr tarmog‘ini to‘liq almashtirish, shit yig‘ish, yoritish.', [['Rozetka/viklyuchatel', 60000, 'POINT'], ['Kabel tortish', 8000, 'METER'], ['Shit yig‘ish', 600000, 'PIECE']]),
    master('u-master-3', 'DRYWALL', 6, 115000, 'SQUARE_METER', ['mirzo-ulugbek', 'yashnobod'], 6, 1, 'sardor_shift', 'Osma shift, peregorodka va nishalar. Knauf profil bilan ishlayman.', [['Osma shift', 115000, 'SQUARE_METER'], ['Peregorodka', 95000, 'SQUARE_METER']]),
    master('u-master-4', 'PLUMBING', 12, 150000, 'POINT', ['yakkasaroy', 'mirobod', 'yunusobod'], 7, 2, 'rustam_santex', 'Truba almashtirish, isitish tizimi va kanalizatsiya.', [['Truba almashtirish', 150000, 'POINT'], ['Unitaz o‘rnatish', 300000, 'PIECE']]),
    master('u-master-5', 'PAINTING', 3, 35000, 'SQUARE_METER', ['sergeli', 'chilonzor'], 6, 0, 'bekzod_boyoq', 'Devor tekislash, shpaklyovka va bo‘yash.', [['Shpaklyovka', 35000, 'SQUARE_METER'], ['Bo‘yash, 2 qatlam', 25000, 'SQUARE_METER']]),
    master('u-master-6', 'AIR_CONDITIONING', 5, 250000, 'PIECE', ['all'], 6, 2, 'anvar_kondi', 'Konditsioner o‘rnatish, trassa, servis va tozalash.', [['O‘rnatish', 250000, 'PIECE'], ['Tozalash', 120000, 'PIECE']], 'PENDING'),
  ];

  const job = (
    id: string,
    ownerId: string,
    category: Category,
    title: string,
    description: string,
    district: string,
    address: string,
    location: GeoPoint,
    area: string,
    budget: string | null,
    start: string,
    age: number,
    photos: number,
    status: JobStatus = 'ACTIVE',
    rejection: Rejection | null = null,
  ): JobRow => ({
    id,
    ownerId,
    category,
    title,
    description,
    district,
    address,
    location,
    area,
    budget,
    start,
    status,
    rejection,
    media: buildMedia(id, category, photos, 0),
    createdAt: ago(age),
    expiresAt: later(30 * DAY - age),
  });

  const jobs: JobRow[] = [
    job('j1', 'u-owner-1', 'TILING', 'Hammomda kafel almashtirish', 'Eski kafelni olib tashlash, pol va devorga yangi kafel. Kafel tayyor, faqat ish kerak.', 'yunusobod', 'Yunusobod 11-mavze, 14-uy', { lat: 41.3643, lng: 69.2869 }, '6 m²', '5–7 mln so‘m', 'Shu hafta', HOUR, 4),
    job('j2', 'u-owner-2', 'ELECTRICAL', '3 xonali kvartira elektr tarmog‘i', 'Eski simlarni to‘liq almashtirish, yangi shit, 24 ta rozetka va yoritish.', 'chilonzor', 'Chilonzor 9-kvartal, 21-uy', { lat: 41.2756, lng: 69.2036 }, '72 m²', null, 'Shu oy', 3 * HOUR, 2),
    job('j3', 'u-owner-3', 'DRYWALL', 'Mehmonxonaga osma shift', 'Ikki qavatli gipsokarton shift, LED yoritish uchun nisha.', 'yakkasaroy', 'Shota Rustaveli ko‘chasi, 45', { lat: 41.2885, lng: 69.2562 }, '22 m²', '3–4 mln so‘m', 'Moslashuvchan', 26 * HOUR, 3),
    job('j4', 'u-owner-4', 'PAINTING', 'Devorlarni shpaklyovka va bo‘yash', '2 xona va koridor. Shpaklyovka va 2 qatlam bo‘yoq.', 'sergeli', 'Sergeli 7-mavze, 30-uy', { lat: 41.2262, lng: 69.2201 }, '85 m²', '4–5 mln so‘m', 'Shu hafta', 30 * HOUR, 2),
    job('j5', 'u-owner-5', 'AIR_CONDITIONING', '2 ta konditsioner o‘rnatish', 'Konditsionerlar sotib olingan. Trassa 3–4 m, 4-qavat.', 'olmazor', 'Qorasaroy ko‘chasi, 112', { lat: 41.3451, lng: 69.2151 }, '2 dona', '800 ming so‘m', 'Tezroq', 2 * DAY, 1),
    job('j6', 'u-owner-6', 'TILING', 'Oshxona fartugiga kafel', 'Fartuk 3 m, balandligi 60 sm. Kafel tayyor.', 'mirzo-ulugbek', 'Buyuk Ipak Yo‘li, 78-uy', { lat: 41.3245, lng: 69.3348 }, '2 m²', '1–1,5 mln so‘m', 'Shu oy', 2 * DAY + HOUR, 2),
    job('j7', 'u-owner-7', 'PLUMBING', 'Hovli uyda santexnika', 'Hammom va oshxonaga yangi trubalar, kotyol ulanishi.', 'yashnobod', 'Taraqqiyot ko‘chasi, 8', { lat: 41.3003, lng: 69.3352 }, '6 nuqta', null, 'Shu oy', 3 * DAY, 5, 'PENDING'),
    job('j8', 'u-owner-1', 'PAINTING', 'Balkon devorini bo‘yash', 'Bo‘yash kerak.', 'yunusobod', 'Yunusobod 11-mavze, 14-uy', { lat: 41.3651, lng: 69.2881 }, '—', null, 'Shu oy', 4 * DAY, 0, 'REJECTED', { reason: 'INSUFFICIENT_INFO', comment: 'Ishni batafsilroq yozing va rasm qo‘shing' }),
    job('j9', 'u-owner-2', 'RENOVATION', '2 xonali kvartirani mukammal ta’mirlash', 'Yangi uy, qora suvoq holatida. Elektr, santexnika, pol, devor va shift — hammasi. Smeta bilan ishlaydigan brigada kerak.', 'mirzo-ulugbek', 'Qorasu-4, 17-uy', { lat: 41.3332, lng: 69.3401 }, '54 m²', '60–75 mln so‘m', 'Keyingi oy', 5 * HOUR, 3),
    job('j10', 'u-owner-3', 'FLOORING', 'Laminat yotqizish, 3 xona', 'Laminat va podlojka sotib olingan. Eski linoleumni olib tashlash kerak, plintus ham.', 'yakkasaroy', 'Bobur ko‘chasi, 12', { lat: 41.2921, lng: 69.2603 }, '48 m²', '2–2,5 mln so‘m', 'Shu hafta', 20 * HOUR, 2),
    job('j11', 'u-owner-5', 'WELDING', 'Hovliga temir darvoza va naves', 'Darvoza 3,5 m, kalitka bilan. Mashina uchun polikarbonat naves 6×4 m.', 'olmazor', 'Sebzor mavzesi, 41-uy', { lat: 41.3392, lng: 69.2244 }, '—', null, 'Shu oy', 2 * DAY + 5 * HOUR, 2),
    job('j12', 'u-owner-6', 'HEATING', 'Kotyol almashtirish va radiatorlar', 'Eski kotyolni ikki konturli kotyolga almashtirish, 6 ta radiator ulash.', 'yashnobod', 'Maxtumquli ko‘chasi, 93', { lat: 41.3078, lng: 69.3205 }, '6 radiator', '3–4 mln so‘m', 'Tezroq', 3 * DAY + 2 * HOUR, 1),
  ];

  const reports: ReportRow[] = [
    { id: 'r1', reporterId: 'u-owner-2', targetType: 'MASTER', targetId: 'u-master-5', reason: 'FRAUD', comment: 'Kelishilgan narxni ish boshlangandan keyin 2 baravar oshirdi.', status: 'OPEN', createdAt: ago(HOUR) },
  ];

  // Demo reviews; a master's rating is computed from these, so u-master-3 has none on purpose.
  // u-owner-1 has reviewed u-master-1 (to show an editable own review) and u-owner-2 has contacted u-master-2 (can review).
  const review = (masterId: string, index: number, score: ReviewScore, authorName: string, text: string, age: number, authorId: string | null = null): ReviewRow => ({
    id: `rv-${masterId}-${index}`,
    masterId,
    authorId,
    authorName,
    score,
    text,
    createdAt: ago(age),
    updatedAt: null,
  });

  const REVIEWS: [string, ReviewScore, string, string, number, string?][] = [
    ['u-master-1', 5, 'Nodira X.', 'Hammomni 4 kunda bitkazdi. Choklar tekis, burchaklar toza. Ishdan keyin hammasini yig‘ishtirib ketdi.', 3 * DAY, 'u-owner-1'],
    ['u-master-1', 5, 'Sanjar M.', 'Kelishilgan narxdan bir so‘m ham oshirmadi. Kafelni lazer bilan tekislab yotqizdi, natija juda chiroyli.', 9 * DAY],
    ['u-master-1', 4, 'Dilnoza R.', 'Ish sifati a’lo, faqat bir kunga kechikib boshladi. Oldindan ogohlantirgani yaxshi bo‘ldi.', 16 * DAY],
    ['u-master-1', 5, 'Otabek Q.', 'Oshxona fartugini mozaika bilan qildirdik. Juda sabrli usta, har bir detalni so‘rab qildi.', 24 * DAY],
    ['u-master-1', 5, 'Madina S.', 'Issiq pol va kafel birga qilindi. Bir yildan beri hech qanday muammo yo‘q.', 40 * DAY],
    ['u-master-1', 5, 'Jahongir T.', 'Tavsiya qilaman. Materialni qayerdan arzon olishni ham maslahat berdi.', 55 * DAY],
    ['u-master-1', 4, 'Lola A.', 'Yaxshi ish. Smesitelni ham o‘rnatib berdi, lekin uni alohida to‘ladik.', 70 * DAY],
    ['u-master-1', 5, 'Bahrom N.', 'Ikkinchi marta chaqiryapmiz, yana mamnunmiz.', 92 * DAY],
    ['u-master-2', 5, 'Aziz K.', 'Butun kvartira simini almashtirdi, shitni chiroyli yig‘di va har bir avtomatni yozib qo‘ydi.', 5 * DAY],
    ['u-master-2', 4, 'Gulnora B.', 'Ishi toza, lekin aytilgan vaqtdan 2 soat kech keldi.', 12 * DAY],
    ['u-master-2', 5, 'Rustam E.', 'Yerga ulashni to‘g‘ri qilib berdi, avvalgi usta buni umuman qilmagan ekan.', 21 * DAY],
    ['u-master-2', 5, 'Shahnoza I.', 'Yoritishni loyiha bo‘yicha qildi, narxi oldindan aniq aytildi.', 33 * DAY],
    ['u-master-2', 4, 'Farrux D.', 'Yaxshi usta. Kabelni devor ichidan olib o‘tishga biroz qimmat oldi.', 47 * DAY],
    ['u-master-4', 5, 'Kamola Y.', 'Kechasi truba yorilganda 40 daqiqada yetib keldi. Rahmat!', 2 * DAY],
    ['u-master-4', 5, 'Ulug‘bek H.', 'Kotyol va radiatorlarni ulab berdi, bosimni tekshirib ko‘rsatdi.', 11 * DAY],
    ['u-master-4', 4, 'Zarina P.', 'Ish yaxshi, lekin keyin chiqindilarni o‘zimiz chiqardik.', 19 * DAY],
    ['u-master-4', 5, 'Sherzod A.', 'Unitaz va rakovina o‘rnatdi, hech qayerdan suv sizmayapti.', 30 * DAY],
    ['u-master-4', 5, 'Nilufar O.', 'Narxi adolatli, ishi tez. Kafolat ham berdi.', 52 * DAY],
    ['u-master-5', 4, 'Javlon S.', 'Devorni yaxshi tekisladi, bo‘yoq rangi aynan kerakli chiqdi.', 6 * DAY],
    ['u-master-5', 3, 'Iroda M.', 'Ish o‘rtacha. Ikkinchi qatlamda dog‘lar qoldi, qayta bo‘yashga to‘g‘ri keldi.', 14 * DAY],
    ['u-master-5', 5, 'Bekzod U.', 'Tez va arzon. Kichik xonalar uchun juda mos usta.', 28 * DAY],
    ['u-master-5', 3, 'Mohira T.', 'Kelishilgan narxni ish boshlangandan keyin oshirdi.', 45 * DAY],
  ];
  const reviews: ReviewRow[] = REVIEWS.map(([masterId, score, name, text, age, authorId], index) => review(masterId, index, score, name, text, age, authorId ?? null));

  const contacts: ContactRow[] = [
    { userId: 'u-owner-1', masterId: 'u-master-1', at: ago(5 * DAY) },
    { userId: 'u-owner-2', masterId: 'u-master-2', at: ago(DAY) },
  ];

  return { users, masters, jobs, reports, reviews, contacts };
}

export type Database = ReturnType<typeof seedDatabase>;

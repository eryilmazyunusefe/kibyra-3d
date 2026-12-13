import type { LandmarkId, LandmarkInfo } from '../types';

/**
 * Master archaeological directory and camera viewpoints for the 10 key sites of Kibyra.
 * Coordinates match the 1 unit = 1 meter analytical terrain layout (-Z North, +X East).
 */
export const KIBYRA_LANDMARKS: LandmarkInfo[] = [
  {
    id: 'overview',
    name: 'Kibyra Antik Kenti — Genel Bakış',
    shortLabel: 'Genel Bakış',
    subtitle: 'Üç Tepeli Teras Kent • Gölhisar, Burdur',
    period: 'MÖ 3. yy – MS 7. yy',
    dimensions: '~380 m × 260 m Anıtsal Çekirdek',
    description:
      'Akdağ eteklerinden Gölhisar Ovası’na hâkim üç tepe üzerine teraslanarak kurulan Kibyra, antik dünyada dört farklı dilin (Lidce, Pisidce, Solymce ve Grekçe) konuşulduğu, demir işçiliği ve gladyatör okullarıyla ün salmış görkemli bir Roma metropolüdür.',
    highlights: [
      '2016 yılından bu yana UNESCO Dünya Mirası Geçici Listesi’nde yer alır.',
      'MS 23 depreminden sonra İmparator Tiberius desteğiyle "Caesarea Cibyra" unvanını almıştır.',
      'Hiçbir anıtın birbirinin manzarasını kapatmadığı kademeli teras şehirciliğinin seçkin örneğidir.',
      'Stadyum, Odeion, Agora, Tiyatro ve Roma Hamamı birbiriyle bağlantılı caddelerle bütünleşir.',
    ],
    mapPos: [15, 10],
    walkPos: [84, 6.6, 10],
    walkLookAt: [-22, 14, 10],
    orbitPos: [115, 78, 95],
    orbitTarget: [-5, 12, 10],
    pinPos: [15, 34, 10],
  },
  {
    id: 'fountain',
    name: 'Anıtsal Çeşme (Tholos Nymphaeum)',
    shortLabel: 'Anıtsal Çeşme',
    subtitle: 'Yuvarlak Planlı Roma Çeşmesi • MS 23',
    period: 'MS 23 (Tiberius Dönemi)',
    dimensions: 'Çap ~15 m • İki Katlı Tholos & Havuz',
    description:
      'Üst Agora’nın batı sınırında yükselen ve MS 23 depreminden hemen sonra İmparator Tiberius döneminde inşa edilen bu eşsiz yuvarlak planlı (tholos) anıtsal çeşme, kente yaklaşık altı yüzyıl boyunca kesintisiz içme suyu dağıtmıştır.',
    highlights: [
      'Merkezdeki kubbeli tholos pavyonu çevreleyen iki katlı sütunlu portiko ve dairesel su havuzundan oluşur.',
      'Böğrüdelik Yaylası’ndan pişmiş toprak künkler ve su kemerleriyle getirilen kaynak suyu aslan başlı çörtenlerden akardı.',
      'Üç Teraslı Agora’ya inen tören ekseninin batı odak noktasını oluşturur.',
    ],
    mapPos: [-22, 10],
    walkPos: [-8, 12.6, 10],
    walkLookAt: [-22, 15.5, 10],
    orbitPos: [-5, 22, 26],
    orbitTarget: [-22, 15.5, 10],
    pinPos: [-22, 23, 10],
  },
  {
    id: 'agora',
    name: 'Üç Teraslı Agora',
    shortLabel: 'Agora',
    subtitle: 'Kademeli Kent Meydanı & Ticaret Stoaları',
    period: 'Geç Helenistik – MS 2. yy',
    dimensions: '118 m × 40 m • 3 Basamaklı Teras',
    description:
      'Kentin siyasal, hukuki ve ticari kalbi olan Agora; batıdan doğuya doğru Üst, Orta ve Alt Agora olmak üzere üç kademeli teras halinde tasarlanmıştır. İki yanında dükkân sıraları (tabernae) ve Dor-İyon düzeninde gölgelikli revaklar (stoa) uzanır.',
    highlights: [
      'Eğimli topografyayı anıtsal istinat duvarları ve geniş merdivenlerle çözen özgün planlamaya sahiptir.',
      'Stoa önlerindeki dükkânlarda demir zanaatı, seramik, deri ve at koşum ticareti yapılırdı.',
      'Batıda Anıtsal Çeşme’ye, doğuda ise Sütunlu Cadde’ye doğrudan bağlanır.',
    ],
    mapPos: [15, 10],
    walkPos: [30, 9.6, 10],
    walkLookAt: [-10, 12.5, 10],
    orbitPos: [58, 28, 36],
    orbitTarget: [15, 9.5, 10],
    pinPos: [15, 18, 10],
  },
  {
    id: 'odeion',
    name: 'Odeion & Medusa Mozaiği',
    shortLabel: 'Odeion & Medusa',
    subtitle: 'Kapalı Meclis / Müzik Salonu & Opus Sectile Mozaik',
    period: 'MS 1. – 2. yy',
    dimensions: '52 m × 48 m • ~3.600 Kişi Kapasiteli',
    description:
      'Anadolu’nun en büyük ve en iyi korunmuş kapalı meclis ve müzik salonlarından (bouleuterion / odeion) biridir. Orkestra zemininde kırmızı, beyaz ve siyah mermerlerin kesme taş tekniğiyle birleştirildiği dünyaca ünlü Medusa Mozaiği yer alır.',
    highlights: [
      'Orkestra merkezindeki opus sectile Medusa başı, yılan saçları ve hipnotik bakışıyla Kibyra’nın simgesidir.',
      'Ön avlu ve doğu girişinde Dionysos temalı taban mozaikleri ile iki katlı cephe düzeni bulunur.',
      '3.600 kişilik yarım daire cavea oturma sıraları hem kent meclisi toplantılarına hem konserlere ev sahipliği yapmıştır.',
      'Kış aylarında mozaiği korumak amacıyla uygulanan koruma örtüsünü aşağıdaki düğmeden açıp kapatabilirsiniz.',
    ],
    mapPos: [-22, 68],
    walkPos: [-11, 15.1, 68],
    walkLookAt: [-22, 15.05, 68],
    orbitPos: [-11, 25, 68],
    orbitTarget: [-22, 15.05, 68],
    pinPos: [-22, 29, 68],
  },
  {
    id: 'stadium',
    name: 'Stadyum — Gladyatörler Arenası',
    shortLabel: 'Stadyum',
    subtitle: 'Anadolu’nun En Görkemli Antik Stadyumlarından',
    period: 'MÖ 1. yy – MS 2. yy',
    dimensions: '200 m Uzunluk • 10.000 – 12.000 Seyirci',
    description:
      'Kentin kuzey yamacına yaslanan U-planlı bu devasa stadyum, Roma İmparatorluk Dönemi’nde atletizm yarışmalarının yanı sıra profesyonel gladyatör müsabakalarına sahne olmuş ve Kibyra’ya "Gladyatörler Şehri" unvanını kazandırmıştır.',
    highlights: [
      'Batı yamaca oturan 21 basamaklı cavea tribünleri günümüze dek neredeyse eksiksiz ulaşmıştır.',
      'Kuzey ucundaki yarım dairesel dönüş (sphendone) ve anıtsal giriş kapısı (propylon) arenayı çerçeveler.',
      'Kentin ünlü gladyatör okullarında (ludus) yetişen dövüşçüler Roma dünyasının dört bir yanında ün kazanmıştır.',
    ],
    mapPos: [-20, -110],
    walkPos: [-20, 10.1, -172],
    walkLookAt: [-20, 12, -80],
    orbitPos: [25, 38, -165],
    orbitTarget: [-20, 14, -105],
    pinPos: [-20, 26, -110],
  },
  {
    id: 'theater',
    name: 'Antik Tiyatro',
    shortLabel: 'Tiyatro',
    subtitle: 'Gölhisar Ovası Manzaralı Greko-Romen Tiyatro',
    period: 'MÖ 2. yy – MS 2. yy',
    dimensions: 'Çap ~94 m • 9.000 – 10.400 Seyirci',
    description:
      'Kentin güney tepesinin doğal eğimine oyulmuş olan tiyatro, Gölhisar Ovası ve gölüne bakan eşsiz bir panoramaya sahiptir. İki diazoma ile ayrılmış oturma basamakları ve çok katlı mermer sahne binası (scaenae frons) ile kentin en yüksek anıtsal yapısıdır.',
    highlights: [
      'Helenistik dönemde yamaca oyularak başlanmış, Roma döneminde yüksek sütunlu sahne binasıyla genişletilmiştir.',
      'At nalı planlı orkestra ve iyi akustiğe sahip cavea sıraları tiyatro oyunları ve halk meclisleri için kullanılmıştır.',
      'Tiyatronun üst basamaklarından tüm Kibyra kent silueti izlenebilir.',
    ],
    mapPos: [-12, 135],
    walkPos: [2, 14.1, 135],
    walkLookAt: [-24, 21, 135],
    orbitPos: [34, 34, 155],
    orbitTarget: [-12, 19, 135],
    pinPos: [-12, 34, 135],
  },
  {
    id: 'street',
    name: 'Sütunlu Cadde & Su Kemeri',
    shortLabel: 'Sütunlu Cadde',
    subtitle: 'Doğu-Batı Tören Yolu & Hidrolik Altyapı',
    period: 'MS 1. – 3. yy',
    dimensions: 'Genişlik ~10 m • Korint Revaklı Tören Aksı',
    description:
      'Doğu Nekropolü ve Zafer Takı’ndan başlayarak Alt Agora’ya yükselen ana tören yoludur. Mermer bloklarla döşeli cadde zemini, iki yanında gölgelikli Korint sütunlu portikoları ve yeraltı su/atık kanallarıyla Roma şehircilik mühendisliğini sergiler.',
    highlights: [
      'Cadde boyunca sıralanan sütun kaideleri ve dükkan cepheleri kente görkemli bir giriş koridoru sunar.',
      'Yolun altından geçen taş drenaj kanalları ve yamacı aşan su kemeri ayakları gelişmiş su yönetimini gösterir.',
      'Geçit törenlerinde tüccarların, rahiplerin ve gladyatör kafilelerinin kullandığı kutsal akstır.',
    ],
    mapPos: [89, 10],
    walkPos: [100, 4.9, 10],
    walkLookAt: [65, 8, 10],
    orbitPos: [115, 18, 30],
    orbitTarget: [86, 7, 10],
    pinPos: [89, 13, 10],
  },
  {
    id: 'bath',
    name: 'Roma Hamamı & Hipokaust',
    shortLabel: 'Roma Hamamı',
    subtitle: 'Anıtsal Termal Kompleks & Palaestra',
    period: 'MS 2. – 3. yy',
    dimensions: '~5.400 m² • Anadolu’nun Büyük Hamamlarından',
    description:
      'Güneydoğu terasında konumlanan devasa Roma Hamamı, soğukluk (frigidarium), ılıklık (tepidarium), sıcaklık (caldarium) salonları ve açık spor avlusuyla (palaestra) kentin günlük sosyal buluşma noktasıydı.',
    highlights: [
      'Zemin altındaki pişmiş toprak tuğla sütuncuklardan (suspensurae) oluşan hipokaust ısıtma sistemi açıkça gözlemlenir.',
      'Fırından (praefurnium) gelen sıcak hava hem zemin altından hem duvar içindeki künklerden (tubuli) dolaştırılırdı.',
      'Tonozlu geniş salonları ve mermer kaplı havuzlarıyla Roma imparatorluk mimarisinin gücünü yansıtır.',
    ],
    mapPos: [68, 78],
    walkPos: [50, 5.1, 78],
    walkLookAt: [78, 9, 78],
    orbitPos: [95, 28, 112],
    orbitTarget: [68, 8, 78],
    pinPos: [68, 17, 78],
  },
  {
    id: 'basilica',
    name: 'Bazilika (Geç Antik Kilise)',
    shortLabel: 'Bazilika',
    subtitle: 'Üç Nefli Erken Bizans Kilisesi',
    period: 'MS 5. – 6. yy',
    dimensions: '36 m × 22 m • Apsisli Üç Nefli Plan',
    description:
      'Orta Agora’nın kuzeyindeki terasta inşa edilen üç nefli bu büyük kilise, Kibyra’nın Geç Antik ve Erken Bizans dönemlerindeki piskoposluk merkezi kimliğini simgeler. Roma sivil yapılarından devşirilen sütunlar narteks ve nef dizilerinde yeniden kullanılmıştır.',
    highlights: [
      'Doğuya bakan yarım dairesel apsis ve iki sıra sütunla ayrılmış geniş orta nef dikkat çeker.',
      'Girişteki narteks bölümü ve vaftizhane eklentileri Anadolu erken Hristiyan mimarisinin izlerini taşır.',
      'Stadyum ile Agora arasındaki ana kuzey bağlantı aksının hemen doğusunda yükselir.',
    ],
    mapPos: [18, -22],
    walkPos: [18, 9.6, -12],
    walkLookAt: [18, 13, -24],
    orbitPos: [42, 24, -2],
    orbitTarget: [18, 12, -22],
    pinPos: [18, 21, -22],
  },
  {
    id: 'necropolis',
    name: 'Nekropol, Zafer Takı & Gladyatör Kabartmaları',
    shortLabel: 'Nekropol',
    subtitle: 'Doğu Kent Kapısı, Anıt Mezarlar & Frizler',
    period: 'MS 1. – 3. yy',
    dimensions: 'Doğu Yaklaşım Yolu Boyunca ~180 m',
    description:
      'Sütunlu Cadde’nin doğu başlangıcında yükselen anıtsal Roma Zafer Takı, ziyaretçileri Doğu Nekropolü’nün arasından geçirerek kente karşılar. Yolun iki yanındaki tapınak cepheli anıt mezarlar ve lahitler arasında kentin dünyaca ünlü gladyatör kabartmaları yer alır.',
    highlights: [
      'Üç kemerli Roma Zafer Takı, kentin anıtsal tören kapısı olarak Gölhisar Ovası’na açılır.',
      'Kuzey ve güney mezarlık alanlarında lahitler, yeraltı oda mezarları (hipoje) ve anıt mezarlar sıralanır.',
      'Nekropolde bulunan kabartmalı gladyatör frizleri (miğfer, kalkan, ağ ve kılıç sahneleri) Kibyra’nın en nadide eserlerindendir.',
    ],
    mapPos: [122, 10],
    walkPos: [132, 3.0, 10],
    walkLookAt: [105, 6.5, 10],
    orbitPos: [148, 18, 28],
    orbitTarget: [116, 6, 10],
    pinPos: [122, 12, 10],
  },
];

const LANDMARK_MAP = new Map<LandmarkId, LandmarkInfo>(
  KIBYRA_LANDMARKS.map((landmark) => [landmark.id, landmark])
);

/**
 * Looks up a Kibyra landmark record by ID, falling back safely to 'overview'.
 */
export function getLandmarkById(id: LandmarkId): LandmarkInfo {
  return LANDMARK_MAP.get(id) ?? KIBYRA_LANDMARKS[0];
}

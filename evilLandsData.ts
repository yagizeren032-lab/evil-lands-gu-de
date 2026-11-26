export type Lang = 'tr' | 'en';

export type HeroClass = 'Warrior' | 'Assassin' | 'Mage' | 'All Classes';
export type ItemSlot = 'Weapon' | 'Armor' | 'Helm' | 'Boots' | 'Accessory';
export type ItemElement = 'Fire' | 'Ice' | 'Electric' | 'Bleeding' | 'Poison / Vampire';
export type UpdateCategory = 'all' | 'gear' | 'runes' | 'events' | 'world';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface UpdateEntry {
  id: string;
  index: string;
  version: string;
  era: LocalizedText;
  category: Exclude<UpdateCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  whatImproved: {
    tr: string[];
    en: string[];
  };
  beforeAfter: {
    label: LocalizedText;
    before: LocalizedText;
    after: LocalizedText;
  };
}

export interface MythicItem {
  id: string;
  baseLegendaryName: string;
  mythicalTitle: LocalizedText;
  heroClass: HeroClass;
  slot: ItemSlot;
  element: ItemElement;
  evolutionStage: string;
  dropSource: LocalizedText;
  keyStats: {
    tr: string;
    en: string;
  };
  skillSynergy: LocalizedText;
  recommendedRuneword: LocalizedText;
  description: LocalizedText;
}

export interface ClassArchetype {
  heroClass: 'Warrior' | 'Assassin' | 'Mage';
  image: string;
  role: LocalizedText;
  signatureItems: string;
  mythicFocus: LocalizedText;
}

export interface ChestEntry {
  id: string;
  name: string;
  trName: string;
  tierLabel: LocalizedText;
  acquisition: LocalizedText;
  legendaryItemRate: string;
  legendaryMatRate: string;
  contents: LocalizedText;
  verdict: LocalizedText;
}

export interface CurrencyGuide {
  id: 'gems' | 'gold';
  name: LocalizedText;
  howToEarn: {
    tr: string[];
    en: string[];
  };
  bestUses: {
    tr: string[];
    en: string[];
  };
  avoidMistakes: {
    tr: string[];
    en: string[];
  };
}

export interface HeroAttribute {
  name: string;
  trName: string;
  priority: LocalizedText;
  effect: LocalizedText;
}

export interface GameSystem {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  capMetric: LocalizedText;
  summary: LocalizedText;
  mechanics: {
    tr: string[];
    en: string[];
  };
}

export interface GearTierStep {
  id: string;
  tier: LocalizedText;
  rankCap: string;
  cpMultiplier: string;
  source: LocalizedText;
  unlockNote: LocalizedText;
}

export interface RealmMap {
  order: string;
  name: string;
  cpRange: string;
  bossName: string;
  primaryDrops: LocalizedText;
  unlockRequirement: LocalizedText;
}

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_evil_lands_1795710216771.jpg';

export const CLASS_ARCHETYPES: ClassArchetype[] = [
  {
    heroClass: 'Warrior',
    image: '/src/assets/images/mythic_warrior_blade_1795710216605.jpg',
    role: {
      tr: 'Yakın Dövüş Tankı & Alan Kontrolü',
      en: 'Melee Bruiser & Frontline Aggro',
    },
    signatureItems: "King's Justice · Iron Jaws · Bravery Battleplate · Eternal Battle",
    mythicFocus: {
      tr: 'R10 Legendary ağır kılıç, balta ve zırhların Mitolojik evrimiyle yüksek Armor, HP ve Shockwave/Shield hasarı.',
      en: 'Evolves R10 Legendary swords, axes, and heavy plates into Mythical tier for peak Armor, HP, and Shockwave sustain.',
    },
  },
  {
    heroClass: 'Assassin',
    image: '/src/assets/images/mythic_assassin_daggers_1795710218068.jpg',
    role: {
      tr: 'Yüksek Kritik, Zehir & Can Çalma',
      en: 'Burst Crit, Poison & Vampire Sustain',
    },
    signatureItems: 'Decapitator · Poison & Vampire Sets · Wild Spirit · Eclipse Amulet',
    mythicFocus: {
      tr: 'Hızlı ikiz silahlar, Old/New Poison ve Vampire setlerinin Mitolojik dönüşümüyle en yüksek tek hedef ve PvP hasarı.',
      en: 'Transforms Poison & Vampire sets plus fast blades into Mythical execution gear with unmatched Attack Speed and Crit.',
    },
  },
  {
    heroClass: 'Mage',
    image: '/src/assets/images/mythic_mage_staff_1795710217498.jpg',
    role: {
      tr: 'Menzilli Ateş & Buz Alan Hasarı (AoE)',
      en: 'Ranged Fire & Ice Elemental AoE',
    },
    signatureItems: "Cataclysm · Grandmage's Staff · Hellfire · Luna Blessing · Ice Finger",
    mythicFocus: {
      tr: 'Ateş ve Buz asaları ile Luna Blessing setini Mitolojik aşamaya taşıyarak Frost Nova, Ice Spikes ve Flaming Meteor çarpanlarını katlar.',
      en: 'Elevates elemental staves and Luna Blessing robes to Mythical tier, scaling Frost Nova, Ice Spikes, and Flaming Meteor.',
    },
  },
];

export const UI_COPY = {
  brand: 'Evil Lands Guide',
  nav: {
    updates: { tr: 'Güncellemeler', en: 'Updates' },
    mythics: { tr: 'Eşya Arşivi', en: 'Gear Vault' },
    economy: { tr: 'Sandık & Ekonomi', en: 'Chests & Economy' },
    systems: { tr: 'Sistemler', en: 'Systems' },
    maps: { tr: 'Haritalar', en: 'Maps' },
  },
  hero: {
    kicker: {
      tr: 'TR / EN GERÇEK OYUN İÇİ EVIL LANDS REHBERİ · GÜNCEL META & VERİTABANI',
      en: 'EN / TR AUTHENTIC EVIL LANDS COMPENDIUM · PATCHES, REAL GEAR & ECONOMY',
    },
    title: {
      tr: 'Her Güncellemede Gelişen Güç, Gerçek Mitolojik Eşyalar, Sandıklar ve Tüm Sistemler',
      en: 'Every Update Evolution, Real In-Game Mythical Gear, Chests, and Core Systems',
    },
    subtitle: {
      tr: 'Rage Quit Games tarafından geliştirilen Evil Lands’in tüm büyük yama sıçramalarını, gerçek Efsanevi eşyaların R10 sonrası Mitolojik (Mythical) evrimini, Veteran/Champion/Warlord sandıklarını, Elmas ve Altın kullanım rehberini ve 13 haritayı inceleyin.',
      en: 'Explore every major Evil Lands patch evolution, how real in-game Legendary gear evolves from Rank 10 into Mythical tier, exact Veteran/Champion/Warlord chest rates, Gold & Gem strategies, and all 13 co-op realms.',
    },
    primaryCta: {
      tr: 'Gerçek Eşyaları İncele',
      en: 'Explore Real Gear',
    },
    secondaryCta: {
      tr: 'Sandık & Elmas Rehberi',
      en: 'Chests & Economy Guide',
    },
  },
  kpis: [
    {
      label: { tr: 'Demirci Üst Sınırı', en: 'Blacksmith Level Cap' },
      value: 'Lv. 35',
      note: { tr: 'Merge, Transform ve Enhance', en: 'Merge, Transform & Enhance' },
    },
    {
      label: { tr: 'Mitolojik Dönüşüm Kuralı', en: 'Mythical Evolution Rule' },
      value: 'Legendary R10+',
      note: { tr: 'Ham düşmez, R10’dan dönüşür', en: 'Evolved from Rank 10 Legendary' },
    },
    {
      label: { tr: 'Haftalık Sandık Zirvesi', en: 'Top Weekly Chest' },
      value: "Warlord's",
      note: { tr: '%2.5 Efsanevi · %10 Materyal', en: '2.5% Legend Item · 10% Mat' },
    },
    {
      label: { tr: 'Oynanabilir Bölgeler', en: 'Playable Realms' },
      value: '13 + PvP',
      note: { tr: 'Skylark Fields → Red Blood Sands', en: 'Skylark Fields → Red Blood Sands' },
    },
  ],
  updatesSection: {
    eyebrow: { tr: '01. YAMA EVRİM KRONİĞİ', en: '01. PATCH EVOLUTION CHRONICLE' },
    title: {
      tr: 'Her Güncellemede Oyunda Neler Gelişti?',
      en: 'What Improved in Every Major Update',
    },
    description: {
      tr: 'Evil Lands’in temel Co-op haritalarından Demirci Seviye 35’e, R10 Efsanevi → Mitolojik eşya dönüşümüne, v4.4 Mitolojik Rün Sözcüklerine ve Haftalık Sandık sistemine kadar geçirdiği tüm kritik gelişimleri filtreleyin.',
      en: 'Trace every structural leap from early co-op islands to Blacksmith Level 35, R10 Legendary-to-Mythical transformation, v4.4 Mythical Runewords, and Divine Challenges.',
    },
    searchPlaceholder: {
      tr: 'Güncelleme, sistem veya özellik ara...',
      en: 'Search patches, systems, or mechanics...',
    },
    filters: {
      all: { tr: 'Tümü', en: 'All' },
      gear: { tr: 'Ekipman & Demirci', en: 'Gear & Crafting' },
      runes: { tr: 'Rün & Yetenekler', en: 'Runes & Skills' },
      events: { tr: 'Etkinlik & Sandık', en: 'Events & Chests' },
      world: { tr: 'Harita & Klanlar', en: 'Maps & Clans' },
    },
    beforeLabel: { tr: 'Önceki Sistem', en: 'Previous State' },
    afterLabel: { tr: 'Güncelleme Sonrası', en: 'Post-Update Evolution' },
    emptyState: {
      tr: 'Seçili filtre veya arama terimiyle eşleşen güncelleme kaydı bulunamadı.',
      en: 'No patch records match the current filter or search query.',
    },
    resetFilter: { tr: 'Filtreyi Sıfırla', en: 'Reset Filters' },
  },
  mythicSection: {
    eyebrow: { tr: '02. GERÇEK OYUN İÇİ EŞYA & MİTOLOJİK EVRİM ARŞİVİ', en: '02. REAL IN-GAME GEAR & MYTHICAL EVOLUTION VAULT' },
    title: {
      tr: 'Oyundaki Gerçek Efsanevi → Mitolojik (Mythical) Eşyalar',
      en: 'Authentic In-Game Legendary → Mythical Equipment',
    },
    description: {
      tr: 'Evil Lands’te Mitolojik eşyalar hayali ayrı isimlerle ham olarak düşmez; oyundaki gerçek Efsanevi (Legendary) silah, zırh, miğfer, çizme ve yüzüklerin Demirci’de R10 sonrası dönüştürülmesiyle Mitolojik seviyeye çıkar. Tüm gerçek parçaları sınıf, yuva ve elemente göre filtreleyin.',
      en: 'In Evil Lands, Mythical items do not drop as raw separate fantasy names—they are forged by upgrading real in-game Legendary weapons, armor, helms, boots, and rings to Rank 10 (R10) and transforming them at the Blacksmith.',
    },
    allClasses: { tr: 'Tüm Sınıflar', en: 'All Classes' },
    allSlots: { tr: 'Tüm Yuvalar', en: 'All Slots' },
    allElements: { tr: 'Tüm Elementler', en: 'All Elements' },
    slotLabels: {
      Weapon: { tr: 'Silah', en: 'Weapon' },
      Armor: { tr: 'Zırh', en: 'Armor' },
      Helm: { tr: 'Miğfer', en: 'Helm' },
      Boots: { tr: 'Çizme', en: 'Boots' },
      Accessory: { tr: 'Yüzük & Tılsım', en: 'Ring & Amulet' },
    },
    elementLabels: {
      Fire: { tr: 'Ateş (Fire)', en: 'Fire' },
      Ice: { tr: 'Buz (Ice)', en: 'Ice' },
      Electric: { tr: 'Elektrik (Electric)', en: 'Electric' },
      Bleeding: { tr: 'Kanama (Bleeding)', en: 'Bleeding' },
      'Poison / Vampire': { tr: 'Zehir / Vampir', en: 'Poison / Vampire' },
    },
    inspectBtn: { tr: 'Detayı Gör', en: 'Inspect' },
    compareAdd: { tr: 'Karşılaştır', en: 'Compare' },
    compareRemove: { tr: 'Seçildi', en: 'Selected' },
    compareTrayTitle: { tr: 'Karşılaştırma', en: 'Comparison' },
    compareNow: { tr: 'Yan Yana Karşılaştır', en: 'Compare Side by Side' },
    clearCompare: { tr: 'Temizle', en: 'Clear' },
    evolutionLabel: { tr: 'Mitolojik Dönüşüm Yolu', en: 'Mythical Evolution Path' },
    runewordLabel: { tr: 'Rün & Yetenek Uyumu', en: 'Rune & Skill Synergy' },
    dropSourceLabel: { tr: 'Düşme & Elde Etme Kaynağı', en: 'Drop & Acquisition Source' },
    closeBtn: { tr: 'Kapat', en: 'Close' },
  },
  economySection: {
    eyebrow: { tr: '03. SANDIKLAR, ELMAS, ALTIN VE ÖZELLİK PUANLARI', en: '03. CHESTS, GEMS, GOLD & HERO ATTRIBUTES' },
    title: {
      tr: 'Oyundaki Sandık İsimleri, Elmas ve Altın Kullanım Rehberi',
      en: 'In-Game Chests, Gems (Diamonds), Gold & Attribute Priorities',
    },
    description: {
      tr: 'Veteran’s, Champion’s ve Warlord’s sandıklarının gerçek düşme oranlarını; Elmas (Gems) ve Altının (Gold) tam olarak nerede harcanıp nerede harcanmaması gerektiğini inceleyin.',
      en: 'Understand exact drop odds across Free, Wooden, Veteran’s, Champion’s, Warlord’s, and 2,500-Gem Material Chests—plus where to spend Gems, Gold, and Attribute points.',
    },
    chestsTitle: { tr: 'Oyundaki Gerçek Sandık Türleri ve Oranları', en: 'In-Game Chest Tiers & Drop Rates' },
    currenciesTitle: { tr: 'Elmas (Gems) ve Altın (Gold) Ne İşe Yarar?', en: 'What Gems (Diamonds) & Gold Are Used For' },
    attributesTitle: { tr: '4 Temel Karakter Özelliği (Attributes) Dağılımı', en: '4 Core Hero Attributes Priority' },
  },
  systemsSection: {
    eyebrow: { tr: '04. OYUN SİSTEMLERİ ANSİKLOPEDİSİ', en: '04. CORE GAME SYSTEMS' },
    title: {
      tr: 'Evil Lands’te Hangi Sistemler Var?',
      en: 'Core Progression, Combat & Economy Systems',
    },
    description: {
      tr: 'Karakter gelişimi altı ana sistemin birbirini beslemesiyle ilerler: Demirci (Lv. 35) & Birleştirme ekonomisi, Rün Ustası, Ortak Hesap Kasası, 13 Co-op Bölge, Haftalık Etkinlikler ve Klan/Pet mekanikleri.',
      en: 'Character power scales through six interconnected pillars: the Level 35 Blacksmith & Merge economy, Runemaster engraving, shared multi-class vault, 13 Co-op realms, weekly events, and Clans/Pets.',
    },
    ladderTitle: {
      tr: 'Eşya Nadirlik Merdiveni ve Mitolojik Dönüşüm Akışı',
      en: 'Equipment Rarity Ladder & Mythical Evolution Flow',
    },
    ladderSubtitle: {
      tr: 'Her aşamaya tıklayarak yükseltme tavanını, CP çarpanını ve kaynak akışını görün.',
      en: 'Select any tier below to inspect its upgrade ceiling, CP multiplier, and crafting source.',
    },
  },
  mapsSection: {
    eyebrow: { tr: '05. HARİTA VE BÖLGE İLERLEMESİ', en: '05. REALM PROGRESSION & FARMING' },
    title: {
      tr: '13 Co-op Haritası ve PvP Adası Rehberi',
      en: '13 Co-op Realms & PvP Island Directory',
    },
    description: {
      tr: 'Ana görev zincirini ve bölüm sonu bossunu tamamlayarak bir sonraki bölgeyi açın. Snowshard Keep rün ve Ice Finger yüzüğü, ileri haritalar ise Efsanevi/Mitolojik materyal farmı için kritiktir.',
      en: 'Clear story quests and the final boss in each zone to unlock the next realm. Snowshard Keep anchors Rune & Ice Finger farming, while late-game realms feed Mythical upgrades.',
    },
    columns: {
      order: { tr: 'Sıra', en: 'Realm' },
      name: { tr: 'Bölge Adı', en: 'Region Name' },
      cp: { tr: 'Önerilen CP', en: 'Recommended CP' },
      boss: { tr: 'Bölge Bossu', en: 'Final Boss' },
      drops: { tr: 'Öne Çıkan Ganimet & Sistem', en: 'Key Drops & Farming Focus' },
    },
  },
  footer: {
    note: {
      tr: 'Evil Lands Guide — Gerçek oyun içi eşyalar, sandıklar, elmas/altın ekonomisi ve yama takibi için çift dilli (TR / EN) rehber.',
      en: 'Evil Lands Guide — Bilingual (EN / TR) compendium grounded in real in-game items, chests, currencies, and patch history.',
    },
    backToTop: { tr: 'Yukarı Dön', en: 'Back to Top' },
  },
};

export const UPDATE_CHRONICLES: UpdateEntry[] = [
  {
    id: 'v4-6',
    index: '01',
    version: 'v4.6+',
    era: { tr: 'Güncel Endgame Meta', en: 'Current Endgame Era' },
    category: 'events',
    categoryLabel: { tr: 'Etkinlik & Sandık', en: 'Events & Chests' },
    title: {
      tr: 'Haftalık Görev Sandıkları & Mitolojik Güç Dengesi',
      en: 'Weekly Quest Chests & Mythical Endgame Balance',
    },
    summary: {
      tr: 'Haftalık Görev (Weekly Quests) üzerinden kazanılan Veteran’s, Champion’s ve Warlord’s sandıklarının ödül dengesi, Klan İtibarı (Clan Reputation) katkısı ve son harita boss düşme oranları optimize edildi.',
      en: 'Tuned Weekly Quest payout pacing across Veteran’s, Champion’s, and Warlord’s Chests alongside Clan Reputation rewards and late-game Mythical material drops.',
    },
    whatImproved: {
      tr: [
        'Warlord’s Chest (%2.5 Efsanevi eşya, %10 Efsanevi materyal) ve Champion’s Chest (%1.5 eşya, %7.5 materyal) ödül döngüsü netleştirildi.',
        'Warrior, Assassin ve Mage sınıflarının R10 sonrası Mitolojik silah ve zırh ölçeklemeleri dengelendi.',
        'Red Blood Sands ve Jungle of Sorrows elit yaratıklarından düşen materyal yoğunluğu iyileştirildi.',
      ],
      en: [
        'Refined Weekly Quest chest rewards—Warlord’s Chest (2.5% Legendary item / 10% Legendary mat) and Champion’s Chest (1.5% / 7.5%).',
        'Balanced Mythical scaling across Warrior, Assassin, and Mage endgame builds.',
        'Improved elite spawn cadence and high-tier material drops in Jungle of Sorrows and Red Blood Sands.',
      ],
    },
    beforeAfter: {
      label: { tr: 'Haftalık Sandık & Materyal Akışı', en: 'Weekly Chest & Material Loop' },
      before: {
        tr: 'Düşük olasılıklı rastgele sandık ödülleri ve yavaş Klan İtibarı artışı',
        en: 'Slower Legendary material acquisition with limited weekly progression clarity',
      },
      after: {
        tr: 'Veteran → Champion → Warlord sandıklarıyla kademeli Efsanevi/Mitolojik beslemesi',
        en: 'Structured Veteran → Champion → Warlord chest milestones feeding Mythical crafting',
      },
    },
  },
  {
    id: 'v4-5',
    index: '02',
    version: 'v4.5',
    era: { tr: 'Etkinlik Genişlemesi', en: 'Competitive Events Update' },
    category: 'events',
    categoryLabel: { tr: 'Etkinlik & Sandık', en: 'Events & Chests' },
    title: {
      tr: 'Divine Challenges (İlahi Sınavlar) & Champion Invasions',
      en: 'Divine Challenges & Champion Invasion Weekends',
    },
    summary: {
      tr: 'Grup ortalama CP değerine göre ölçeklenen solo sıralamalı Divine Challenges zindanları ve %50 artırılmış Şampiyon doğuş oranlı hafta sonu istilaları oyuna eklendi.',
      en: 'Expanded recurring events with CP-scaled solo ranked Divine Challenges and weekend Champion Invasions featuring +50% Champion spawn rates.',
    },
    whatImproved: {
      tr: [
        'Divine Challenges: Oyuncunun Combat Power grubuna göre adil eşleştirme sunan solo sıralamalı sınav modu eklendi.',
        'Champion Invasions: Hafta sonu etkinliklerinde elit Şampiyon yaratıkların doğma oranı +%50 artırıldı.',
        'Frost Nova, Ice Spikes ve Shockwave gibi alan kontrolü yeteneklerinin dalga temizleme zamanlamaları iyileştirildi.',
      ],
      en: [
        'Divine Challenges introduced solo ranked trial runs scaled dynamically to group average Combat Power.',
        'Champion Invasions boosted Champion enemy spawn rates by +50% during weekend loot hunts.',
        'Refined AoE and crowd-control timings (Frost Nova, Ice Spikes, Shockwave) for dense waves.',
      ],
    },
    beforeAfter: {
      label: { tr: 'Hafta Sonu Farm Döngüsü', en: 'Weekend Farming Loop' },
      before: {
        tr: 'Standart harita rotasyonu ile sınırlı elit avı',
        en: 'Standard co-op map grinding with fixed elite spawn rates',
      },
      after: {
        tr: '+%50 Şampiyon doğuşu ve sıralamalı Divine Challenge ödülleri',
        en: '+50% Champion spawn density plus ranked Divine Challenge milestones',
      },
    },
  },
  {
    id: 'v4-4',
    index: '03',
    version: 'v4.4',
    era: { tr: 'Rün & Yetenek Devrimi', en: 'Runeword Overhaul' },
    category: 'runes',
    categoryLabel: { tr: 'Rün & Yetenekler', en: 'Runes & Skills' },
    title: {
      tr: 'Mitolojik Rün Sözcükleri (Mythical Runewords) & Rün Ustası',
      en: 'Mythical Runewords & Runemaster Expansion',
    },
    summary: {
      tr: 'v4.4.0 yaması, sınıfa özel Mitolojik Rün Sözcüklerini (örn. Scorching Ring, Rune Lok dizilimleri) ve Runemaster NPC üzerinden yetenek mutasyonlarını getirdi.',
      en: 'Version 4.4.0 introduced class-tailored Mythical Runewords via the Runemaster NPC, transforming active skills such as Frost Nova, Ice Spikes, Blood Dance, and Fiery Ring.',
    },
    whatImproved: {
      tr: [
        'Mitolojik Rün Sözcükleri: Frost Nova, Ice Spikes, Blood Dance, Shockwave, Blessing of Ice ve Flaming Meteor yeteneklerinin alan ve hasar yapısını güçlendirdi.',
        'Rün Ustası (Runemaster) NPC aracılığıyla Rare, Epic, Legendary ve Mythical rün sözcükleri işlenebilir hale geldi.',
        'Snowshard Keep haritası rün ve Ice Finger yüzüğü farmı için ana merkez oldu.',
      ],
      en: [
        'Added Mythical Runewords modifying Frost Nova, Ice Spikes, Blood Dance, Shockwave, Blessing of Ice, and Flaming Meteor.',
        'Expanded Runemaster NPC engraving from Rare/Epic up to Legendary and Mythical Runeword tiers.',
        'Cemented Snowshard Keep as a premier Rune and Ice Finger farming hub.',
      ],
    },
    beforeAfter: {
      label: { tr: 'Yetenek Özelleştirme', en: 'Skill Customization' },
      before: {
        tr: 'Sabit yetenek davranışları ve yalnızca temel stat artışı',
        en: 'Fixed active skill behavior with flat stat scaling only',
      },
      after: {
        tr: 'Yetenek şeklini ve element etkisini değiştiren Mitolojik Rün Sözcükleri',
        en: 'Build-defining Mythical Runewords altering AoE radius, CC duration, and burst damage',
      },
    },
  },
  {
    id: 'v4-2',
    index: '04',
    version: 'v4.2',
    era: { tr: 'Mitolojik Eşya Çağı', en: 'Mythic Tier Era' },
    category: 'gear',
    categoryLabel: { tr: 'Ekipman & Demirci', en: 'Gear & Crafting' },
    title: {
      tr: 'Legendary R10 → Mitolojik (Mythical) Dönüşüm & Demirci Lv. 35',
      en: 'Legendary R10 → Mythical Evolution & Blacksmith Lv. 35',
    },
    summary: {
      tr: 'Oyundaki gerçek Legendary eşyalar (King’s Justice, Cataclysm, Bravery Battleplate, Luna Blessing vb.) R10 seviyesine çıkarıldıktan sonra Mitolojik (Mythical) aşamaya dönüştürülebilir oldu.',
      en: 'Unlocked the Mythical tier above Legendary: players reinforce real Legendary gear to Rank 10 (R10) and Transform it at a Blacksmith upgraded up to Level 35.',
    },
    whatImproved: {
      tr: [
        'Transform (Dönüştürme): R10 Legendary silah, zırh, miğfer, çizme ve yüzükler Mitolojik aşamaya yükseltilebilir hale geldi.',
        'Demirci maksimum seviyesi 35’e çıkarıldı; günlük satın alınabilir materyal kapasitesi ve geliştirme tavanı büyüdü.',
        'Mitolojik aşamaya geçen eşyalar ek güçlendirme yuvaları ve çok daha yüksek CP çarpanı kazandı.',
      ],
      en: [
        'Introduced R10 Legendary-to-Mythical Transformation across weapons, armor, helms, boots, and rings.',
        'Raised Blacksmith max level to 35, increasing daily purchasable material stock and enhancement caps.',
        'Unlocked post-transformation Mythical enhancements pushing Combat Power into the millions.',
      ],
    },
    beforeAfter: {
      label: { tr: 'Maksimum Ekipman Tavanı', en: 'Max Gear Ceiling' },
      before: {
        tr: 'Legendary R10 seviyesinde duran ekipman gücü',
        en: 'Progression plateaued at Rank 10 Legendary gear',
      },
      after: {
        tr: 'Mevcut Legendary eşyaların Mitolojik (Mythical) aşamaya evrimi + Lv. 35 Demirci',
        en: 'R10 Legendary evolution into Mythical tier + Blacksmith Lv. 35 scaling',
      },
    },
  },
  {
    id: 'v4-0',
    index: '05',
    version: 'v4.0',
    era: { tr: 'Zanaatkarlık Revizyonu', en: 'Crafting Overhaul' },
    category: 'gear',
    categoryLabel: { tr: 'Ekipman & Demirci', en: 'Gear & Crafting' },
    title: {
      tr: 'Merge (Birleştirme) & Dismantle (Parçalama) Ekonomisi',
      en: 'The Merge System & Gear Dismantling Economy',
    },
    summary: {
      tr: 'Düşük nadirlikteki materyalleri Common → Rare → Epic → Legendary → Mythic sırasıyla birleştirme ve fazla eşyaları parçalayarak geliştirme tozu/parçası elde etme sistemi geldi.',
      en: 'Rebuilt the Blacksmith around Merge, Transform, and Enhance—allowing Common-to-Mythic material merging and full gear dismantling.',
    },
    whatImproved: {
      tr: [
        'Materyal Birleştirme (Merge): Alt kademe materyallerin üst nadirliğe (Mythic’e kadar) birleştirilmesi sağlandı.',
        'Parçalama (Dismantle): Gereksiz eşyaları yok pahasına satmak yerine Elemental Dust, Elven Steel ve parçalara ayırma eklendi.',
        'Kopya Eşya Yükseltme: Envanterde aynı eşyanın kopyalarını toplayarak eşya seviyesini artırma sistemi oturdu.',
      ],
      en: [
        'Material Merge chain: Upgrade Common → Rare → Epic → Legendary → Mythic crafting resources.',
        'Dismantle loop: Convert surplus drops into Elemental Dust, leather, and Blacksmith parts instead of low gold.',
        'Duplicate gear leveling lets identical drops boost your active item level efficiently.',
      ],
    },
    beforeAfter: {
      label: { tr: 'Ganimet Ekonomisi', en: 'Loot Economy' },
      before: {
        tr: 'Fazla ganimetlerin yalnızca düşük altına satılması',
        en: 'Excess gear only sold for minimal Gold coins',
      },
      after: {
        tr: 'Her düşen parçanın Mitolojik evrim materyaline dönüşmesi',
        en: 'Every dropped item fuels Merge, Dismantle, and Reinforcement progression',
      },
    },
  },
  {
    id: 'v3-0',
    index: '06',
    version: 'v3.x',
    era: { tr: 'Dünya & Klan Genişlemesi', en: 'Realms & Social Expansion' },
    category: 'world',
    categoryLabel: { tr: 'Harita & Klanlar', en: 'Maps & Clans' },
    title: {
      tr: '13 Co-op Haritası, Klanlar, Evcil Hayvanlar (Pets) & Ortak Kasa',
      en: '13-Realm World Expansion, Clans, Pets & Shared Account Vault',
    },
    summary: {
      tr: 'Skylark Fields’tan Red Blood Sands’e uzanan 13 bölge, PvP Adası, Klan sistemi, yoldaş Petler ve 3 sınıf arası ortak altın/envanter yapısı oyunun temelini oluşturdu.',
      en: 'Expanded campaign maps up to Red Blood Sands while establishing Clans, Companion Pets, PvP Island, and account-wide shared inventory across all three classes.',
    },
    whatImproved: {
      tr: [
        'Snowshard Keep, Jungle of Sorrows ve Red Blood Sands ile 13 Co-op haritasına ulaşıldı.',
        'Ortak Hesap Kasası: Altın ve envanter Warrior, Assassin ve Mage arasında ortak hale getirildi.',
        'Klanlar (Clans) ve Evcil Hayvanlar (Pets) ile grup koordinasyonu ve yol arkadaşı özelleştirmesi eklendi.',
      ],
      en: [
        'Added endgame maps including Snowshard Keep, Jungle of Sorrows, and Red Blood Sands plus PvP Island.',
        'Shared Inventory & Gold across Warrior, Assassin, and Mage made multi-class progression seamless.',
        'Introduced Clans (with Clan Reputation) and Companion Pets.',
      ],
    },
    beforeAfter: {
      label: { tr: 'Sınıf & Harita Kapsamı', en: 'World & Account Scope' },
      before: {
        tr: 'Erken haritalar ve sınıflar arası izole kaynaklar',
        en: 'Early campaign zones with isolated character inventories',
      },
      after: {
        tr: '13 aşamalı dünya, PvP Adası, Klanlar ve ortak hesap ekonomisi',
        en: '13 sequential realms, PvP Island, Clans, Pets, and unified account stash',
      },
    },
  },
];

export const MYTHIC_ITEMS: MythicItem[] = [
  {
    id: 'item-kings-justice',
    baseLegendaryName: "King's Justice",
    mythicalTitle: {
      tr: "King's Justice (Mythical Evrim)",
      en: "King's Justice (Mythical Evolution)",
    },
    heroClass: 'Warrior',
    slot: 'Weapon',
    element: 'Electric',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: "Garden of the Gods ve üzeri haritalar · Champion & Warlord's Chest",
      en: "Garden of the Gods+ realms · Champion's & Warlord's Chests",
    },
    keyStats: {
      tr: 'Yüksek Fiziksel & Elektrik Hasarı · Kritik Çarpanı · Shockwave Ölçeklemesi',
      en: 'High Physical & Electric Attack · Crit Multiplier · Shockwave Scaling',
    },
    skillSynergy: {
      tr: 'Savaşçının Shockwave ve elektrik temelli alan saldırılarında kitle kontrolü ile sürekli DPS sağlar.',
      en: 'Amplifies Warrior melee cleave and electric burst damage across multi-mob pulls.',
    },
    recommendedRuneword: {
      tr: 'Electric / Shockwave odaklı Legendary & Mythical Rün Sözcükleri',
      en: 'Electric & Shockwave Legendary / Mythical Runewords',
    },
    description: {
      tr: "Evil Lands’in en bilinen elektrik elementli Warrior silahıdır. R10 seviyesine güçlendirildikten sonra Demirci’de Mitolojik aşamaya dönüştürülerek son seviye PvE ve boss baskınlarında ana silah olarak kullanılır.",
      en: "One of Evil Lands' signature Electric Warrior weapons. Once reinforced to Rank 10 and Transformed at the Blacksmith, it serves as a premier endgame Mythical blade.",
    },
  },
  {
    id: 'item-iron-jaws',
    baseLegendaryName: 'Iron Jaws',
    mythicalTitle: {
      tr: 'Iron Jaws (Mythical Evrim)',
      en: 'Iron Jaws (Mythical Evolution)',
    },
    heroClass: 'Warrior',
    slot: 'Weapon',
    element: 'Fire',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'İleri Co-op Bossları · Haftalık Sandıklar',
      en: 'Late Co-op Bosses · Weekly Quest Chests',
    },
    keyStats: {
      tr: 'Ateş Elementi Saldırı Gücü · Yüksek Taban Hasar · Yakıcı Etki',
      en: 'Fire Elemental Attack · Heavy Base Damage · Burn Scaling',
    },
    skillSynergy: {
      tr: 'Bravery Battleplate ve Burning Honor ile tam Ateş (Fire) Warrior seti sinerjisi oluşturur.',
      en: 'Pairs directly with Bravery Battleplate and Burning Honor for a full Fire Warrior build.',
    },
    recommendedRuneword: {
      tr: 'Ateş Hasarı & Yakın Dövüş Güçlendirme Rünleri',
      en: 'Fire Mastery & Melee Amplification Runewords',
    },
    description: {
      tr: 'Ateş elementli Warrior dizilimlerinin çekirdek Efsanevi silahıdır. R10 sonrası Mitolojik dönüşümüyle yüksek CP boss savaşlarında istikrarlı yakma ve ağır vuruş hasarı üretir.',
      en: 'Core Fire-aligned Legendary weapon for Warrior builds. Transforming it from R10 into Mythical scales fire mastery and heavy frontline hits.',
    },
  },
  {
    id: 'item-decapitator',
    baseLegendaryName: 'Decapitator',
    mythicalTitle: {
      tr: 'Decapitator (Mythical Evrim)',
      en: 'Decapitator (Mythical Evolution)',
    },
    heroClass: 'Warrior',
    slot: 'Weapon',
    element: 'Bleeding',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: "Yüksek Seviye Haritalar · Warlord's Chest",
      en: "High-Tier Realms · Warlord's Chest",
    },
    keyStats: {
      tr: 'Kanama (Bleeding) Hasarı · Yüksek Kritik · Zamanla Hasar (DoT)',
      en: 'Bleeding Damage · High Critical Rate · Sustained DoT',
    },
    skillSynergy: {
      tr: 'Wild Spirit miğferi ile Kanama (Bleeding) etkisini birleştirerek uzun boss dövüşlerinde ekstra DPS üretir.',
      en: 'Combines with Wild Spirit helm to stack persistent Bleeding ticks on high-HP bosses.',
    },
    recommendedRuneword: {
      tr: 'Kanama & Kritik Hasar Rün Sözcükleri',
      en: 'Bleeding & Critical Damage Runewords',
    },
    description: {
      tr: 'Evil Lands’in klasik Kanama (Bleeding) elementli Efsanevi silahıdır. R10’dan Mitolojik seviyeye çıkarıldığında elit yaratıklarda ve PvP arenasında ağır kanama hasarı bırakır.',
      en: 'Classic Bleeding-elemental Legendary weapon in Evil Lands. Evolved to Mythical at R10, it shreds elite targets with sustained bleed ticks.',
    },
  },
  {
    id: 'item-cataclysm',
    baseLegendaryName: 'Cataclysm',
    mythicalTitle: {
      tr: 'Cataclysm (Mythical Evrim)',
      en: 'Cataclysm (Mythical Evolution)',
    },
    heroClass: 'Mage',
    slot: 'Weapon',
    element: 'Ice',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Snowshard Keep & Endgame Bosslar · Sandıklar',
      en: 'Snowshard Keep & Endgame Bosses · Chests',
    },
    keyStats: {
      tr: 'Buz Elementi Büyü Gücü · Yavaşlatma/Dondurma · AoE Çarpanı',
      en: 'Ice Elemental Spell Power · Freeze/Slow Control · AoE Scaling',
    },
    skillSynergy: {
      tr: 'Frost Nova, Ice Spikes ve Blessing of Ice yeteneklerini merkeze alan Buz Büyücüsü (Ice Mage) için birincil silahtır.',
      en: 'Signature weapon for Ice Mage builds built around Frost Nova, Ice Spikes, and Blessing of Ice.',
    },
    recommendedRuneword: {
      tr: 'v4.4 Frost Nova & Ice Spikes Mitolojik Rün Sözcükleri',
      en: 'v4.4 Frost Nova & Ice Spikes Mythical Runewords',
    },
    description: {
      tr: 'Buz Büyücülerinin vazgeçilmez Efsanevi silahı Cataclysm, R10 sonrası Mitolojik aşamaya dönüştürüldüğünde harita temizliği ve Snowshard Keep rün farmında rakipsiz kitle kontrolü sağlar.',
      en: "The quintessential Ice Mage Legendary weapon. Evolving Cataclysm from R10 to Mythical maximizes freeze control and AoE clear speed.",
    },
  },
  {
    id: 'item-grandmage-staff',
    baseLegendaryName: "Grandmage's Staff / Hellfire",
    mythicalTitle: {
      tr: "Grandmage's Staff & Hellfire (Mythical Evrim)",
      en: "Grandmage's Staff & Hellfire (Mythical Evolution)",
    },
    heroClass: 'Mage',
    slot: 'Weapon',
    element: 'Fire',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: "Red Blood Sands / Jungle of Sorrows · Warlord's Chest",
      en: "Red Blood Sands / Jungle of Sorrows · Warlord's Chest",
    },
    keyStats: {
      tr: 'Yüksek Ateş Büyü Gücü · Bekleme Süresi Azaltma · Meteor Hasarı',
      en: 'High Fire Spell Power · Cooldown Reduction · Meteor Burst',
    },
    skillSynergy: {
      tr: 'Flaming Meteor ve ateş bazlı alan büyülerinin patlama hasarını en üst düzeye çıkarır.',
      en: 'Supercharges Flaming Meteor and Fire Mage AoE bursts against clustered waves.',
    },
    recommendedRuneword: {
      tr: 'Scorching Ring & Flaming Meteor Mitolojik Rün Sözcüğü',
      en: 'Scorching Ring & Flaming Meteor Mythical Runewords',
    },
    description: {
      tr: "Ateş odaklı Büyücü (Fire Mage) oyuncuları için en güçlü iki Efsanevi asa çizgisidir. R10 seviyesinden Mitolojik aşamaya çıkarıldığında maksimum büyü DPS’i sunar.",
      en: 'Premier Fire Mage staves in Evil Lands. Upgrading from R10 Legendary to Mythical unlocks peak spell damage output.',
    },
  },
  {
    id: 'item-assassin-poison-vamp-blades',
    baseLegendaryName: 'Venom & Vampire Legendary Blades',
    mythicalTitle: {
      tr: 'Poison & Vampire Suikastçı Silahları (Mythical Evrim)',
      en: 'Poison & Vampire Assassin Blades (Mythical Evolution)',
    },
    heroClass: 'Assassin',
    slot: 'Weapon',
    element: 'Poison / Vampire',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Yüksek Seviye Co-op Haritaları & Haftalık Sandıklar',
      en: 'Endgame Co-op Realms & Weekly Quest Chests',
    },
    keyStats: {
      tr: 'Saldırı Hızı · Kritik Şansı · Zehir DoT / Can Çalma (Lifesteal)',
      en: 'Attack Speed · Critical Chance · Poison DoT / Vampire Lifesteal',
    },
    skillSynergy: {
      tr: 'Blood Dance yeteneği ve hızlı kombo zincirleriyle hem boss eritmede hem PvP Adası’nda üstünlük sağlar.',
      en: 'Synergizes with Blood Dance and multi-strike bursts for solo boss kills and PvP Island duels.',
    },
    recommendedRuneword: {
      tr: 'Blood Dance & Zehir/Can Çalma Mitolojik Rün Sözcükleri',
      en: 'Blood Dance & Poison/Lifesteal Mythical Runewords',
    },
    description: {
      tr: 'Assassin sınıfı yüksek saldırı hızı ve Zehir (Poison) ya da Vampir/Can Çalma (Vamp) mekanikleri üzerine kuruludur. R10 sonrası Mitolojik evrimle oyundaki en hızlı tek hedef eritme gücüne ulaşır.',
      en: 'Assassin weapons scale Attack Speed, Critical bursts, and Poison or Vampire Lifesteal. Mythical evolution from R10 delivers unmatched single-target DPS.',
    },
  },
  {
    id: 'item-bravery-battleplate',
    baseLegendaryName: 'Bravery Battleplate',
    mythicalTitle: {
      tr: 'Bravery Battleplate / Great Bravery (Mythical Evrim)',
      en: 'Bravery Battleplate / Great Bravery (Mythical Evolution)',
    },
    heroClass: 'Warrior',
    slot: 'Armor',
    element: 'Fire',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: "Yüksek Haritalar · Veteran / Champion / Warlord's Chest",
      en: "Endgame Realms · Veteran / Champion / Warlord's Chests",
    },
    keyStats: {
      tr: 'Çok Yüksek Can (HP) · Fiziksel Zırh · Ateş Direnci & Güçlendirmesi',
      en: 'Massive Health Pool · Heavy Armor · Fire Synergy',
    },
    skillSynergy: {
      tr: 'Warrior oyuncularının yüksek CP haritalarda ve Divine Challenges dalgalarında ayakta kalmasını sağlar.',
      en: 'Anchors Warrior survivability in high-CP Divine Challenges and boss tanking.',
    },
    recommendedRuneword: {
      tr: 'Savunma & Ateş Kalkanı Rünleri',
      en: 'Defensive & Fire Resistance Runewords',
    },
    description: {
      tr: 'Oyundaki en ikonik Warrior Efsanevi göğüs zırhlarından biridir. R10’a yükseltilip Mitolojik aşamaya dönüştürüldüğünde devasa HP ve Zırh kazandırır.',
      en: 'One of Evil Lands’ most iconic Fire-aligned Legendary Warrior chestplates, granting massive HP and armor once transformed to Mythical.',
    },
  },
  {
    id: 'item-luna-blessing',
    baseLegendaryName: 'Luna Blessing (Lunar Blessing)',
    mythicalTitle: {
      tr: 'Luna Blessing Zırhı (Mythical Evrim)',
      en: 'Luna Blessing Armor (Mythical Evolution)',
    },
    heroClass: 'Mage',
    slot: 'Armor',
    element: 'Ice',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Snowshard Keep & İleri Bölgeler',
      en: 'Snowshard Keep & Late Realms',
    },
    keyStats: {
      tr: 'Buz Elementi Uyumu · Zırh & Can · Büyücü Hayatta Kalma Desteği',
      en: 'Ice Elemental Synergy · Armor & HP · Mage Survivability',
    },
    skillSynergy: {
      tr: 'Cataclysm asası ve Frozen Crown miğferi ile Buz Büyücüsü setini tamamlar.',
      en: 'Completes the endgame Ice Mage loadout alongside Cataclysm and Frozen Crown.',
    },
    recommendedRuneword: {
      tr: 'Blessing of Ice & Buzul Savunma Rün Sözcükleri',
      en: 'Blessing of Ice & Frost Mitigation Runewords',
    },
    description: {
      tr: 'Buz elementli Efsanevi zırh olan Luna Blessing, R10 sonrası Mitolojik dönüşümle Mage sınıfının kırılganlığını ortadan kaldırır.',
      en: 'Ice-aligned Legendary chest armor that evolves into a Mythical centerpiece for durable endgame Mage builds.',
    },
  },
  {
    id: 'item-eternal-battle',
    baseLegendaryName: 'Eternal Battle & Royal Guardian',
    mythicalTitle: {
      tr: 'Eternal Battle / Royal Guardian / King’s Valor (Mythical Evrim)',
      en: 'Eternal Battle / Royal Guardian / King’s Valor (Mythical Evolution)',
    },
    heroClass: 'All Classes',
    slot: 'Armor',
    element: 'Electric',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Co-op Boss Baskınları · Ortak Hesap Kasası',
      en: 'Co-op Boss Raids · Shared Account Vault',
    },
    keyStats: {
      tr: 'Elektrik Direnci · Dengeli Zırh & Can · Sınıf Değişimine Uygun',
      en: 'Electric Affinity · Balanced Armor & HP · Multi-Class Friendly',
    },
    skillSynergy: {
      tr: "King's Justice ve Silent Oath ile Elektrik seti sinerjisi oluşturur; Royal Guardian ve King's Valor tüm sınıflarda esnek kullanılır.",
      en: "Pairs with King's Justice & Silent Oath for Electric builds; Royal Guardian & King's Valor support flexible setups.",
    },
    recommendedRuneword: {
      tr: 'Elektrik & Genel Savunma Rün Sözcükleri',
      en: 'Electric & All-Round Defense Runewords',
    },
    description: {
      tr: 'Elektrik elementli Eternal Battle ve karma/genel sınıf zırhları (Royal Guardian, King’s Valor) R10 seviyesinden Mitolojik aşamaya taşınarak tüm hesapta değerlendirilebilir.',
      en: "Electric chestpiece Eternal Battle alongside Royal Guardian and King's Valor give players versatile R10-to-Mythical armor options.",
    },
  },
  {
    id: 'item-assassin-poison-vamp-armor',
    baseLegendaryName: 'Old & New Poison / Vampire Sets',
    mythicalTitle: {
      tr: 'Poison & Vampire Zırh Setleri (Mythical Evrim)',
      en: 'Poison & Vampire Armor Sets (Mythical Evolution)',
    },
    heroClass: 'Assassin',
    slot: 'Armor',
    element: 'Poison / Vampire',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Jungle of Sorrows · Red Blood Sands · Haftalık Sandıklar',
      en: 'Jungle of Sorrows · Red Blood Sands · Weekly Chests',
    },
    keyStats: {
      tr: 'Kaçınma (Evasion) · Zehir Güçlendirme / Can Çalma · Hareket Hızı',
      en: 'Evasion · Poison Mastery / Vampire Lifesteal · Movement Speed',
    },
    skillSynergy: {
      tr: 'Yüksek CP savaşlarında suikastçının hem zehir hasarıyla hedef eritmesini hem can çalarak hayatta kalmasını sağlar.',
      en: 'Enables Assassin builds to either stack relentless Poison DoTs or sustain through Vampire lifesteal.',
    },
    recommendedRuneword: {
      tr: 'Zehir & Vampirizm Rün Sözcükleri',
      en: 'Poison & Vampirism Runewords',
    },
    description: {
      tr: 'Assassin sınıfının güncellemelerle genişletilen Old/New Poison ve Old/New Vampire setleri, R10’dan Mitolojik seviyeye çıkarıldığında PvE ve PvP performansını zirveye taşır.',
      en: 'Assassin’s Old and New Poison/Vampire Legendary armor sets transform into top-tier Mythical gear for high-tempo brawling.',
    },
  },
  {
    id: 'item-helms-collection',
    baseLegendaryName: 'Frozen Crown · Burning Honor · Invincible Horns · Wild Spirit',
    mythicalTitle: {
      tr: 'Efsanevi Miğferler: Frozen Crown / Burning Honor / Invincible Horns / Wild Spirit',
      en: 'Legendary Helms: Frozen Crown / Burning Honor / Invincible Horns / Wild Spirit',
    },
    heroClass: 'All Classes',
    slot: 'Helm',
    element: 'Ice',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Windswept Vales → Red Blood Sands Bossları',
      en: 'Windswept Vales → Red Blood Sands Bosses',
    },
    keyStats: {
      tr: 'Elemente Özel Kafa Zırhı: Ice (Frozen Crown), Fire (Burning Honor / Winged Guard), Electric (Invincible Horns / Helmet of Solitude), Bleeding (Wild Spirit)',
      en: 'Elemental Helm Lineup: Ice (Frozen Crown), Fire (Burning Honor / Winged Guard), Electric (Invincible Horns / Helmet of Solitude), Bleeding (Wild Spirit)',
    },
    skillSynergy: {
      tr: 'Silah ve zırh elementinizle aynı elementli miğferi takarak Mitolojik Rün Sözcüğü bonusunu maksimuma çıkarırsınız.',
      en: 'Matching your helm element with your weapon and chest maximizes elemental Runeword scaling.',
    },
    recommendedRuneword: {
      tr: 'Element Uyumlu Kafa Rün Sözcükleri',
      en: 'Element-Matched Helm Runewords',
    },
    description: {
      tr: 'Evil Lands’teki gerçek miğfer havuzu elemente göre ayrılır: Buz için Frozen Crown, Ateş için Burning Honor ve Winged Guard, Elektrik için Invincible Horns ve Helmet of Solitude, Kanama için Wild Spirit R10 sonrası Mitolojik aşamaya çıkar.',
      en: 'Real Evil Lands helms align by element—Frozen Crown (Ice), Burning Honor & Winged Guard (Fire), Invincible Horns & Helmet of Solitude (Electric), and Wild Spirit (Bleeding)—all upgradable from R10 to Mythical.',
    },
  },
  {
    id: 'item-boots-collection',
    baseLegendaryName: 'Froststroll · Sabatons of Vengeance · Obsidian Stompers · Emperor’s Walk',
    mythicalTitle: {
      tr: 'Efsanevi Çizmeler: Froststroll / Sabatons of Vengeance / Obsidian Stompers',
      en: 'Legendary Boots: Froststroll / Sabatons of Vengeance / Obsidian Stompers',
    },
    heroClass: 'All Classes',
    slot: 'Boots',
    element: 'Fire',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Monument Shores → Red Blood Sands · Sandıklar',
      en: 'Monument Shores → Red Blood Sands · Chests',
    },
    keyStats: {
      tr: 'Hareket Hızı · Zırh · Element Uyumu (Fire / Ice / Electric / Legacy)',
      en: 'Movement Speed · Armor · Elemental Affinity (Fire / Ice / Electric)',
    },
    skillSynergy: {
      tr: 'Sabatons of Vengeance (Ateş), Froststroll (Buz), Obsidian Stompers (Elektrik) ve Emperor’s Walk harita içi farm hızını doğrudan artırır.',
      en: 'Sabatons of Vengeance (Fire), Froststroll (Ice), Obsidian Stompers (Electric), and Emperor’s Walk accelerate kiting and map clear speed.',
    },
    recommendedRuneword: {
      tr: 'Hız & Bekleme Süresi Rünleri',
      en: 'Mobility & Cooldown Runewords',
    },
    description: {
      tr: 'Çizme yuvasında hareket hızı ve element uyumu kritiktir. R10 seviyesinden Mitolojik aşamaya geçirilen bu gerçek oyun çizmeleri boss mekaniklerinden kaçışı kolaylaştırır.',
      en: 'Real Legendary boots in Evil Lands scale movement speed and elemental affinity, evolving at R10 into Mythical endgame footwear.',
    },
  },
  {
    id: 'item-ice-finger-ring',
    baseLegendaryName: 'Ice Finger',
    mythicalTitle: {
      tr: 'Ice Finger Yüzüğü (Mythical Evrim)',
      en: 'Ice Finger Ring (Mythical Evolution)',
    },
    heroClass: 'Mage',
    slot: 'Accessory',
    element: 'Ice',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Snowshard Keep Tamamlama Ödülü & İleri Haritalar',
      en: 'Snowshard Keep Completion & Late-Game Drops',
    },
    keyStats: {
      tr: 'Buz Hasarı Artışı · Kritik Şansı · Buz Yeteneği Ölçeklemesi',
      en: 'Ice Damage Boost · Critical Chance · Frost Skill Scaling',
    },
    skillSynergy: {
      tr: 'Özellikle Snowshard Keep sonrasında Buz Büyücüsü (Ice Mage) buildlerinin vazgeçilmez yüzüğüdür.',
      en: 'Cornerstone Legendary ring for Ice Mage setups unlocked around Snowshard Keep.',
    },
    recommendedRuneword: {
      tr: 'Buz Elementi & Rün Ustası Takı Yuvası',
      en: 'Ice Element & Runemaster Ring Engraving',
    },
    description: {
      tr: 'Snowshard Keep ile özdeşleşmiş gerçek Efsanevi yüzük Ice Finger, R10 sonrasında Mitolojik aşamaya çıkarılarak Buz büyücüsü hasarını zirveye taşır.',
      en: 'Iconic Ice Legendary ring earned in high-level map progression like Snowshard Keep, upgradable from R10 into Mythical tier.',
    },
  },
  {
    id: 'item-silent-oath-scorching-eclipse',
    baseLegendaryName: 'Silent Oath · Scorching Ring · Eclipse Amulet',
    mythicalTitle: {
      tr: 'Silent Oath / Scorching Ring / Eclipse & Blood-Draining Amulet',
      en: 'Silent Oath / Scorching Ring / Eclipse & Blood-Draining Amulet',
    },
    heroClass: 'All Classes',
    slot: 'Accessory',
    element: 'Electric',
    evolutionStage: 'Legendary R10 → Mythical',
    dropSource: {
      tr: 'Yüksek Seviye Bosslar · 2.500 Elmas Materyal Sandığı Desteğiyle R10',
      en: 'Endgame Bosses · R10 Upgrades via 2,500-Gem Material Chests',
    },
    keyStats: {
      tr: 'Silent Oath (Elektrik Yüzüğü) · Scorching Ring (Ateş Sinerjisi) · Eclipse / Blood-Draining (Tılsım)',
      en: 'Silent Oath (Electric Ring) · Scorching Ring (Fire Synergy) · Eclipse / Blood-Draining Amulet',
    },
    skillSynergy: {
      tr: 'Tılsımlar (Amulets) yetenek çubuğundaki aktif becerilere ek yük veya alan patlaması kazandırır; yüzükler ise element çarpanı sağlar.',
      en: 'Amulets modify active hotbar skills (extra charges, AoE bursts, or lifesteal) while Rings multiply elemental output.',
    },
    recommendedRuneword: {
      tr: 'Scorching Ring & Elementsel Takı Rün Sözcükleri',
      en: 'Scorching Ring & Elemental Accessory Runewords',
    },
    description: {
      tr: 'Evil Lands’te eldiven yuvası yerine zırh kolları + Yüzük ve Tılsım (Ring & Amulet) yuvaları bulunur. Silent Oath, Scorching Ring ve Eclipse/Blood-Draining Tılsımları gerçek oyun içi takı zirvesini oluşturur.',
      en: 'Rather than separate gloves, Evil Lands emphasizes Rings and Amulets—led by Silent Oath, Scorching Ring, and Eclipse / Blood-Draining Amulets.',
    },
  },
];

export const CHEST_TYPES: ChestEntry[] = [
  {
    id: 'chest-free',
    name: 'Free Chest',
    trName: 'Ücretsiz Sandık (Free Chest)',
    tierLabel: { tr: 'Günlük / 4 Saatlik Döngü', en: 'Timed / 4-Hour Ad Refresh' },
    acquisition: {
      tr: 'Zamanlayıcı dolduğunda ve 4 saatte bir ödüllü reklam ile ücretsiz açılır.',
      en: 'Claimed free on cooldown and refreshed via optional 4-hour reward ads.',
    },
    legendaryItemRate: '~0.5%',
    legendaryMatRate: '~2.0%',
    contents: {
      tr: 'Düzenli Altın (Gold), Elmas (Gems), temel geliştirme materyalleri ve düşük şansla Efsanevi eşya/materyal.',
      en: 'Consistent Gold, Gems, crafting materials, plus a small chance for Legendary items or parts.',
    },
    verdict: {
      tr: 'Oyuncular için ücretsiz Elmas ve Altın biriktirmenin en istikrarlı kaynağıdır; süresi geldikçe mutlaka açılmalıdır.',
      en: 'Most reliable zero-cost source of Gems and Gold—always claim it whenever available.',
    },
  },
  {
    id: 'chest-wooden',
    name: 'Wooden Chest',
    trName: 'Tahta Sandık (Wooden Chest)',
    tierLabel: { tr: 'Temel Keşif & Görev', en: 'Basic Exploration & Drops' },
    acquisition: {
      tr: 'Harita keşfi, erken seviye yaratıklar ve temel günlük görevlerden gelir.',
      en: 'Found through standard map exploration, early mobs, and basic tasks.',
    },
    legendaryItemRate: '0% – 0.2%',
    legendaryMatRate: '~1.0%',
    contents: {
      tr: 'Altın, Common ve Rare ekipmanlar, parçalama (Dismantle) için başlangıç ekipmanları.',
      en: 'Gold coins, Common and Rare gear, and early dismantling fodder.',
    },
    verdict: {
      tr: 'İçinden çıkan gereksiz Common/Rare eşyaları satmak yerine Demirci’de parçalayarak toza çevirin.',
      en: 'Dismantle surplus Common/Rare drops into upgrade materials instead of selling for minimal gold.',
    },
  },
  {
    id: 'chest-veteran',
    name: "Veteran's Chest",
    trName: 'Kıdemli Sandığı (Veteran’s Chest)',
    tierLabel: { tr: 'Haftalık Görev · Kademe 1', en: 'Weekly Quest · Tier 1' },
    acquisition: {
      tr: 'Haftalık Görev (Weekly Quests) ilk kilometre taşlarını tamamlayarak kazanılır.',
      en: 'Earned by clearing early Weekly Quest & mission milestones.',
    },
    legendaryItemRate: '1.0%',
    legendaryMatRate: '5.0%',
    contents: {
      tr: 'Rare–Epic ekipmanlar, standart geliştirme tozları, %1 Efsanevi eşya ve %5 Efsanevi materyal şansı.',
      en: 'Rare–Epic gear, upgrade dusts, 1.0% Legendary item chance, and 5.0% Legendary material chance.',
    },
    verdict: {
      tr: 'Orta seviye oyuncuların ilk Efsanevi parçalarını ve Klan İtibarı puanlarını topladığı ilk haftalık sandıktır.',
      en: 'Entry weekly progression box supplying early Legendary rolls and Clan Reputation.',
    },
  },
  {
    id: 'chest-champion',
    name: "Champion's Chest",
    trName: 'Şampiyon Sandığı (Champion’s Chest)',
    tierLabel: { tr: 'Haftalık Görev · Kademe 2', en: 'Weekly Quest · Tier 2' },
    acquisition: {
      tr: 'Haftalık Görevlerde orta-ileri hedefleri tamamlayarak açılır.',
      en: 'Unlocked through mid-to-high Weekly Quest milestones.',
    },
    legendaryItemRate: '1.5%',
    legendaryMatRate: '7.5%',
    contents: {
      tr: 'Yüksek Epic ganimetler, değerli rün/materyal tozları, %1.5 Efsanevi eşya ve %7.5 Efsanevi materyal.',
      en: 'High-tier Epic loot, crafting dusts, 1.5% Legendary item chance, and 7.5% Legendary material chance.',
    },
    verdict: {
      tr: 'Veteran’s sandığına göre %50 daha yüksek Efsanevi düşme şansı sunar.',
      en: 'Steps up both item and Legendary material odds by 50% over Veteran’s Chest.',
    },
  },
  {
    id: 'chest-warlord',
    name: "Warlord's Chest",
    trName: 'Savaş Lordu Sandığı (Warlord’s Chest)',
    tierLabel: { tr: 'Haftalık Görev · En Üst Kademe', en: 'Weekly Quest · Pinnacle Tier' },
    acquisition: {
      tr: 'Haftalık Görev serisini ve zorlu görevleri tamamen bitirerek elde edilir.',
      en: 'Awarded for completing the toughest Weekly Quest & mission tiers.',
    },
    legendaryItemRate: '2.5%',
    legendaryMatRate: '10.0%',
    contents: {
      tr: 'En yüksek haftalık oran: %2.5 Efsanevi eşya, %10 Efsanevi materyal, yüksek Klan İtibarı (Clan Reputation).',
      en: 'Highest weekly odds: 2.5% Legendary item, 10.0% Legendary material, plus top Clan Reputation points.',
    },
    verdict: {
      tr: 'R10 Efsanevi ve Mitolojik dönüşüm materyallerini para ödemeden biriktirmek için her hafta hedeflenmelidir.',
      en: 'Must-grind weekly target for progressing R10 Legendaries and Mythical crafting without spending cash.',
    },
  },
  {
    id: 'chest-2500-gems',
    name: '2,500 Gems Material Chest',
    trName: '2.500 Elmaslık Materyal Sandığı',
    tierLabel: { tr: 'Mağaza · Endgame Zanaat Sandığı', en: 'Shop · Endgame Material Chest' },
    acquisition: {
      tr: 'Oyun içi mağazada biriktirilen 2.500 Elmas (Gems) karşılığında açılır.',
      en: 'Purchased in the Shop for 2,500 Gems saved from gameplay and chests.',
    },
    legendaryItemRate: 'Materyal Odaklı',
    legendaryMatRate: 'Yüksek Epic / Legendary',
    contents: {
      tr: 'Elemental Dust, Magical Hide/Leather, Elven Steel gibi yüksek nadirlikte zanaat ve Mitolojik evrim materyalleri.',
      en: 'Targeted crafting resources: Elemental Dust, Magical Hide/Leather, Elven Steel, and high-tier upgrade components.',
    },
    verdict: {
      tr: 'Veteran oyuncular tarafından biriktirilen Elmasların (Gems) harcanabileceği en verimli adres olarak görülür.',
      en: 'Widely recommended by veteran players as the #1 high-value investment for saved Gems.',
    },
  },
  {
    id: 'chest-royal-event',
    name: 'Royal / Hero & Divine Chests',
    trName: 'Kraliyet, Kahraman & Etkinlik Sandıkları',
    tierLabel: { tr: 'Etkinlik & Kilometre Taşı', en: 'Events & Milestones' },
    acquisition: {
      tr: 'Divine Challenges sıralamaları, Champion Invasions ve özel etkinlik/paket ödülleri.',
      en: 'Earned from Divine Challenges leaderboards, Champion Invasions, and milestone rewards.',
    },
    legendaryItemRate: 'Etkinliğe Bağlı Yüksek',
    legendaryMatRate: 'Yüksek Materyal',
    contents: {
      tr: 'Artırılmış Epic/Legendary ekipman şansı, rün parçaları ve etkinlik özel ödülleri.',
      en: 'Boosted Epic/Legendary item probabilities, rune drops, and milestone materials.',
    },
    verdict: {
      tr: 'Hafta sonu etkinliklerini kaçırmayarak ekstra rün ve Efsanevi materyal stoklayın.',
      en: 'Clear weekend Divine Challenges and Champion Invasions to stack extra high-tier chests.',
    },
  },
];

export const CURRENCY_GUIDES: CurrencyGuide[] = [
  {
    id: 'gems',
    name: { tr: 'Elmas (Gems / Diamonds)', en: 'Gems (Diamonds)' },
    howToEarn: {
      tr: [
        'Free Chest ve 4 saatlik ödüllü reklam sandıklarından düzenli düşer.',
        'Başarımlar (Achievements), seviye/görev kilometre taşları ve etkinlik ödüllerinden kazanılır.',
        'Etkinlik sıralamaları ve özel haftalık görevlerle biriktirilir.',
      ],
      en: [
        'Claimed regularly from Free Chests and 4-hour reward ad chests.',
        'Earned via Achievements, campaign milestones, and special events.',
        'Saved steadily across Divine Challenges and seasonal rewards.',
      ],
    },
    bestUses: {
      tr: [
        '2.500 Elmaslık Materyal Sandığı: Elemental Dust, Elven Steel ve Efsanevi/Mitolojik zanaat materyalleri için biriktirin.',
        'Yetenek & Özellik Sıfırlama: İlk ücretsiz sıfırlamadan sonra Attribute/Skill sıfırlamaları Elmas ister; yalnızca build netleşince kullanın.',
        'Endgame İhtiyaçları: R10 ve Mitolojik aşamada eksik kalan kritik materyalleri tamamlamak için saklayın.',
      ],
      en: [
        '2,500 Gems Material Chest: Save Gems for high-tier crafting chests yielding Elemental Dust, Elven Steel, and Legendary materials.',
        'Attribute & Skill Resets: After your first free reset, reallocating stats or skills costs Gems—spend carefully.',
        'Endgame Bottlenecks: Reserve Gems for R10 Legendary and Mythical evolution bottlenecks.',
      ],
    },
    avoidMistakes: {
      tr: [
        'Harita Tüccarlarından (Merchant) rastgele ekipman almak için ASLA Elmas harcamayın.',
        'Erken oyunda kozmetiklere veya düşük seviye sandıklara Elmas harcamayın.',
        'Özellik puanlarını (Attributes) rastgele dağıtıp gereksiz sıfırlama maliyeti çıkarmayın.',
      ],
      en: [
        'NEVER spend Gems on random Merchant gear—better items drop naturally from co-op bosses and chests.',
        'Avoid impulse spending on early cosmetics or low-tier chests.',
        'Do not misallocate Attribute points early, as repeated resets drain Gems quickly.',
      ],
    },
  },
  {
    id: 'gold',
    name: { tr: 'Altın / Para (Gold / Coins)', en: 'Gold (Coins)' },
    howToEarn: {
      tr: [
        'Co-op haritalarında yaratık ve boss keserek doğrudan düşer.',
        'Günlük/Haftalık görevler ve tüm sandıklardan (Free, Wooden, Veteran, Champion, Warlord) gelir.',
        'Hesaptaki tüm altın Warrior, Assassin ve Mage arasında ortak kasada tutulur.',
      ],
      en: [
        'Looted directly from monsters and map bosses across all 13 realms.',
        'Awarded by campaign quests, daily tasks, and all Chest tiers.',
        'Shared account-wide across Warrior, Assassin, and Mage in your vault.',
      ],
    },
    bestUses: {
      tr: [
        'Yetenek (Skill) Yükseltme: Kullandığınız ana Basic, Boost ve Special yeteneklerin seviyesini artırmak için birincil kaynaktır.',
        'Ekipman Güçlendirme: Legendary ve Mitolojik parçaların Demirci (Lv. 35) ve kopya birleştirme masraflarını karşılar.',
        'Demirci Günlük Materyal Stoğu: Demirci seviyesini yükselttikçe günlük materyal alımlarında kullanılır.',
      ],
      en: [
        'Skill Upgrades: Primary currency to level up your chosen Basic, Boost, and Special abilities.',
        'Gear Reinforcement: Funds Blacksmith (up to Lv. 35) upgrades, duplicate leveling, and Mythical transformations.',
        'Blacksmith Material Rotation: Buy daily crafting dust/materials as your Blacksmith levels up.',
      ],
    },
    avoidMistakes: {
      tr: [
        'Tüccarlardan (Merchant) aşırı pahalı Epic/Rare eşya satın almayın; aynı eşyalar haritalardan ücretsiz düşer.',
        'Erken oyundaki Common/Rare eşyalara yüklü Altın gömmeyin; Epic ve Legendary aşamasına saklayın.',
        'Fazla eşyaları azıcık Altın için satmak yerine Demirci’de parçalayın (Dismantle).',
      ],
      en: [
        'Avoid overpriced gear from world Merchants—maps and chests supply superior gear naturally.',
        'Do not waste Gold maxing early Common items; save it for core skills and Legendary/Mythical gear.',
        'Dismantle unwanted drops for crafting parts instead of selling them for negligible Gold.',
      ],
    },
  },
];

export const HERO_ATTRIBUTES: HeroAttribute[] = [
  {
    name: 'Luck',
    trName: 'Şans (Luck)',
    priority: { tr: '1. Öncelik (Erken & Farm)', en: 'Priority #1 (Farming)' },
    effect: {
      tr: 'Eşya düşme şansını ve ganimet kalitesini artırır; veteran oyuncular ilk puanların Luck’a verilmesini önerir.',
      en: 'Boosts loot drop rate and item quality; veteran guides strongly advise prioritizing Luck first.',
    },
  },
  {
    name: 'Speed',
    trName: 'Hız (Speed)',
    priority: { tr: '2. Öncelik (Hareket & Vuruş)', en: 'Priority #2 (Tempo)' },
    effect: {
      tr: 'Hareket ve saldırı temposunu artırarak boss saldırılarından kaçmayı ve harita temizleme hızını yükseltir.',
      en: 'Increases movement and attack pace for faster kiting, dodging, and map clearing.',
    },
  },
  {
    name: 'Strength',
    trName: 'Güç (Strength)',
    priority: { tr: '3. Öncelik (Saf Hasar)', en: 'Priority #3 (Damage)' },
    effect: {
      tr: 'Temel saldırı hasarını artırır; Luck ve Speed belirli eşiğe geldikten sonra hasar ölçeklemesi için verilir.',
      en: 'Increases base attack power once core Luck and Speed thresholds are comfortable.',
    },
  },
  {
    name: 'Vitality',
    trName: 'Canlılık (Vitality)',
    priority: { tr: 'En Düşük Öncelik (Ekipmanla Kapatılır)', en: 'Lowest Priority (Gear Covers HP)' },
    effect: {
      tr: 'Can havuzunu artırır ancak yüksek seviye zırh ve setler zaten devasa HP verdiği için en az puan önerilir.',
      en: 'Adds HP, though high-tier armor (like Bravery Battleplate) already provides huge health pools.',
    },
  },
];

export const GAME_SYSTEMS: GameSystem[] = [
  {
    id: 'sys-blacksmith',
    index: '01',
    title: {
      tr: 'Demirci (Seviye 35) & Birleştirme Sistemi',
      en: 'Blacksmith (Max Lv. 35) & Merge Economy',
    },
    subtitle: {
      tr: 'Merge, Transform, Enhance ve Dismantle mekanikleri',
      en: 'Merge, Transform, Enhance, and Dismantle pillars',
    },
    capMetric: { tr: 'Maks. Seviye: Lv. 35', en: 'Cap: Blacksmith Lv. 35' },
    summary: {
      tr: 'Demirci Seviye 35’e kadar geliştirilebilir. Her seviye günlük materyal mağazası stoğunu büyütür ve Rank 10 Efsanevi eşyaların Mitolojik aşamaya dönüştürülmesini sağlar.',
      en: 'Upgradeable up to Level 35, the Blacksmith governs material merging (Common → Mythic), duplicate feeding, gear dismantling, and Rank 10 Legendary-to-Mythical evolution.',
    },
    mechanics: {
      tr: [
        'Merge (Birleştirme): Common → Rare → Epic → Legendary → Mythic sırasıyla alt materyalleri üst seviyeye çıkarır.',
        'Transform (Dönüştürme): R10 seviyesine ulaşmış gerçek Legendary eşyayı Mitolojik (Mythical) aşamaya evrimleştirir.',
        'Dismantle & Duplicate: Gereksiz eşyaları parçalayıp malzeme alır, aynı eşyanın kopyalarıyla seviyesini yükseltirsiniz.',
      ],
      en: [
        'Merge: Combines lower-tier components upward from Common through Legendary into Mythic crafting materials.',
        'Transform: Converts fully reinforced Rank 10 Legendary gear into Mythical-tier equipment.',
        'Dismantle & Duplicates: Break unwanted drops into parts and feed identical duplicates to level gear.',
      ],
    },
  },
  {
    id: 'sys-runes',
    index: '02',
    title: {
      tr: 'Rün Ustası (Runemaster) & Mitolojik Rün Sözcükleri',
      en: 'Runemaster & Mythical Runewords',
    },
    subtitle: {
      tr: 'Yeteneklerin çalışma biçimini değiştiren son seviye rün mühendisliği',
      en: 'Endgame socketing that mutates active class skills',
    },
    capMetric: { tr: 'v4.4+ Mitolojik Rünler', en: 'v4.4+ Mythical Runewords' },
    summary: {
      tr: 'Co-op haritalarda bulunan Runemaster NPC üzerinden ekipmanlara rün (ör. Rune Lok ve element tozları) işlenir; doğru dizilim Mitolojik Rün Sözcüklerini aktif eder.',
      en: 'Managed via the Runemaster NPC across co-op hubs, Runes (such as Rune Lok) and Mythical Runewords add elemental multipliers or transform active skills.',
    },
    mechanics: {
      tr: [
        'Yetenek Mutasyonu: Frost Nova, Ice Spikes, Shockwave, Blood Dance, Scorching Ring ve Flaming Meteor becerilerini dönüştürür.',
        'Nadirlik Aşamaları: Rare, Epic, Legendary ve Mythical Rün Sözcükleri bulunur.',
        'En İyi Farm Bölgesi: Snowshard Keep ve üstü yüksek yoğunluklu haritalar rün düşürmede öne çıkar.',
      ],
      en: [
        'Skill Alteration: Modifies Frost Nova, Ice Spikes, Shockwave, Blood Dance, Scorching Ring, and Flaming Meteor.',
        'Runeword Tiers: Spans Rare, Epic, Legendary, and v4.4+ Mythical Runewords.',
        'Target Farming: High-density elite maps like Snowshard Keep maximize Rune drop rates.',
      ],
    },
  },
  {
    id: 'sys-classes',
    index: '03',
    title: {
      tr: '3 Kahraman Sınıfı & Ortak Hesap Kasası',
      en: 'Three Hero Classes & Shared Account Vault',
    },
    subtitle: {
      tr: 'Warrior, Assassin ve Mage arasında paylaşılan altın ve envanter',
      en: 'Seamless multi-class switching with shared inventory and currencies',
    },
    capMetric: { tr: '3 Sınıf · Ortak Envanter', en: '3 Classes · Shared Stash' },
    summary: {
      tr: 'Hesabınızdaki altın, elmas, materyaller ve ortak envanter üç kahraman sınıfı arasında paylaşılır; başka bir sınıfa ait Efsanevi eşya düştüğünde kasada saklayabilirsiniz.',
      en: 'Inventory, Gold, and Gems are shared account-wide across Warrior, Assassin, and Mage—if a great drop rolls for another class, stash it rather than selling.',
    },
    mechanics: {
      tr: [
        'Warrior: Yüksek can havuzu, kalkan savunması, Shockwave ve yakın mesafe alan kontrolü.',
        'Assassin: En yüksek saldırı hızı, kritik patlama, Zehir (Poison) ve Vampir (Can Çalma) buildleri.',
        'Mage: Ateş ve buz büyüleriyle (Cataclysm, Hellfire) uzaktan geniş alan temizliği.',
      ],
      en: [
        'Warrior: High health pools, frontline aggro control, and heavy melee cleave.',
        'Assassin: Peak attack speed, critical burst, and Poison or Vampire lifesteal builds.',
        'Mage: Ranged Fire and Ice AoE mastery with Cataclysm, Hellfire, and Frost Nova.',
      ],
    },
  },
  {
    id: 'sys-realms',
    index: '04',
    title: {
      tr: 'Co-op Sefer Haritaları & PvP Adası',
      en: 'Co-op Campaign Realms & PvP Island',
    },
    subtitle: {
      tr: '13 aşamalı PvE haritası ve rekabetçi PvP arenası',
      en: '13 sequential co-op regions plus dedicated PvP combat',
    },
    capMetric: { tr: '13 PvE + 1 PvP Bölge', en: '13 PvE + 1 PvP Arena' },
    summary: {
      tr: 'Her bölge NPC hikaye görevleri ve bölüm sonu bossuyla ilerler. Oyuncular açık dünya Co-op haritalarında diğer oyuncularla takım kurup boss kesebilir.',
      en: 'Progression flows sequentially from Skylark Fields to Red Blood Sands by clearing campaign quests and region bosses, alongside a dedicated PvP Island.',
    },
    mechanics: {
      tr: [
        'Co-op Boss Baskınları: Haritadaki diğer oyuncularla anlık iş birliği yaparak elit yaratıkları temizleme.',
        'Görev Zinciri: NPC görevlerini ve boss savaşını tamamlamadan bir sonraki bölge açılmaz.',
        'PvP Island: Sefer haritalarından bağımsız, doğrudan oyuncu vs oyuncu rekabet arenası.',
      ],
      en: [
        'Open-World Co-op: Team up dynamically with nearby players to defeat high-HP map bosses.',
        'Sequential Unlocking: Completing story quests and the region boss unlocks the next realm.',
        'PvP Island: Separate competitive combat island built for testing endgame builds against players.',
      ],
    },
  },
  {
    id: 'sys-events',
    index: '05',
    title: {
      tr: 'Haftalık Etkinlikler: Champion Invasions & Divine Challenges',
      en: 'Weekly Events: Champion Invasions & Divine Challenges',
    },
    subtitle: {
      tr: '+%50 elit doğuşu ve CP ölçekli sıralamalı zindanlar',
      en: '+50% elite spawn weekends and CP-scaled ranked solo trials',
    },
    capMetric: { tr: '+%50 Şampiyon Doğuşu', en: '+50% Champion Spawns' },
    summary: {
      tr: 'Canlı etkinlik döngüsü hafta sonları yüksek ganimet avı ve CP gruplarına göre dengelenmiş solo sıralama mücadeleleri sunar.',
      en: 'Recurring live events drive endgame material farming through boosted Champion spawns and fair Combat-Power-bracketed solo leaderboards.',
    },
    mechanics: {
      tr: [
        'Champion Invasions: Haritalarda Şampiyon (Champion) düşmanların doğma oranını %50 artırır.',
        'Divine Challenges: Grup ortalama Combat Power (CP) seviyesine göre ölçeklenen solo sıralama zindanlarıdır.',
        'Weekly Quests: Veteran’s, Champion’s ve Warlord’s sandıklarını kazandıran haftalık görev zinciridir.',
      ],
      en: [
        'Champion Invasions: Boosts Champion monster spawn rates by +50% across farming zones.',
        'Divine Challenges: Solo ranked event dungeons scaled to group average CP brackets.',
        'Weekly Quests: Milestone missions awarding Veteran’s, Champion’s, and Warlord’s Chests.',
      ],
    },
  },
  {
    id: 'sys-social',
    index: '06',
    title: {
      tr: 'Klanlar (Clan Reputation), Evcil Hayvanlar (Pets) & Tüccarlar',
      en: 'Clans, Companion Pets & World Merchants',
    },
    subtitle: {
      tr: 'Klan itibarı, yol arkadaşı petler ve tüccar tuzağı uyarısı',
      en: 'Clan reputation, companion pets, and merchant economy tips',
    },
    capMetric: { tr: 'Klan İtibarı & Petler', en: 'Clan Rep & Pets' },
    summary: {
      tr: 'Klanlar haftalık sandıklar ve grup koordinasyonuyla Klan İtibarı (Clan Reputation) kazanırken, Evcil Hayvanlar (Pets) karakterinize eşlik eder. Harita Tüccarları (Merchants) ise yüksek fiyatları nedeniyle kaçınılması gereken tuzaklardır.',
      en: 'Clans gain Clan Reputation from Weekly Chests and group play, Pets accompany heroes across realms, while expensive World Merchants are best avoided in favor of boss drops.',
    },
    mechanics: {
      tr: [
        'Klan Sistemi & İtibar: Haftalık sandık açılışları ve klan aktiviteleri Clan Reputation puanını yükseltir.',
        'Evcil Hayvanlar (Pets): Savaş alanlarında kahramanınıza eşlik eden işlevsel ve kozmetik yoldaşlar.',
        'Tüccar (Merchant) Uyarısı: Tüccarlarda Altın veya Elmas ile satılan ekipmanlar aşırı pahalıdır; farm ve sandık çok daha verimlidir.',
      ],
      en: [
        'Clans & Reputation: Opening Weekly Chests and coordinating clan play boosts Clan Reputation.',
        'Pets: Functional and cosmetic companions accompanying your hero through every realm.',
        'Merchant Warning: Skip buying gear from NPC Merchants with Gold or Gems; farming and chests are far better.',
      ],
    },
  },
];

export const GEAR_TIERS: GearTierStep[] = [
  {
    id: 'common',
    tier: { tr: 'Common (Sıradan)', en: 'Common' },
    rankCap: 'Lv. 1–5',
    cpMultiplier: '1.0x',
    source: { tr: 'Skylark Fields & Wooden Chest', en: 'Skylark Fields & Wooden Chest' },
    unlockNote: {
      tr: 'Erken görevlerde kullanılır; yükseltmeye Altın harcanmaz, Demirci’de parçalanarak (Dismantle) materyale dönüştürülür.',
      en: 'Used in early quests; never waste Gold upgrading Common gear—Dismantle it at the Blacksmith.',
    },
  },
  {
    id: 'rare',
    tier: { tr: 'Rare (Nadir)', en: 'Rare' },
    rankCap: 'Lv. 1–10',
    cpMultiplier: '1.6x',
    source: { tr: 'Shadow Island & Veteran’s Chest', en: 'Shadow Island & Veteran’s Chest' },
    unlockNote: {
      tr: 'Common materyallerin Merge (Birleştirme) sistemiyle yükseltilmesiyle de üretilebilir.',
      en: 'Drops from early bosses or crafted by merging Common materials upward.',
    },
  },
  {
    id: 'epic',
    tier: { tr: 'Epic (Destansı)', en: 'Epic' },
    rankCap: 'Lv. 1–15',
    cpMultiplier: '2.8x',
    source: { tr: 'Broadcove–Sandsea & Champion’s Chest', en: 'Mid Realms & Champion’s Chest' },
    unlockNote: {
      tr: 'İlk ciddi kritik ve bekleme süresi alt-statlarının açıldığı aşamadır; Legendary gelene kadar köprü görevi görür.',
      en: 'Unlocks meaningful Critical and Cooldown sub-stats while bridging into Legendary progression.',
    },
  },
  {
    id: 'legendary',
    tier: { tr: 'Legendary (Efsanevi R10)', en: 'Legendary (Rank 10)' },
    rankCap: 'Rank 10 (R10)',
    cpMultiplier: '5.2x',
    source: { tr: "Garden of the Gods+ & Warlord's Chest", en: "Garden of the Gods+ & Warlord's Chest" },
    unlockNote: {
      tr: 'King’s Justice, Cataclysm, Bravery Battleplate gibi gerçek Efsanevi eşyalar önce Rank 10 seviyesine güçlendirilmelidir.',
      en: "Real Legendary pieces (King's Justice, Cataclysm, Bravery Battleplate) must be reinforced to Rank 10 first.",
    },
  },
  {
    id: 'mythical',
    tier: { tr: 'Mythical (Mitolojik Zirve)', en: 'Mythical (Endgame)' },
    rankCap: 'R10+ · Lv. 35 Forge',
    cpMultiplier: '9.8x+',
    source: { tr: 'Demirci Transform (R10 Legendary Evrimi)', en: 'Blacksmith Transform (from R10 Legendary)' },
    unlockNote: {
      tr: 'Ham düşmez. R10 Efsanevi eşyanın Mitolojik materyallerle dönüştürülmesiyle açılır; yeni güçlendirme tavanı ve Mitolojik Rün Sözcüğü sinerjisi sağlar.',
      en: 'Never drops raw—evolved from R10 Legendary gear with Mythical materials to unlock deep enhancements and Mythical Runewords.',
    },
  },
];

export const REALM_MAPS: RealmMap[] = [
  {
    order: '01',
    name: 'Skylark Fields',
    cpRange: '100 – 2,500',
    bossName: 'Corrupted Warlord',
    primaryDrops: { tr: 'Başlangıç ekipmanları, Wooden Chest & temel görev altını', en: 'Starter gear, Wooden Chests & early Gold' },
    unlockRequirement: { tr: 'Başlangıç bölgesi', en: 'Starting zone' },
  },
  {
    order: '02',
    name: 'Shadow Island',
    cpRange: '2,500 – 8,000',
    bossName: 'Shadow Stalker',
    primaryDrops: { tr: 'Rare ekipmanlar & parçalama (Dismantle) materyalleri', en: 'Rare drops & initial dismantle parts' },
    unlockRequirement: { tr: 'Skylark Fields bossu', en: 'Clear Skylark Fields boss' },
  },
  {
    order: '03',
    name: 'Coldwater Peaks',
    cpRange: '8,000 – 20,000',
    bossName: 'Frost Giant',
    primaryDrops: { tr: 'Buz direnci parçaları & Demirci taşları', en: 'Frost resist gear & Blacksmith stones' },
    unlockRequirement: { tr: 'Shadow Island bossu', en: 'Clear Shadow Island boss' },
  },
  {
    order: '04',
    name: 'Broadcove Stronghold',
    cpRange: '20,000 – 45,000',
    bossName: 'Iron Warden',
    primaryDrops: { tr: 'Epic zırh şemaları & klan görev hedefleri', en: 'Epic armor drops & clan quest targets' },
    unlockRequirement: { tr: 'Coldwater Peaks bossu', en: 'Clear Coldwater Peaks boss' },
  },
  {
    order: '05',
    name: 'Fallen Desert',
    cpRange: '45,000 – 95,000',
    bossName: 'Sandstone Colossus',
    primaryDrops: { tr: 'Epic silahlar & Merge birleştirme tozları', en: 'Epic weapons & mid-tier merge dust' },
    unlockRequirement: { tr: 'Broadcove Stronghold bossu', en: 'Clear Broadcove Stronghold boss' },
  },
  {
    order: '06',
    name: 'The Northern Sandsea',
    cpRange: '95,000 – 180,000',
    bossName: 'Dune Sovereign',
    primaryDrops: { tr: 'Yüksek Epic ganimet & ilk rün parçaları', en: 'High-roll Epic loot & early rune shards' },
    unlockRequirement: { tr: 'Fallen Desert bossu', en: 'Clear Fallen Desert boss' },
  },
  {
    order: '07',
    name: 'Garden of the Gods',
    cpRange: '180,000 – 340,000',
    bossName: 'Fallen Seraph',
    primaryDrops: { tr: 'İlk gerçek Efsanevi (Legendary) düşme şansı', en: 'First Legendary drop brackets' },
    unlockRequirement: { tr: 'The Northern Sandsea bossu', en: 'Clear Northern Sandsea boss' },
  },
  {
    order: '08',
    name: 'Windswept Vales',
    cpRange: '340,000 – 620,000',
    bossName: 'Tempest Wyvern',
    primaryDrops: { tr: 'Legendary silah/zırh parçaları & Runemaster erişimi', en: 'Legendary gear & Runemaster crafting' },
    unlockRequirement: { tr: 'Garden of the Gods bossu', en: 'Clear Garden of the Gods boss' },
  },
  {
    order: '09',
    name: 'Monument Shores',
    cpRange: '620,000 – 1.1M',
    bossName: 'Abyssal Leviathan',
    primaryDrops: { tr: 'R5–R10 güçlendirme materyalleri & elit sandıklar', en: 'R5–R10 reinforcement mats & elite chests' },
    unlockRequirement: { tr: 'Windswept Vales bossu', en: 'Clear Windswept Vales boss' },
  },
  {
    order: '10',
    name: "Virtue's Gap",
    cpRange: '1.1M – 1.8M',
    bossName: 'Oathbreaker General',
    primaryDrops: { tr: 'Yüksek rütbeli rünler & Legendary kopya farmı', en: 'High-tier Runes & Legendary dupes' },
    unlockRequirement: { tr: 'Monument Shores bossu', en: 'Clear Monument Shores boss' },
  },
  {
    order: '11',
    name: 'Snowshard Keep',
    cpRange: '1.8M – 3.0M',
    bossName: 'Glacial Overlord',
    primaryDrops: { tr: 'Ana Rün farm merkezi & Ice Finger Efsanevi yüzüğü', en: 'Premier Rune hub & Ice Finger Legendary ring' },
    unlockRequirement: { tr: "Virtue's Gap bossu", en: "Clear Virtue's Gap boss" },
  },
  {
    order: '12',
    name: 'Jungle of Sorrows',
    cpRange: '3.0M – 4.8M',
    bossName: 'Venom Matriarch',
    primaryDrops: { tr: 'Mitolojik dönüşüm materyalleri & yoğun Champion avı', en: 'Mythical evolution mats & dense Champions' },
    unlockRequirement: { tr: 'Snowshard Keep bossu', en: 'Clear Snowshard Keep boss' },
  },
  {
    order: '13',
    name: 'Red Blood Sands',
    cpRange: '4.8M+',
    bossName: 'Crimson Archfiend',
    primaryDrops: { tr: 'Son seviye Mitolojik özler & en yüksek CP ganimeti', en: 'Endgame Mythical essences & peak CP loot' },
    unlockRequirement: { tr: 'Jungle of Sorrows bossu', en: 'Clear Jungle of Sorrows boss' },
  },
  {
    order: 'PvP',
    name: 'PvP Island',
    cpRange: 'Bracket Scaled',
    bossName: 'Player vs Player',
    primaryDrops: { tr: 'PvP sıralama prestiji & düello test alanı', en: 'PvP rankings & endgame duel testing' },
    unlockRequirement: { tr: 'Doğrudan açık arena', en: 'Open competitive arena' },
  },
];

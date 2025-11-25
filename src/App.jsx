import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, ArrowRight, Loader2, CheckCircle, ShoppingBag, Leaf, Droplets, Sun, Moon, HelpCircle, Bot, Zap, User, Search } from 'lucide-react';

// --- GEMINI API ANAHTARI ---
// DİKKAT: Google AI Studio'dan aldığınız anahtarı buraya girin.
const apiKey = "AIzaSyDwJnddmwqUnAAMEH2yNVy2tdFVJ8WO0DU"; 

/* =============================================================================
  BİLGİ BANKASI (FAQ - Sık Sorulan Sorular & Sohbet Niyetleri)
  =============================================================================
*/

const KNOWLEDGE_BASE = [
    // --- SIK SORULAN SORULAR ---
    {
        keywords: ['edp', 'edt', 'fark', 'farkı', 'yoğunluk'],
        answer: "📌 **EDP (Eau de Parfum)**, %15-20 arası esans içerir ve daha yoğun, kalıcıdır. **EDT (Eau de Toilette)** ise %5-15 esans oranıyla daha hafif, günlük kullanıma uygun ve taze bir yapıdadır."
    },
    {
        keywords: ['nota', 'üst', 'dip', 'kalp', 'piramit'],
        answer: "🎶 Parfümler 3 katmandan oluşur:\n1. **Üst Nota:** İlk sıkıldığında duyulan, uçucu kokular.\n2. **Kalp Nota:** Kokunun karakterini oluşturan orta kısım.\n3. **Dip Nota:** En uzun süre teninizde kalan, kokunun temeli."
    },
    {
        keywords: ['kalıcı', 'kalıcılık', 'ne kadar sürer', 'uçar mı', 'kac saat', 'kaç saat'],
        answer: "⏳ Kalıcılık cilt tipine (yağlı ciltlerde daha uzun sürer) ve parfümün türüne (EDP/EDT) göre değişir. Gold serimiz ortalama 6-8 saat, Elegancia serimiz ise 10+ saat etkisini koruyacak şekilde formüle edilmiştir."
    },
    {
        keywords: ['muadil', 'benzer', 'taklit', 'orijinal', 'çakma', 'sahte'],
        answer: "✨ Parfümlerimiz, dünyaca ünlü markaların koku profillerinden ilham alınarak, 1. sınıf esanslarla kendi laboratuvarlarımızda üretilir. 'Taklit' veya 'sahte' değil, aynı koku ailesine ait yüksek kaliteli alternatiflerdir."
    },
    {
        keywords: ['kargo', 'teslimat', 'gönderim', 'ne zaman gelir', 'hangi kargo'],
        answer: "📦 Siparişleriniz özenle paketlenir ve genellikle 24 saat içinde kargoya verilir. 1-3 iş günü içerisinde size ulaşmış olur."
    },
    {
        keywords: ['iade', 'değişim', 'beğenmezsem', 'geri'],
        answer: "🛡️ Müşteri memnuniyeti önceliğimizdir! Ambalajı/jelatini açılmamış ürünlerde 14 gün içinde koşulsuz iade ve değişim hakkınız saklıdır."
    },
    {
        keywords: ['nasıl sıkılır', 'kullanım', 'nereye'],
        answer: "💡 Parfümü temiz tene, nabız noktalarına (bilek içleri, boyun, kulak arkası) 15-20 cm uzaktan sıkmanızı öneririz. Kıyafetlere sıkmak yerine tene uygulamak kokunun karakterini daha iyi ortaya çıkarır."
    },
    
    // --- SOHBET VE NİYET ALGILAMA ---
    {
        keywords: ['soru', 'sorum', 'sorabilir miyim', 'bişey sorcam', 'bir şey soracağım', 'sormak istiyorum'],
        answer: "Tabii ki, sizi dinliyorum! Parfümler, notalar, kargo süreci veya merak ettiğiniz herhangi bir konuda sorunuzu yazabilirsiniz. 👂"
    },
    {
        keywords: ['merhaba', 'selam', 'selamlar', 'hi', 'hey', 'günaydın', 'iyi günler'],
        answer: "Merhaba! 👋 Size nasıl yardımcı olabilirim? Teste devam edebiliriz veya sorularınızı yanıtlayabilirim."
    },
    {
        keywords: ['teşekkür', 'sağol', 'tamamdır', 'anladım', 'süper', 'harika'],
        answer: "Rica ederim! 🌸 Yardımcı olabildiysem ne mutlu bana. Başka bir sorunuz var mı?"
    }
];

/* =============================================================================
  VERİ SETLERİ
  =============================================================================
*/

const GOLD_SERIES = [
  {
    id: "ELEG-GOLD-E-004",
    code: "E-004",
    name: "Burberry Classic Muadili",
    original_name: "BURBERRY",
    series: "Gold Series",
    gender: "male",
    family: "woody|aromatic",
    notes: "mint, lavender, bergamot, sandalwood, cedar, musk",
    mood_tags: "classic, elegant, timeless",
    occasion: "daily, office",
    web_url: "https://elegancevipperfume.com/urun/e-004-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/e-004.jpg"
  },
  {
    id: "ELEG-GOLD-E-007",
    code: "E-007",
    name: "Armani Code Muadili",
    original_name: "ARMANI CODE",
    series: "Gold Series",
    gender: "male",
    family: "oriental|spicy",
    notes: "bergamot, lemon, star anise, olive blossom, leather, tobacco",
    mood_tags: "mysterious, seductive, night",
    occasion: "night, date",
    web_url: "https://elegancevipperfume.com/urun/e-007-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/e-007.jpg"
  },
  {
    id: "ELEG-GOLD-E-012",
    code: "E-012",
    name: "Cool Water Muadili",
    original_name: "COOL WATER",
    series: "Gold Series",
    gender: "male",
    family: "aquatic|fresh",
    notes: "sea water, mint, lavender, jasmine, musk, oakmoss",
    mood_tags: "fresh, clean, ocean",
    occasion: "summer, daily, sport",
    web_url: "https://elegancevipperfume.com/urun/e-012-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/cool.jpg"
  },
  {
    id: "ELEG-GOLD-E-017",
    code: "E-017",
    name: "Gentleman Muadili",
    original_name: "GENTLEMAN",
    series: "Gold Series",
    gender: "male",
    family: "woody|aromatic",
    notes: "pear, cardamom, iris, lavender, vanilla, patchouli",
    mood_tags: "refined, gentleman, sophisticated",
    occasion: "office, evening",
    web_url: "https://elegancevipperfume.com/urun/e-017-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/gent.jpg"
  },
  {
    id: "ELEG-GOLD-E-022",
    code: "E-022",
    name: "Kenzo Muadili",
    original_name: "KENZO",
    series: "Gold Series",
    gender: "male",
    family: "aquatic|woody",
    notes: "sea notes, lime, pine, nutmeg, cedar, sandalwood",
    mood_tags: "marine, fresh, casual",
    occasion: "daily, summer",
    web_url: "https://elegancevipperfume.com/urun/e-022-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/22.jpg"
  },
  {
    id: "ELEG-GOLD-E-029",
    code: "E-029",
    name: "212 Men Muadili",
    original_name: "212 MEN",
    series: "Gold Series",
    gender: "male",
    family: "woody|floral",
    notes: "spices, petitgrain, lavender, ginger, sandalwood, musk",
    mood_tags: "urban, modern, cosmopolitan",
    occasion: "daily, city",
    web_url: "https://elegancevipperfume.com/urun/e-029-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/29.jpg"
  },
  {
    id: "ELEG-GOLD-E-033",
    code: "E-033",
    name: "Pi Muadili",
    original_name: "PI",
    series: "Gold Series",
    gender: "male",
    family: "oriental|woody",
    notes: "mandarin, basil, anise, neroli, vanilla, benzoin",
    mood_tags: "intellectual, warm, oriental",
    occasion: "night, date, winter",
    web_url: "https://elegancevipperfume.com/urun/e-033-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/33-1.jpg"
  },
  {
    id: "ELEG-GOLD-E-037",
    code: "E-037",
    name: "Invictus Muadili",
    original_name: "INVICTUS",
    series: "Gold Series",
    gender: "male",
    family: "fresh|aquatic",
    notes: "grapefruit, marine accord, bay leaf, jasmine, ambergris, guaiac wood",
    mood_tags: "energetic, sports, victory",
    occasion: "sport, daily, gym",
    web_url: "https://elegancevipperfume.com/urun/e-037-invictus-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2021/12/Elegance-vip-Perfume-E-037-Parfum.png"
  },
  {
    id: "ELEG-GOLD-E-048",
    code: "E-048",
    name: "Insense Ultramarine Muadili",
    original_name: "INSENSE ULTRAMARINE",
    series: "Gold Series",
    gender: "male",
    family: "aromatic|aquatic",
    notes: "blackcurrant, bergamot, mint, cardamom, cedar, vetiver",
    mood_tags: "fresh, marine, aquatic",
    occasion: "summer, daily",
    web_url: "https://elegancevipperfume.com/urun/e-048-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/48.jpg"
  },
  {
    id: "ELEG-GOLD-E-055",
    code: "E-055",
    name: "Sauvage Muadili",
    original_name: "SAUVAGE",
    series: "Gold Series",
    gender: "male",
    family: "aromatic|fougere",
    notes: "calabrian bergamot, pepper, sichuan pepper, lavender, ambroxan, cedar",
    mood_tags: "wild, fresh, spicy, popular",
    occasion: "all day, office, night",
    web_url: "https://elegancevipperfume.com/urun/e-055-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/55.jpg"
  },
  {
    id: "ELEG-GOLD-E-069",
    code: "E-069",
    name: "Aphrodisiac Mania",
    original_name: "APHRODIZIAC MANIA",
    series: "Gold Series",
    gender: "male",
    family: "gourmand|sweet",
    notes: "caramel, bergamot, mandarin, jasmine, rose, vanilla, musk",
    mood_tags: "sweet, seductive, playful",
    occasion: "night, date",
    web_url: "https://elegancevipperfume.com/urun/069-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2023/04/ELEGANCE-VIP-PERFUME-E-069.png"
  },
  {
    id: "ELEG-GOLD-E-078",
    code: "E-078",
    name: "Aventus Creed Muadili",
    original_name: "AVENTUS CREED",
    series: "Gold Series",
    gender: "male",
    family: "chypre|fruity",
    notes: "pineapple, blackcurrant, apple, birch, patchouli, musk, oakmoss, vanilla",
    mood_tags: "powerful, rich, legendary, masculine",
    occasion: "special, office, night",
    web_url: "https://elegancevipperfume.com/urun/e-078-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/78.jpg"
  },
  {
    id: "ELEG-GOLD-E-088",
    code: "E-088",
    name: "One Million Muadili",
    original_name: "ONE MILLION",
    series: "Gold Series",
    gender: "male",
    family: "woody|spicy",
    notes: "blood mandarin, grapefruit, mint, cinnamon, rose, leather, amber",
    mood_tags: "flashy, luxury, seductive",
    occasion: "night, party",
    web_url: "https://elegancevipperfume.com/urun/e-088-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/88.jpg"
  },
  {
    id: "ELEG-GOLD-E-101",
    code: "E-101",
    name: "Only The Brave Muadili",
    original_name: "ONLY THE BRAVE",
    series: "Gold Series",
    gender: "male",
    family: "oriental|woody",
    notes: "lemon, mandarin, cedar, violet, coriander, leather, amber",
    mood_tags: "brave, energetic, determined",
    occasion: "daily, sport",
    web_url: "https://elegancevipperfume.com/urun/e-101-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/101.jpg"
  },
  {
    id: "ELEG-GOLD-E-119",
    code: "E-119",
    name: "Eros Muadili",
    original_name: "EROS",
    series: "Gold Series",
    gender: "male",
    family: "aromatic|fougere",
    notes: "mint, green apple, lemon, tonka bean, ambroxan, vanilla",
    mood_tags: "passionate, strong, sexy",
    occasion: "night, club, party",
    web_url: "https://elegancevipperfume.com/urun/e-119-eau-de-parfum-for-men/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/119.jpg"
  },
  {
    id: "ELEG-GOLD-K-184",
    code: "K-184",
    name: "Omnia Coral Muadili",
    original_name: "OMNIA CORAL",
    series: "Gold Series",
    gender: "female",
    family: "fresh|fruity",
    notes: "bergamot, goji berry, pomegranate, water lily, musk",
    mood_tags: "fresh, vibrant, youthful, sweet",
    occasion: "summer, daily",
    web_url: "https://elegancevipperfume.com/urun/k-184-eau-de-parfum-for-women/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/k-184.jpg"
  },
  {
    id: "ELEG-GOLD-U-182",
    code: "U-182",
    name: "Andromeda Muadili",
    original_name: "ANDROMEDA",
    series: "Gold Series",
    gender: "unisex",
    family: "oriental|floral",
    notes: "ylang-ylang, water jasmine, bergamot, pear, peach, amber, vanilla",
    mood_tags: "luxury, artistic, intense",
    occasion: "special, night",
    web_url: "https://elegancevipperfume.com/urun/u-182-eau-de-parfum-for-unisex/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/10/andromeda-700x700.jpg.webp"
  },
  {
    id: "ELEG-GOLD-K-004",
    code: "K-004",
    name: "Burberry Weekend Muadili",
    original_name: "BURBERRY WEEKEND",
    series: "Gold Series",
    gender: "female",
    family: "floral",
    notes: "mignonette, mandarin, sage, violet root, iris, peach, musk",
    mood_tags: "relaxing, weekend, casual",
    occasion: "daily, weekend",
    web_url: "https://elegancevipperfume.com/urun/k-004-eau-de-parfum-for-women/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/k-004.jpg"
  },
  {
    id: "ELEG-GOLD-K-023",
    code: "K-023",
    name: "Hypnotic Poison Muadili",
    original_name: "HYPNOTIC POISON",
    series: "Gold Series",
    gender: "female",
    family: "oriental|vanilla",
    notes: "apricot, plum, coconut, tuberose, jasmine, vanilla, almond",
    mood_tags: "seductive, hypnotic, sweet",
    occasion: "night, winter, romantic",
    web_url: "https://elegancevipperfume.com/urun/k-023-eau-de-parfum-for-women/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/k-023.jpg"
  },
   {
    id: "ELEG-GOLD-K-015",
    code: "K-015",
    name: "Gucci Rush Muadili",
    original_name: "GUCCI RUSH",
    series: "Gold Series",
    gender: "female",
    family: "chypre|fruity",
    notes: "peach, gardenia, freesia, coriander, rose, vanilla, patchouli",
    mood_tags: "impulsive, irresistible, sharp",
    occasion: "night, party",
    web_url: "https://elegancevipperfume.com/urun/k-015-eau-de-parfum-for-women/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/k-015.jpg"
  },
   {
    id: "ELEG-GOLD-K-020",
    code: "K-020",
    name: "Si Muadili",
    original_name: "SI",
    series: "Gold Series",
    gender: "female",
    family: "chypre|fruity",
    notes: "blackcurrant, freesia, may rose, vanilla, patchouli, ambroxan",
    mood_tags: "chic, voluptuous, intense, soft",
    occasion: "office, date, daily",
    web_url: "https://elegancevipperfume.com/urun/k-020-eau-de-parfum-for-women/",
    image_url: "https://elegancevipperfume.com/wp-content/uploads/2025/09/k-020.jpg"
  }
];

const ELEGANCIA_SERIES = [
  {
    id: "elegancia-001",
    code: "ELG-001",
    name: "Narcotic",
    original_name: "NARKOTIK",
    series: "Elegancia Series",
    gender: "unisex",
    family: "amber|floral",
    notes: "bergamot, saffron, peach, jasmine, rose, vanilla, musk",
    mood_tags: "romantic, luxurious, addictive, seductive",
    occasion: "evening, night",
    web_url: "https://elegancevipperfume.com/urun/elegancia-narcotic/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Elegancia+Narcotic"
  },
  {
    id: "elegancia-002",
    code: "ELG-002",
    name: "Anatolia",
    original_name: "ANGEL'S SHARE",
    series: "Elegancia Series",
    gender: "unisex",
    family: "amber|gourmand",
    notes: "cognac, oak, cinnamon, tonka bean, praline, vanilla, sandalwood",
    mood_tags: "warm, boozy, sweet, elegant, spicy",
    occasion: "night, dinner, formal",
    web_url: "https://elegancevipperfume.com/urun/elegancia-anatolia/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Elegancia+Anatolia"
  },
  {
    id: "elegancia-003",
    code: "ELG-003",
    name: "Reflection",
    original_name: "MEGAMARE",
    series: "Elegancia Series",
    gender: "unisex",
    family: "aquatic|aromatic",
    notes: "bergamot, lemon, sea notes, seaweed, ambergris, musk, cedar",
    mood_tags: "fresh, marine, clean, energizing",
    occasion: "daytime, evening, casual",
    web_url: "https://elegancevipperfume.com/urun/elegancia-reflection/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Elegancia+Reflection"
  },
  {
    id: "elegancia-004",
    code: "ELG-004",
    name: "Silver Ambiance",
    original_name: "ALTHAIR",
    series: "Elegancia Series",
    gender: "unisex",
    family: "amber|woody",
    notes: "vanilla, cinnamon, bergamot, cardamom, praline, guaiac wood, amber",
    mood_tags: "warm, spicy, sweet, elegant",
    occasion: "evening, night, formal",
    web_url: "https://elegancevipperfume.com/urun/elegancia-silver-ambiance/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Silver+Ambiance"
  },
  {
    id: "elegancia-005",
    code: "ELG-005",
    name: "Majestic Oud",
    original_name: "OUD MARACUJA",
    series: "Elegancia Series",
    gender: "unisex",
    family: "oud|fruity",
    notes: "passionfruit, saffron, rhubarb, maracuja, turkish rose, oud, leather",
    mood_tags: "exotic, fruity, bold, unique",
    occasion: "daytime, evening, luxury",
    web_url: "https://elegancevipperfume.com/urun/elegancia-majestic-oud/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Majestic+Oud"
  },
  {
    id: "elegancia-006",
    code: "ELG-006",
    name: "Majestic Aura",
    original_name: "GANYMEDE",
    series: "Elegancia Series",
    gender: "unisex",
    family: "woody|spicy",
    notes: "mandarin, saffron, immortelle, violet, mineral notes, suede, akigalawood",
    mood_tags: "fresh, mineral, elegant, futuristic",
    occasion: "daytime, evening, formal",
    web_url: "https://elegancevipperfume.com/urun/elegancia-majestic-aura/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Majestic+Aura"
  },
  {
    id: "elegancia-007",
    code: "ELG-007",
    name: "Amber",
    original_name: "OMBRE NOMADE",
    series: "Elegancia Series",
    gender: "unisex",
    family: "woody|oriental",
    notes: "agarwood (oud), raspberry, rose, benzoin, incense, birch",
    mood_tags: "smoky, deep, opulent, intense",
    occasion: "evening, night, luxury",
    web_url: "https://elegancevipperfume.com/urun/elegancia-amber/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Elegancia+Amber"
  },
  {
    id: "elegancia-008",
    code: "ELG-008",
    name: "Velvet Cardinal",
    original_name: "GODDESS",
    series: "Elegancia Series",
    gender: "female",
    family: "floral|gourmand",
    notes: "vanilla bean, cocoa, lavender, jasmine, rose, cacao flower",
    mood_tags: "soft, warm, sweet, feminine",
    occasion: "daytime, evening, formal",
    web_url: "https://elegancevipperfume.com/urun/elegancia-velvet-cardinal/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Velvet+Cardinal"
  },
  {
    id: "elegancia-009",
    code: "ELG-009",
    name: "Dark",
    original_name: "AMBER WOOD",
    series: "Elegancia Series",
    gender: "unisex",
    family: "woody|amber",
    notes: "apple, white pepper, cardamom, lavender, orris root, cedarwood, amber",
    mood_tags: "warm, spicy, elegant, masculine",
    occasion: "evening, night, formal",
    web_url: "https://elegancevipperfume.com/urun/elegancia-dark/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Elegancia+Dark"
  },
  {
    id: "elegancia-010",
    code: "ELG-010",
    name: "Elegant Woman",
    original_name: "L'INTERDIT",
    series: "Elegancia Series",
    gender: "female",
    family: "woody|amber",
    notes: "apple, white pepper, cardamom, lavender, orris root, cedarwood",
    mood_tags: "warm, spicy, elegant, masculine",
    occasion: "evening, night, formal",
    web_url: "https://elegancevipperfume.com/urun/elegancia-elegant-woman/",
    image_url: "https://via.placeholder.com/300x300/F8F8F8/D4AF37?text=Elegant+Woman"
  }
];

const HOME_FRAGRANCES = [
  {
    name: "Akdeniz Esintisi Reed Diffuser",
    family: "Deniz & Narenciye",
    mood_tags: "Ferah, Temiz, Canlandırıcı",
    recommend_for: "Ferah ve deniz esintili kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/akdeniz-esintisi-reed-diffuser-130-ml/"
  },
  {
    name: "Egzotik Reed Diffuser",
    family: "Meyvemsi",
    mood_tags: "Egzotik, Tatlı, Sıcak",
    recommend_for: "Tropikal ve tatlı kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/egzotik-reed-diffuser-130-ml/"
  },
  {
    name: "Kavun Reed Diffuser",
    family: "Meyvemsi",
    mood_tags: "Tatlı, Ferah, Meyvemsi",
    recommend_for: "Meyvemsi kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/kavun-reed-diffuser-130-ml/"
  },
  {
    name: "Portakal & Limon Reed Diffuser",
    family: "Narenciye",
    mood_tags: "Canlandırıcı, Ferah, Enerjik",
    recommend_for: "Ferah ve narenciye kokularını sevenler",
    web_url: "https://elegancevipperfume.com/urun/portakal-limon-reed-diffuser-130-ml/"
  },
  {
    name: "Şeftali Reed Diffuser",
    family: "Meyvemsi",
    mood_tags: "Tatlı, Yumuşak, Neşeli",
    recommend_for: "Meyvemsi ve yumuşak kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/seftali-reed-diffuser-130-ml/"
  },
  {
    name: "Vanilya Reed Diffuser",
    family: "Gourmand",
    mood_tags: "Sıcak, Tatlı, Rahatlatıcı",
    recommend_for: "Tatlı ve sıcak kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/vanilya-reed-diffuser-130-ml/"
  },
  {
    name: "Sakız Reed Diffuser",
    family: "Tatlı",
    mood_tags: "Ferah, Temiz, Yumuşak",
    recommend_for: "Ferah ve tatlı kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/sakiz-reed-diffuser-130-ml/"
  },
  {
    name: "Sandal Reed Diffuser",
    family: "Woody",
    mood_tags: "Sıcak, Zarif, Huzurlu",
    recommend_for: "Odunsu ve zarif kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/sandal-reed-diffuser-130-ml/"
  },
  {
    name: "Ananas Reed Diffuser",
    family: "Meyvemsi",
    mood_tags: "Tatlı, Egzotik, Canlı",
    recommend_for: "Meyvemsi ve tropikal kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/ananas-reed-diffuser-130-ml/"
  },
  {
    name: "Gül Reed Diffuser",
    family: "Floral",
    mood_tags: "Zarif, Romantik, Yumuşak",
    recommend_for: "Çiçeksi kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/gul-reed-diffuser-130-ml/"
  },
  {
    name: "Lavanta Reed Diffuser",
    family: "Aromatik",
    mood_tags: "Huzurlu, Temiz, Rahatlatıcı",
    recommend_for: "Ferah ve rahatlatıcı kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/lavanta-reed-diffuser-130-ml/"
  },
  {
    name: "Mango Reed Diffuser",
    family: "Meyvemsi Tropikal",
    mood_tags: "Tatlı, Neşeli, Tropikal",
    recommend_for: "Meyvemsi kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/mango-reed-diffuser-130-ml/"
  },
  {
    name: "Okyanus Reed Diffuser",
    family: "Aquatic",
    mood_tags: "Ferah, Temiz, Canlandırıcı",
    recommend_for: "Deniz esintili kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/okyanus-reed-diffuser-130-ml/"
  },
  {
    name: "Kır Papatyası Reed Diffuser",
    family: "Floral",
    mood_tags: "Doğal, Temiz, Huzurlu",
    recommend_for: "Doğal çiçek kokularını sevenler",
    web_url: "https://elegancevipperfume.com/urun/kir-papatyasi-reed-diffuser-130-ml/"
  },
  {
    name: "Portakal Reed Diffuser",
    family: "Narenciye",
    mood_tags: "Enerjik, Canlandırıcı, Ferah",
    recommend_for: "Ferah ve meyvemsi kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/portakal-reed-diffuser-130-ml/"
  },
  {
    name: "Pudra Reed Diffuser",
    family: "Powdery",
    mood_tags: "Yumuşak, Bebeksi, Temiz",
    recommend_for: "Pudralı ve temiz kokuları sevenler",
    web_url: "https://elegancevipperfume.com/urun/pudra-reed-diffuser-130-ml/"
  }
];

/* =============================================================================
  YARDIMCI FONKSİYONLAR
  =============================================================================
*/

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const shuffleArray = (array) => {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
};

// --- GEMINI API ÇAĞRISI ---
async function callGemini(prompt) {
    if (!apiKey) {
        console.error("API Anahtarı Eksik! Lütfen 'const apiKey' değişkenini doldurun.");
        return null;
    }

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (error) {
        console.error("Gemini API Error:", error);
        return null;
    }
}

/* =============================================================================
  ANA UYGULAMA (COMPONENT)
  =============================================================================
*/

export default function EleganceScentAssistant() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState('INTRO');
  const [isWaitingForQuestion, setIsWaitingForQuestion] = useState(false);
  const [isAIMode, setIsAIMode] = useState(false);
  const [userData, setUserData] = useState({
    name: '',
    purpose: '',
    usage: '',
    notes: '',
    series: ''
  });
  
  const messagesEndRef = useRef(null);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    startConversation();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const addMessage = (text, sender, type = 'text', extras = null) => {
    setMessages(prev => [...prev, { text, sender, type, extras, id: Date.now() + Math.random() }]);
  };

  const startConversation = async () => {
    setIsTyping(true);
    await delay(1000);
    addMessage("Merhaba! 🌸 Ben Elegance VIP Parfüm Asistanı.", 'bot');
    
    await delay(600);
    addMessage("İsterseniz klasik testimizle size uygun kokuyu bulalım, isterseniz **✨ AI (Yapay Zeka)** modunu açarak hayalinizdeki kokuyu bana tarif edin.", 'bot');
    
    await delay(800);
    setIsTyping(false);
    addMessage("Önce tanışalım mı? İsminizi öğrenebilir miyim?", 'bot');
    setCurrentStep('NAME');
  };

  const handleUserInput = async (text) => {
    if (!text.trim()) return;

    addMessage(text, 'user');
    setInputValue('');
    setIsTyping(true);
    await processResponse(text);
  };

  // --- FEATURE 2: AI HİKAYE OLUŞTURUCU ---
  const handleGenerateStory = async (product) => {
      setIsTyping(true);
      addMessage(`✨ **${product.name}** için özel bir hikaye oluşturuluyor...`, 'bot');

      const prompt = `
        Sen profesyonel, şiirsel ve etkileyici bir parfüm metin yazarısın.
        Aşağıdaki parfüm için Türkçe, kısa (maksimum 3 cümle), büyüleyici ve duygusal bir hikaye/tanıtım yazısı yaz.
        
        Parfüm: ${product.name}
        Notalar: ${product.notes}
        Mood: ${product.mood_tags}
        Family: ${product.family}
        
        Sadece hikayeyi yaz, başka bir şey yazma.
      `;

      const story = await callGemini(prompt);
      setIsTyping(false);
      if (story) {
          addMessage(story, 'bot');
      } else {
          addMessage("Hikaye şu an oluşturulamadı ama kokunun kendisi zaten bir şiir gibi! 🌸", 'bot');
      }
  };

  // --- FEATURE 3: AI KARAKTER (PERSONA) ANALİZİ ---
  const handleAnalyzePersona = async (product) => {
      setIsTyping(true);
      addMessage(`🔍 **${product.name}** notaları analiz ediliyor, karakter profili çıkarılıyor...`, 'bot');

      const prompt = `
        Sen uzman bir parfümörsün.
        Parfüm: ${product.name}
        Notalar: ${product.notes}
        Mood: ${product.mood_tags}
        
        Bu kokuyu tercih edecek kişinin "Karakter Analizini" yap. 
        Bu kişi nasıl biridir? Giyim tarzı nasıldır? Hangi ortamlarda bulunur?
        2 kısa cümle ile, samimi ve fal bakar gibi eğlenceli bir dille anlat. Türkçe olsun.
      `;

      const persona = await callGemini(prompt);
      setIsTyping(false);
      if (persona) {
          addMessage(`👤 **Karakter Analizi:**\n${persona}`, 'bot');
      } else {
          addMessage("Karakter analizinde küçük bir sorun oldu, ama bu koku kesinlikle çok özel biri için! ✨", 'bot');
      }
  };

  // Veritabanında Ürün Arama Fonksiyonu
  const searchProductInDatabase = (text) => {
      const lowerText = text.toLowerCase();
      const allProducts = [...GOLD_SERIES, ...ELEGANCIA_SERIES];
      return allProducts.find(product => {
          return (
              (product.original_name && lowerText.includes(product.original_name.toLowerCase())) ||
              (product.name && lowerText.includes(product.name.toLowerCase())) ||
              (product.code && lowerText.includes(product.code.toLowerCase()))
          );
      });
  };

  const checkKnowledgeBase = (text) => {
    const lowerText = text.toLowerCase();
    return KNOWLEDGE_BASE.find(item => 
        item.keywords.some(k => lowerText.includes(k))
    );
  };

  const matchKeyword = (input, keywords) => {
    const lowerInput = input.toLowerCase();
    return keywords.some(k => lowerInput.includes(k));
  };

  const processResponse = async (text) => {
    const lowerText = text.toLowerCase();
    
    // --- ÖNCELİK 0: AI MODU AÇIK MI? (Feature 1) ---
    if (isAIMode) {
        await handleAIResponse(text);
        return;
    }

    await delay(800);

    // 1. ÖNCELİK: DİREKT ÜRÜN ARAMA 
    const matchedProduct = searchProductInDatabase(text);
    if (matchedProduct) {
        addMessage(`Harika bir seçim! Aradığınız **${matchedProduct.original_name}** notalarına sahip muadilimiz stoklarımızda mevcut. 🔥`, 'bot');
        await delay(1000);
        checkStockAndRecommend(matchedProduct); 
        setIsTyping(false);
        return; 
    }

    // 2. KNOWLEDGE BASE KONTROLÜ
    const faqMatch = checkKnowledgeBase(text);
    if (faqMatch) {
        addMessage(faqMatch.answer, 'bot');
        if (faqMatch.keywords.includes('soru') || faqMatch.keywords.includes('sorum')) {
             setIsWaitingForQuestion(true);
             setIsTyping(false);
             return;
        }
        await delay(1500);
        repeatCurrentStepPrompt();
        setIsTyping(false);
        return; 
    }

    // 3. ANKET AKIŞI
    if (isWaitingForQuestion) {
        addMessage("Bu konuda henüz detaylı bilgim yok ama uzman ekibimize ileteceğim. Biz şimdi size en uygun kokuyu bulmaya dönelim mi? 🌸", 'bot');
        setIsWaitingForQuestion(false);
        await delay(1000);
        repeatCurrentStepPrompt();
        setIsTyping(false);
        return;
    }

    const hasMatch = (keywords) => matchKeyword(text, keywords);

    switch (currentStep) {
      case 'NAME':
        setUserData(prev => ({ ...prev, name: text.split(' ')[0] }));
        addMessage(`Memnun oldum ${text.split(' ')[0]}! ✨ Parfümü kendiniz için mi yoksa bir hediye olarak mı düşünüyorsunuz?`, 'bot');
        addMessage(null, 'bot', 'options', { options: ['Kendim İçin', 'Hediye'] });
        setCurrentStep('PREF_PURPOSE');
        break;

      case 'PREF_PURPOSE':
        if (hasMatch(['hediye', 'başkası', 'arkadaş', 'sevgili', 'eş', 'dost', 'anne', 'baba'])) {
            setUserData(prev => ({ ...prev, purpose: 'Gift' }));
        } else if (hasMatch(['kendim', 'kendime', 'bana', 'şahsıma', 'kendisi'])) {
            setUserData(prev => ({ ...prev, purpose: 'Self' }));
        } else {
            addMessage("Bunu tam anlayamadım 😔 Parfümü **kendiniz** için mi arıyorsunuz, yoksa **hediye** olarak mı?", 'bot');
            setIsTyping(false);
            return;
        }
        addMessage("Peki, bu kokuyu daha çok hangi ortamlarda kullanmayı planlıyorsunuz?", 'bot');
        addMessage(null, 'bot', 'options', { 
            options: ['🏢 Ofis / Günlük', '🎉 Gece / Özel', '🌞 Yaz / Ferah'] 
        });
        setCurrentStep('PREF_USAGE');
        break;

      case 'PREF_USAGE':
        let usageVal = '';
        if (hasMatch(['gece', 'özel', 'davet', 'akşam', 'düğün', 'yemek', 'randevu'])) usageVal = 'night';
        else if (hasMatch(['yaz', 'tatil', 'sıcak', 'deniz', 'sahil', 'güneş', 'plaj'])) usageVal = 'summer';
        else if (hasMatch(['ofis', 'iş', 'günlük', 'okul', 'gündüz', 'toplantı', 'spor'])) usageVal = 'office';
        
        if (!usageVal) {
              addMessage("Bu kısmı tam yakalayamadım 🤔 Aradığınız koku daha çok **ofis/günlük** kullanım mı, **özel geceler** için mi, yoksa **yazlık** ferah bir koku mu?", 'bot');
              setIsTyping(false);
              return;
        }
        setUserData(prev => ({ ...prev, usage: usageVal }));
        addMessage("Sizi en çok hangi koku notaları mutlu eder? Tarzınızı aşağıya yazabilirsiniz.", 'bot');
        addMessage(null, 'bot', 'options', { 
            options: ['🌿 Ferah & Temiz', '🔥 Odunsu & Baharatlı', '🍬 Tatlı & Vanilya', '🌸 Çiçeksi & Zarif'] 
        });
        setCurrentStep('PREF_NOTES');
        break;

      case 'PREF_NOTES':
        let notesVal = '';
        if (hasMatch(['odun', 'baharat', 'sert', 'erkeksi', 'ağır', 'tarçın', 'tütün'])) notesVal = 'woody';
        else if (hasMatch(['tatlı', 'şeker', 'vanilya', 'yoğun', 'çikolata', 'karamel', 'meyve'])) notesVal = 'sweet';
        else if (hasMatch(['çiçek', 'gül', 'yasemin', 'kadınsı', 'pudra', 'zarif'])) notesVal = 'floral';
        else if (hasMatch(['ferah', 'temiz', 'su', 'sabun', 'limon', 'okyanus', 'hafif', 'narenciye'])) notesVal = 'fresh';
        
        if (!notesVal) {
            addMessage("Koku zevkinizi tam olarak çıkaramadım. Size en yakın olanı yazar mısınız? **Ferah**, **Odunsu**, **Tatlı** veya **Çiçeksi**?", 'bot');
            setIsTyping(false);
            return;
        }
        setUserData(prev => ({ ...prev, notes: notesVal }));
        addMessage("Son bir soru: Günlük kullanıma uygun imza bir koku mu, yoksa çok özel ve lüks (niş) bir seri mi istersiniz?", 'bot');
        addMessage(null, 'bot', 'options', { 
            options: ['Günlük (Gold Serisi)', 'Lüks (Elegancia Serisi)'] 
        });
        setCurrentStep('PREF_SERIES');
        break;

      case 'PREF_SERIES':
        let selectedSeries = '';
        if (hasMatch(['lüks', 'niş', 'elegancia', 'özel', 'kalıcı', 'pahalı', 'seçkin'])) selectedSeries = 'Elegancia';
        else if (hasMatch(['günlük', 'gold', 'uygun', 'standart', 'normal', 'her gün', 'klasik'])) selectedSeries = 'Gold';
        
        if (!selectedSeries) {
            addMessage("Hangi seriyi tercih edersiniz? **Günlük** kullanım için Gold Serisi mi, yoksa daha **Lüks** ve yoğun Elegancia Serisi mi?", 'bot');
            setIsTyping(false);
            return;
        }
        setUserData(prev => ({ ...prev, series: selectedSeries }));
        await findBestMatch(selectedSeries, userData.notes, userData.usage);
        break;

      default:
        addMessage("Yeni bir arama yapmak isterseniz sayfayı yenileyebilirsiniz 🌸", 'bot');
        break;
    }
    setIsTyping(false);
  };

  // --- FEATURE 1: GEMINI İLE AKILLI EŞLEŞTİRME ---
  const handleAIResponse = async (userText) => {
      const productContext = [...GOLD_SERIES, ...ELEGANCIA_SERIES].map(p => 
          `ID: ${p.id}, Name: ${p.name}, Original: ${p.original_name}, Notes: ${p.notes}, Mood: ${p.mood_tags}, Family: ${p.family}`
      ).join('\n');

      const prompt = `
          Sen Elegance VIP için yapay zeka destekli bir parfüm danışmanısın.
          GÖREV:
          Kullanıcının girdisini analiz et.
          Aşağıdaki ÜRÜN KATALOĞU içinden bu tarife EN UYGUN olan tek bir parfümü seç.
          
          ÜRÜN KATALOĞU:
          ${productContext}
          
          KULLANICI GİRDİSİ: "${userText}"
          
          YANIT FORMATI (JSON OLARAK DÖN):
          {
            "recommended_product_id": "Seçilen parfümün ID'si",
            "reasoning": "Neden bu parfümü seçtiğini açıklayan, kullanıcıya hitap eden, samimi ve ikna edici Türkçe bir açıklama (Maksimum 2 cümle)."
          }
          Eğer hiçbir ürün uygun değilse, "recommended_product_id" değerini null yap.
      `;

      try {
          const resultText = await callGemini(prompt);
          // JSON verisini temizle
          const cleanJson = resultText.replace(/```json/g, '').replace(/```/g, '').trim();
          const result = JSON.parse(cleanJson);

          if (result.recommended_product_id) {
              const product = [...GOLD_SERIES, ...ELEGANCIA_SERIES].find(p => p.id === result.recommended_product_id);
              if (product) {
                  addMessage(result.reasoning, 'bot');
                  await delay(1000);
                  checkStockAndRecommend(product, true); // True: AI'dan geldi
              } else {
                  addMessage("Üzgünüm, teknik bir hata oluştu.", 'bot');
              }
          } else {
              addMessage(result.reasoning || "Ne yazık ki tam olarak buna uygun bir eşleşme bulamadım. 🌸", 'bot');
          }

      } catch (error) {
          console.error("AI Error", error);
          addMessage("Bağlantıda küçük bir sorun oldu, klasik testimizle devam edelim mi?", 'bot');
          setIsAIMode(false);
      }
      setIsTyping(false);
  };

  const repeatCurrentStepPrompt = () => {
    switch (currentStep) {
        case 'NAME': addMessage("Tanışma faslında kalmıştık 😊 İsminizi öğrenebilir miyim?", 'bot'); break;
        case 'PREF_PURPOSE': addMessage("Peki, parfümü **kendiniz** için mi yoksa **hediye** olarak mı düşünüyorsunuz?", 'bot'); break;
        case 'PREF_USAGE': addMessage("Kaldığımız yerden devam edelim... Kokuyu daha çok hangi **ortamlarda** kullanmayı planlıyorsunuz?", 'bot'); break;
        case 'PREF_NOTES': addMessage("Sizi en çok yansıtan koku tarzı hangisiydi? (**Ferah**, **Odunsu**, **Tatlı**, **Çiçeksi**)", 'bot'); break;
        case 'PREF_SERIES': addMessage("Son olarak; **Günlük** kullanım mı yoksa **Lüks** (Elegancia) seri mi tercih edersiniz?", 'bot'); break;
        default: break;
    }
  };

  const findBestMatch = async (seriesPreference, userNotes, userUsage) => {
    setIsTyping(true);
    let dataset = seriesPreference === 'Elegancia' ? [...ELEGANCIA_SERIES] : [...GOLD_SERIES];
    dataset = shuffleArray(dataset);
    let scoredProducts = dataset.map(product => {
        let score = 0;
        const pFamily = product.family.toLowerCase();
        const pMood = product.mood_tags.toLowerCase();
        const pOccasion = product.occasion.toLowerCase();
        const pNotes = product.notes.toLowerCase();

        if (userNotes === 'fresh' && (pFamily.includes('aquatic') || pFamily.includes('fresh') || pNotes.includes('bergamot') || pMood.includes('fresh'))) score += 5;
        if (userNotes === 'woody' && (pFamily.includes('woody') || pFamily.includes('fougere') || pMood.includes('warm'))) score += 5;
        if (userNotes === 'sweet' && (pFamily.includes('gourmand') || pFamily.includes('oriental') || pNotes.includes('vanilla'))) score += 5;
        if (userNotes === 'floral' && (pFamily.includes('floral') || pNotes.includes('jasmine') || pNotes.includes('rose'))) score += 5;
        if (userUsage === 'night' && (pOccasion.includes('night') || pMood.includes('intense') || pMood.includes('seductive'))) score += 3;
        if (userUsage === 'office' && (pOccasion.includes('office') || pMood.includes('clean') || pMood.includes('daily'))) score += 3;
        if (userUsage === 'summer' && (pOccasion.includes('summer') || pFamily.includes('fresh') || pFamily.includes('aquatic'))) score += 3;
        if (userUsage === 'summer' && (pFamily.includes('gourmand') || pMood.includes('heavy'))) score -= 2;
        if (userUsage === 'office' && pMood.includes('seductive')) score -= 1;
        return { ...product, score };
    });
    scoredProducts.sort((a, b) => b.score - a.score);
    const bestMatch = scoredProducts[0];
    await checkStockAndRecommend(bestMatch);
  };

  const checkStockAndRecommend = async (product, fromAI = false) => {
    setIsTyping(false);
    addMessage(`"${product.name}" için stok durumu kontrol ediliyor...`, 'bot', 'stock_check');
    
    await delay(2000); 

    if (!fromAI) {
        const story = generateStory(product);
        addMessage(story, 'bot');
        await delay(1000);
    }
    
    addMessage(null, 'bot', 'product_card', { product });
    await delay(1000);
    recommendHomeFragrance(product);
    setCurrentStep('FINISHED'); 
  };

  const generateStory = (product) => {
    const noteDesc = product.notes.split(',').slice(0, 2).join(' ve ');
    if (product.series === 'Elegancia Series') {
        return `Zevkiniz gerçekten çok rafine! ✨\n\nSizin için seçtiğim **${product.name}**, ${noteDesc} notalarının büyüleyici dansıyla teninizde lüks bir imza bırakacak.`;
    } else {
        return `Tam isabet! 🎯\n\nSizin için **${product.original_name}** esintileri taşıyan harika bir önerim var. ${capitalize(noteDesc)} ile açılış yapan bu koku, gün boyu enerjinizi yüksek tutacak.`;
    }
  };

  const recommendHomeFragrance = (perfume) => {
    let homeMatch = HOME_FRAGRANCES[0];
    // Basit eşleştirme
    if (perfume.family.includes('aquatic') || perfume.family.includes('fresh')) {
        homeMatch = HOME_FRAGRANCES.find(h => h.name.includes('Akdeniz') || h.name.includes('Okyanus'));
    } else if (perfume.family.includes('woody') || perfume.family.includes('oriental')) {
        homeMatch = HOME_FRAGRANCES.find(h => h.name.includes('Sandal') || h.name.includes('Egzotik'));
    } else if (perfume.family.includes('floral')) {
        homeMatch = HOME_FRAGRANCES.find(h => h.name.includes('Lavanta') || h.name.includes('Gül') || h.name.includes('Papatya'));
    } else if (perfume.family.includes('fruity') || perfume.family.includes('gourmand')) {
        homeMatch = HOME_FRAGRANCES.find(h => h.name.includes('Mango') || h.name.includes('Kavun') || h.name.includes('Ananas'));
    } else if (perfume.family.includes('citrus') || perfume.family.includes('narenciye')) {
        homeMatch = HOME_FRAGRANCES.find(h => h.name.includes('Portakal'));
    }
    if (!homeMatch) homeMatch = HOME_FRAGRANCES[0];
    addMessage(`Küçük bir ipucu: Bu parfümü beğenenler, yaşam alanlarında **${homeMatch.name}** kullanmayı da çok seviyor. 🏡✨`, 'bot', 'home_fragrance', { product: homeMatch });
  };

  return (
    <div className={`flex flex-col h-screen font-sans overflow-hidden relative transition-colors duration-500 ${isAIMode ? 'bg-indigo-950 text-indigo-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Arkaplan Efektleri */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[100px] animate-pulse transition-colors duration-500 ${isAIMode ? 'bg-purple-900/40' : 'bg-amber-100/50'}`}></div>
        <div className={`absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] animate-pulse delay-1000 transition-colors duration-500 ${isAIMode ? 'bg-blue-900/40' : 'bg-blue-100/40'}`}></div>
      </div>

      {/* Header */}
      <header className={`relative z-10 p-4 border-b backdrop-blur-md flex items-center justify-between shadow-sm transition-colors duration-500 ${isAIMode ? 'bg-indigo-900/80 border-indigo-800' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors duration-500 ${isAIMode ? 'bg-indigo-500 shadow-indigo-500/50' : 'bg-gradient-to-br from-amber-400 to-amber-600 shadow-amber-200'}`}>
            {isAIMode ? <Bot className="text-white w-6 h-6" /> : <Sparkles className="text-white w-5 h-5" />}
          </div>
          <div>
            <h1 className={`font-bold text-lg tracking-wide transition-colors ${isAIMode ? 'text-white' : 'text-slate-800'}`}>
              ELEGANCE VIP
            </h1>
            <p className={`text-xs font-medium transition-colors ${isAIMode ? 'text-indigo-300' : 'text-slate-500'}`}>
              {isAIMode ? '✨ AI Koku Dedektifi Aktif' : 'AI Scent Assistant'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2 items-center">
            <button 
                onClick={() => {
                    setIsAIMode(!isAIMode);
                    addMessage(isAIMode ? "AI modunu kapattım, klasik moda dönüyoruz. 🍃" : "✨ AI Koku Dedektifi modunu açtım! Bana hislerini, hayalindeki mekanı veya sadece ruh halini anlat, en uygun kokuyu bulayım. 🔮", 'bot');
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border ${
                    isAIMode 
                    ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]' 
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
            >
                <Zap size={14} className={isAIMode ? 'fill-white animate-pulse' : ''} />
                {isAIMode ? 'AI Modu AÇIK' : 'AI Modunu Aç'}
            </button>
        </div>
      </header>

      {/* Chat Alanı */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 relative z-10 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
            
            {msg.sender === 'bot' && (
              <div className={`w-8 h-8 rounded-full border shadow-sm flex items-center justify-center mr-3 mt-1 flex-shrink-0 transition-colors ${isAIMode ? 'bg-indigo-800 border-indigo-700' : 'bg-white border-slate-200'}`}>
                <Sparkles size={14} className={isAIMode ? 'text-indigo-300' : 'text-amber-500'} />
              </div>
            )}

            <div className={`max-w-[85%] md:max-w-[70%] space-y-2`}>
              
              {msg.text && (
                <div className={`p-4 rounded-2xl shadow-sm leading-relaxed text-sm md:text-base border whitespace-pre-line
                  ${msg.sender === 'user' 
                    ? (isAIMode ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-800 text-white border-transparent')
                    : (isAIMode ? 'bg-indigo-900/80 border-indigo-700 text-indigo-100' : 'bg-white border-slate-100 text-slate-700 shadow-md')
                  } ${msg.sender === 'user' ? 'rounded-br-none' : 'rounded-bl-none'}`}>
                   {msg.text}
                </div>
              )}

              {msg.type === 'stock_check' && (
                <div className={`flex items-center gap-3 p-3 rounded-xl border text-sm shadow-sm ${isAIMode ? 'bg-indigo-900/50 border-indigo-700 text-indigo-200' : 'bg-green-50 border-green-200 text-green-700'}`}>
                   <Loader2 className="animate-spin w-4 h-4" />
                   <span>{msg.text || "Stok kontrol ediliyor..."}</span>
                </div>
              )}

              {msg.type === 'product_card' && msg.extras?.product && (
                  <div className={`rounded-2xl overflow-hidden border shadow-lg transition-colors ${isAIMode ? 'bg-indigo-900/90 border-indigo-700' : 'bg-white border-slate-200'}`}>
                      <div className="relative h-48 w-full bg-gray-100">
                          <img 
                              src={msg.extras.product.image_url} 
                              alt={msg.extras.product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null; 
                                e.target.src = "https://via.placeholder.com/400x300?text=Elegance+VIP"
                              }}
                          />
                          <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                              {msg.extras.product.code}
                          </div>
                      </div>
                      <div className="p-4 space-y-3">
                          <div>
                              <h3 className={`font-bold text-lg ${isAIMode ? 'text-white' : 'text-slate-800'}`}>{msg.extras.product.name}</h3>
                              <p className={`text-xs font-medium ${isAIMode ? 'text-indigo-300' : 'text-slate-500'}`}>
                                  Orijinal: {msg.extras.product.original_name}
                              </p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                              {msg.extras.product.mood_tags.split(',').map((tag, i) => (
                                  <span key={i} className={`text-[10px] px-2 py-1 rounded-full uppercase tracking-wider ${isAIMode ? 'bg-indigo-800 text-indigo-200' : 'bg-slate-100 text-slate-600'}`}>
                                      {tag.trim()}
                                  </span>
                              ))}
                          </div>
                          
                          <p className={`text-sm italic ${isAIMode ? 'text-indigo-200' : 'text-slate-600'}`}>
                              "{msg.extras.product.notes}"
                          </p>

                          <div className="flex gap-2 pt-2">
                              <a 
                                  href={msg.extras.product.web_url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${isAIMode ? 'bg-indigo-500 hover:bg-indigo-600 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}
                              >
                                  <ShoppingBag size={16} />
                                  İncele & Satın Al
                              </a>
                              {apiKey && (
                                  <>
                                    <button 
                                        onClick={() => handleGenerateStory(msg.extras.product)}
                                        className={`px-3 rounded-lg border flex items-center justify-center transition-colors ${isAIMode ? 'border-indigo-600 text-indigo-300 hover:bg-indigo-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                        title="Hikaye Yaz"
                                    >
                                        <Sparkles size={18} />
                                    </button>
                                    <button 
                                        onClick={() => handleAnalyzePersona(msg.extras.product)}
                                        className={`px-3 rounded-lg border flex items-center justify-center transition-colors ${isAIMode ? 'border-indigo-600 text-indigo-300 hover:bg-indigo-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                        title="Karakter Analizi"
                                    >
                                        <User size={18} />
                                    </button>
                                  </>
                              )}
                          </div>
                      </div>
                  </div>
              )}

              {msg.type === 'home_fragrance' && msg.extras?.product && (
                  <div className={`mt-2 p-3 rounded-xl border flex items-center gap-3 ${isAIMode ? 'bg-purple-900/30 border-purple-800/50' : 'bg-amber-50 border-amber-100'}`}>
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isAIMode ? 'bg-purple-800 text-purple-200' : 'bg-amber-100 text-amber-600'}`}>
                          <Leaf size={18} />
                       </div>
                       <div className="flex-1 min-w-0">
                          <h4 className={`text-sm font-bold truncate ${isAIMode ? 'text-indigo-100' : 'text-slate-800'}`}>
                              {msg.extras.product.name}
                          </h4>
                          <p className={`text-xs truncate ${isAIMode ? 'text-indigo-300' : 'text-slate-500'}`}>
                              {msg.extras.product.mood_tags}
                          </p>
                       </div>
                       <a 
                          href={msg.extras.product.web_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className={`text-xs px-3 py-1.5 rounded-full font-bold ${isAIMode ? 'bg-purple-600 text-white' : 'bg-amber-500 text-white'}`}
                       >
                          Göz At
                       </a>
                  </div>
              )}

              {msg.type === 'options' && msg.extras?.options && (
                  <div className="flex flex-wrap gap-2 mt-2">
                      {msg.extras.options.map((option, idx) => (
                          <button
                              key={idx}
                              onClick={() => handleUserInput(option)}
                              className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 active:scale-95 border ${
                                  isAIMode 
                                  ? 'bg-indigo-900/50 border-indigo-600 text-indigo-200 hover:bg-indigo-800 hover:border-indigo-400' 
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-50 shadow-sm'
                              }`}
                          >
                              {option}
                          </button>
                      ))}
                  </div>
              )}

            </div>
          </div>
        ))}
        
        {isTyping && (
           <div className="flex justify-start animate-fade-in-up">
              <div className={`w-8 h-8 rounded-full border shadow-sm flex items-center justify-center mr-3 flex-shrink-0 ${isAIMode ? 'bg-indigo-800 border-indigo-700' : 'bg-white border-slate-200'}`}>
                <Sparkles size={14} className={isAIMode ? 'text-indigo-300' : 'text-amber-500'} />
              </div>
              <div className={`px-4 py-3 rounded-2xl rounded-bl-none flex items-center gap-1 ${isAIMode ? 'bg-indigo-900/80 border border-indigo-700' : 'bg-white border border-slate-100 shadow-md'}`}>
                 <span className={`w-2 h-2 rounded-full animate-bounce ${isAIMode ? 'bg-indigo-400' : 'bg-slate-400'}`} style={{ animationDelay: '0ms' }}></span>
                 <span className={`w-2 h-2 rounded-full animate-bounce ${isAIMode ? 'bg-indigo-400' : 'bg-slate-400'}`} style={{ animationDelay: '150ms' }}></span>
                 <span className={`w-2 h-2 rounded-full animate-bounce ${isAIMode ? 'bg-indigo-400' : 'bg-slate-400'}`} style={{ animationDelay: '300ms' }}></span>
              </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Alanı */}
      <div className={`p-4 border-t relative z-20 backdrop-blur-md transition-colors duration-500 ${isAIMode ? 'bg-indigo-950/80 border-indigo-800' : 'bg-white/90 border-slate-200'}`}>
         <div className="max-w-4xl mx-auto flex items-end gap-2">
            <div className={`flex-1 rounded-2xl border transition-colors flex items-center px-4 py-2 ${isAIMode ? 'bg-indigo-900/50 border-indigo-700 focus-within:border-indigo-500' : 'bg-slate-50 border-slate-200 focus-within:border-slate-400 focus-within:bg-white'}`}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUserInput(inputValue)}
                    placeholder={isAIMode ? "Hayalindeki kokuyu veya atmosferi tarif et..." : "Mesajınızı yazın..."}
                    className={`flex-1 bg-transparent border-none outline-none text-sm md:text-base py-2 ${isAIMode ? 'text-white placeholder-indigo-400' : 'text-slate-800 placeholder-slate-400'}`}
                    disabled={isTyping}
                />
                {isAIMode && <Zap size={16} className="text-indigo-400 ml-2 animate-pulse" />}
            </div>
            <button 
                onClick={() => handleUserInput(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                className={`p-4 rounded-2xl flex items-center justify-center transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isAIMode 
                    ? 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]' 
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md'
                }`}
            >
                <Send size={20} />
            </button>
         </div>
         <div className={`text-center mt-2 text-[10px] ${isAIMode ? 'text-indigo-400' : 'text-slate-400'}`}>
            Elegance VIP AI Assistant &copy; 2025
         </div>
      </div>

    </div>
  );
}
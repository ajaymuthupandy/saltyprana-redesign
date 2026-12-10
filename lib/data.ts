export const img = (n: number) => `/img/p${String(n).padStart(2, "0")}.webp`;

export const TRAININGS = [
  {
    slug: "300hr",
    name: "300HR Vinyasa",
    tag: "Advanced training",
    img: img(8),
    dates: ["12 June – 10 July 2027"],
    points: ["Non-dual Shaivism Tantra", "Advanced sequencing & adjustments", "Ongoing mentorship"],
  },
  {
    slug: "200hr",
    name: "200HR Vinyasa",
    tag: "Foundation training",
    img: img(10),
    dates: ["5 – 25 October 2026", "28 Feb – 21 March 2027", "9 – 30 May 2027"],
    points: ["Asana, pranayama & meditation", "Philosophy & anatomy", "Teach with confidence"],
  },
  {
    slug: "50hr",
    name: "50HR Yin",
    tag: "Yin immersion",
    img: img(25),
    dates: ["14 – 19 November 2026", "22 – 27 February 2027", "18 – 24 April 2027"],
    points: ["Yin anatomy & meridians", "Long holds & stillness", "Small groups"],
  },
  {
    slug: "100hr",
    name: "100HR Modules",
    tag: "Inner Current, Somatic Wave, Embodied Alignment",
    img: img(34),
    dates: ["Stand-alone or towards your 300HR"],
    points: ["Somatics & nervous system", "Alignment & hands-on assists", "Small groups"],
  },
];

export const REVIEWS = [
  { name: "Lorela Blakcori", text: "A place of growth, community and compassion. Ben & Celine are knowledgeable, patient and kind. Couldn't recommend it more!" },
  { name: "Lea Kernle", text: "This 300 hour training exceeded my expectations in every possible way. Something far deeper than another certificate." },
  { name: "S B", text: "Gorgeous yoga shalas, great food, excellent coffee. The pool, sauna and ice bath were a joy. I will miss the entire team." },
  { name: "Kristin", text: "Such a wonderful place. The staff is so friendly and the food is incredible. I really don't want to leave." },
  { name: "Lacie Kathleen", text: "Second time back at Salty Prana for YTT!! Highly recommend the somatics training." },
  { name: "Sarah Stimson", text: "I did my YTT at Salty Prana and truly couldn't have asked for a better experience. Celine and Ben are incredible!" },
];

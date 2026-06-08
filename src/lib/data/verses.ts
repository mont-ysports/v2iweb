import type { Scripture } from "@/lib/types";

export const scriptures: Scripture[] = [
  {
    id: "scr_001",
    verse:
      "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God; and the peace of God, which surpasses all understanding, will guard your hearts and minds through Christ Jesus.",
    reference: "Philippians 4:6-7",
    translation: "NKJV",
    theme: "peace",
  },
  {
    id: "scr_002",
    verse:
      "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.",
    reference: "John 3:16",
    translation: "NKJV",
    theme: "love",
  },
  {
    id: "scr_003",
    verse:
      "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God's will is — his good, pleasing and perfect will.",
    reference: "Romans 12:2",
    translation: "NIV",
    theme: "transformation",
  },
  {
    id: "scr_004",
    verse:
      "I can do all things through Christ who strengthens me.",
    reference: "Philippians 4:13",
    translation: "NKJV",
    theme: "strength",
  },
  {
    id: "scr_005",
    verse:
      "She is clothed with strength and dignity, and she laughs without fear of the future.",
    reference: "Proverbs 31:25",
    translation: "NLT",
    theme: "strength",
  },
];

export function getFeaturedScripture(): Scripture {
  return scriptures[0];
}

export function getRandomScripture(): Scripture {
  return scriptures[Math.floor(Math.random() * scriptures.length)];
}

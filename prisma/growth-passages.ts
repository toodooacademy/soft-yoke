/** Public-domain KJV passages added for the library, with original plain-words explanations. */
export type GrowthPassage = {
  key: string;
  reference: string;
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
  text: string;
  plain: string;
  plainNote: string;
  verses: { verse: number; text: string; plain: string }[];
  translation: string;
  tags: string[];
  wholeChapter?: boolean;
};

export const growthPassages = [
  {
    "key": "Psalm 27:1",
    "reference": "Psalm 27:1",
    "book": "Psalms",
    "chapter": 27,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
    "plain": "The Lord is my light and my salvation; whom shall I fear? the Lord is the strength of my life; of whom shall I be afraid?",
    "plainNote": "Fear can sit down. You do not have to send it away before you are held.",
    "verses": [
      {
        "verse": 1,
        "text": "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
        "plain": "The Lord is my light and my salvation; whom shall I fear? the Lord is the strength of my life; of whom shall I be afraid?"
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Psalm 56:3",
    "reference": "Psalm 56:3",
    "book": "Psalms",
    "chapter": 56,
    "verseStart": 3,
    "verseEnd": 3,
    "text": "What time I am afraid, I will trust in thee.",
    "plain": "What time I am afraid, I will trust in you.",
    "plainNote": "A frightened heart is still a place God can come near.",
    "verses": [
      {
        "verse": 3,
        "text": "What time I am afraid, I will trust in thee.",
        "plain": "What time I am afraid, I will trust in you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Isaiah 41:13",
    "reference": "Isaiah 41:13",
    "book": "Isaiah",
    "chapter": 41,
    "verseStart": 13,
    "verseEnd": 13,
    "text": "For I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.",
    "plain": "For I the Lord your God will hold your right hand, saying to you, Fear not; I will help you.",
    "plainNote": "You may feel small. That does not mean you are left alone.",
    "verses": [
      {
        "verse": 13,
        "text": "For I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.",
        "plain": "For I the Lord your God will hold your right hand, saying to you, Fear not; I will help you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Deuteronomy 31:6",
    "reference": "Deuteronomy 31:6",
    "book": "Deuteronomy",
    "chapter": 31,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
    "plain": "Be strong and of a good courage, fear not, nor be afraid of them: for the Lord your God, he it is that does go with you; he will not fail you, nor forsake you.",
    "plainNote": "Courage here is quiet. It can be as small as staying.",
    "verses": [
      {
        "verse": 6,
        "text": "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
        "plain": "Be strong and of a good courage, fear not, nor be afraid of them: for the Lord your God, he it is that does go with you; he will not fail you, nor forsake you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Psalm 34:4",
    "reference": "Psalm 34:4",
    "book": "Psalms",
    "chapter": 34,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "I sought the LORD , and he heard me, and delivered me from all my fears.",
    "plain": "I sought the Lord , and he heard me, and delivered me from all my fears.",
    "plainNote": "You do not have to be brave in a loud way.",
    "verses": [
      {
        "verse": 4,
        "text": "I sought the LORD , and he heard me, and delivered me from all my fears.",
        "plain": "I sought the Lord , and he heard me, and delivered me from all my fears."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Isaiah 43:1",
    "reference": "Isaiah 43:1",
    "book": "Isaiah",
    "chapter": 43,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "But now thus saith the LORD that created thee, O Jacob, and he that formed thee, O Israel, Fear not: for I have redeemed thee, I have called thee by thy name; thou art mine.",
    "plain": "But now thus says the Lord that created you, O Jacob, and he that formed you, O Israel, Fear not: for I have redeemed you, I have called you by your name; you are mine.",
    "plainNote": "When worry rises, these words can sit beside it.",
    "verses": [
      {
        "verse": 1,
        "text": "But now thus saith the LORD that created thee, O Jacob, and he that formed thee, O Israel, Fear not: for I have redeemed thee, I have called thee by thy name; thou art mine.",
        "plain": "But now thus says the Lord that created you, O Jacob, and he that formed you, O Israel, Fear not: for I have redeemed you, I have called you by your name; you are mine."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Psalm 118:6",
    "reference": "Psalm 118:6",
    "book": "Psalms",
    "chapter": 118,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "The LORD is on my side; I will not fear: what can man do unto me?",
    "plain": "The Lord is on my side; I will not fear: what can man do to me?",
    "plainNote": "Being afraid and being loved can happen in the same hour.",
    "verses": [
      {
        "verse": 6,
        "text": "The LORD is on my side; I will not fear: what can man do unto me?",
        "plain": "The Lord is on my side; I will not fear: what can man do to me?"
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Hebrews 13:6",
    "reference": "Hebrews 13:6",
    "book": "Hebrews",
    "chapter": 13,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do unto me.",
    "plain": "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do to me.",
    "plainNote": "Nothing in this line asks you to hurry your heart.",
    "verses": [
      {
        "verse": 6,
        "text": "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do unto me.",
        "plain": "So that we may boldly say, The Lord is my helper, and I will not fear what man shall do to me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Isaiah 12:2",
    "reference": "Isaiah 12:2",
    "book": "Isaiah",
    "chapter": 12,
    "verseStart": 2,
    "verseEnd": 2,
    "text": "Behold, God is my salvation; I will trust, and not be afraid: for the LORD JEHOVAH is my strength and my song; he also is become my salvation.",
    "plain": "See, God is my salvation; I will trust, and not be afraid: for the Lord JEHOVAH is my strength and my song; he also is become my salvation.",
    "plainNote": "A steady presence can be enough when the feeling is loud.",
    "verses": [
      {
        "verse": 2,
        "text": "Behold, God is my salvation; I will trust, and not be afraid: for the LORD JEHOVAH is my strength and my song; he also is become my salvation.",
        "plain": "See, God is my salvation; I will trust, and not be afraid: for the Lord JEHOVAH is my strength and my song; he also is become my salvation."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Psalm 112:7",
    "reference": "Psalm 112:7",
    "book": "Psalms",
    "chapter": 112,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "He shall not be afraid of evil tidings: his heart is fixed, trusting in the LORD .",
    "plain": "He shall not be afraid of evil tidings: his heart is fixed, trusting in the Lord .",
    "plainNote": "You can tell the truth about fear without being scolded.",
    "verses": [
      {
        "verse": 7,
        "text": "He shall not be afraid of evil tidings: his heart is fixed, trusting in the LORD .",
        "plain": "He shall not be afraid of evil tidings: his heart is fixed, trusting in the Lord ."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Luke 12:32",
    "reference": "Luke 12:32",
    "book": "Luke",
    "chapter": 12,
    "verseStart": 32,
    "verseEnd": 32,
    "text": "Fear not, little flock; for it is your Father’s good pleasure to give you the kingdom.",
    "plain": "Fear not, little flock; for it is your Father’s good pleasure to give you the kingdom.",
    "plainNote": "Help does not wait for you to look composed.",
    "verses": [
      {
        "verse": 32,
        "text": "Fear not, little flock; for it is your Father’s good pleasure to give you the kingdom.",
        "plain": "Fear not, little flock; for it is your Father’s good pleasure to give you the kingdom."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ]
  },
  {
    "key": "Ephesians 4:26",
    "reference": "Ephesians 4:26",
    "book": "Ephesians",
    "chapter": 4,
    "verseStart": 26,
    "verseEnd": 26,
    "text": "Be ye angry, and sin not: let not the sun go down upon your wrath:",
    "plain": "Be you angry, and sin not: let not the sun go down upon your wrath:",
    "plainNote": "Anger can be named without being obeyed.",
    "verses": [
      {
        "verse": 26,
        "text": "Be ye angry, and sin not: let not the sun go down upon your wrath:",
        "plain": "Be you angry, and sin not: let not the sun go down upon your wrath:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "James 1:19",
    "reference": "James 1:19",
    "book": "James",
    "chapter": 1,
    "verseStart": 19,
    "verseEnd": 19,
    "text": "Wherefore, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath:",
    "plain": "So, my beloved brothers and sisters, let every man be swift to hear, slow to speak, slow to wrath:",
    "plainNote": "A hot feeling is allowed to cool. No one is rushing you.",
    "verses": [
      {
        "verse": 19,
        "text": "Wherefore, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath:",
        "plain": "So, my beloved brothers and sisters, let every man be swift to hear, slow to speak, slow to wrath:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Psalm 37:8",
    "reference": "Psalm 37:8",
    "book": "Psalms",
    "chapter": 37,
    "verseStart": 8,
    "verseEnd": 8,
    "text": "Cease from anger, and forsake wrath: fret not thyself in any wise to do evil.",
    "plain": "Cease from anger, and forsake wrath: fret not thyself in any wise to do evil.",
    "plainNote": "Soft words are a kindness, including toward yourself.",
    "verses": [
      {
        "verse": 8,
        "text": "Cease from anger, and forsake wrath: fret not thyself in any wise to do evil.",
        "plain": "Cease from anger, and forsake wrath: fret not thyself in any wise to do evil."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Proverbs 14:29",
    "reference": "Proverbs 14:29",
    "book": "Proverbs",
    "chapter": 14,
    "verseStart": 29,
    "verseEnd": 29,
    "text": "He that is slow to wrath is of great understanding: but he that is hasty of spirit exalteth folly.",
    "plain": "He that is slow to wrath is of great understanding: but he that is hasty of spirit exalts folly.",
    "plainNote": "You can set the heat down for a moment and still be honest.",
    "verses": [
      {
        "verse": 29,
        "text": "He that is slow to wrath is of great understanding: but he that is hasty of spirit exalteth folly.",
        "plain": "He that is slow to wrath is of great understanding: but he that is hasty of spirit exalts folly."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Ecclesiastes 7:9",
    "reference": "Ecclesiastes 7:9",
    "book": "Ecclesiastes",
    "chapter": 7,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "Be not hasty in thy spirit to be angry: for anger resteth in the bosom of fools.",
    "plain": "Be not hasty in your spirit to be angry: for anger rests in the bosom of fools.",
    "plainNote": "Being wronged is real. Revenge does not have to be the next step.",
    "verses": [
      {
        "verse": 9,
        "text": "Be not hasty in thy spirit to be angry: for anger resteth in the bosom of fools.",
        "plain": "Be not hasty in your spirit to be angry: for anger rests in the bosom of fools."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Proverbs 16:32",
    "reference": "Proverbs 16:32",
    "book": "Proverbs",
    "chapter": 16,
    "verseStart": 32,
    "verseEnd": 32,
    "text": "He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.",
    "plain": "He that is slow to anger is better than the mighty; and he that rules his spirit than he that takes a city.",
    "plainNote": "Patience is not pretending you feel nothing.",
    "verses": [
      {
        "verse": 32,
        "text": "He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.",
        "plain": "He that is slow to anger is better than the mighty; and he that rules his spirit than he that takes a city."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "James 1:20",
    "reference": "James 1:20",
    "book": "James",
    "chapter": 1,
    "verseStart": 20,
    "verseEnd": 20,
    "text": "For the wrath of man worketh not the righteousness of God.",
    "plain": "For the wrath of man works not the righteousness of God.",
    "plainNote": "A slow reply can be a gentle strength.",
    "verses": [
      {
        "verse": 20,
        "text": "For the wrath of man worketh not the righteousness of God.",
        "plain": "For the wrath of man works not the righteousness of God."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Proverbs 19:11",
    "reference": "Proverbs 19:11",
    "book": "Proverbs",
    "chapter": 19,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "The discretion of a man deferreth his anger; and it is his glory to pass over a transgression.",
    "plain": "The discretion of a man defers his anger; and it is his glory to pass over a transgression.",
    "plainNote": "The feeling can pass through without taking the whole day.",
    "verses": [
      {
        "verse": 11,
        "text": "The discretion of a man deferreth his anger; and it is his glory to pass over a transgression.",
        "plain": "The discretion of a man defers his anger; and it is his glory to pass over a transgression."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Psalm 4:4",
    "reference": "Psalm 4:4",
    "book": "Psalms",
    "chapter": 4,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "Stand in awe, and sin not: commune with your own heart upon your bed, and be still. Selah.",
    "plain": "Stand in awe, and sin not: commune with your own heart upon your bed, and be still. Selah.",
    "plainNote": "You may step away and still be faithful.",
    "verses": [
      {
        "verse": 4,
        "text": "Stand in awe, and sin not: commune with your own heart upon your bed, and be still. Selah.",
        "plain": "Stand in awe, and sin not: commune with your own heart upon your bed, and be still. Selah."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Proverbs 29:11",
    "reference": "Proverbs 29:11",
    "book": "Proverbs",
    "chapter": 29,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "A fool uttereth all his mind: but a wise man keepeth it in till afterwards.",
    "plain": "A fool utters all his mind: but a wise man keeps it in till afterwards.",
    "plainNote": "Quiet is sometimes the braver answer.",
    "verses": [
      {
        "verse": 11,
        "text": "A fool uttereth all his mind: but a wise man keepeth it in till afterwards.",
        "plain": "A fool utters all his mind: but a wise man keeps it in till afterwards."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Romans 12:19",
    "reference": "Romans 12:19",
    "book": "Romans",
    "chapter": 12,
    "verseStart": 19,
    "verseEnd": 19,
    "text": "Dearly beloved, avenge not yourselves, but rather give place unto wrath: for it is written, Vengeance is mine; I will repay, saith the Lord.",
    "plain": "Dearly beloved, avenge not yourselves, but rather give place to wrath: for it is written, Vengeance is mine; I will repay, says the Lord.",
    "plainNote": "Anger does not get the last word unless you hand it over.",
    "verses": [
      {
        "verse": 19,
        "text": "Dearly beloved, avenge not yourselves, but rather give place unto wrath: for it is written, Vengeance is mine; I will repay, saith the Lord.",
        "plain": "Dearly beloved, avenge not yourselves, but rather give place to wrath: for it is written, Vengeance is mine; I will repay, says the Lord."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Proverbs 15:18",
    "reference": "Proverbs 15:18",
    "book": "Proverbs",
    "chapter": 15,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "A wrathful man stirreth up strife: but he that is slow to anger appeaseth strife.",
    "plain": "A wrathful man stirs up strife: but he that is slow to anger appeases strife.",
    "plainNote": "There is room to be stirred and still choose peace.",
    "verses": [
      {
        "verse": 18,
        "text": "A wrathful man stirreth up strife: but he that is slow to anger appeaseth strife.",
        "plain": "A wrathful man stirs up strife: but he that is slow to anger appeases strife."
      }
    ],
    "translation": "KJV",
    "tags": [
      "anger"
    ]
  },
  {
    "key": "Psalm 32:5",
    "reference": "Psalm 32:5",
    "book": "Psalms",
    "chapter": 32,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "I acknowledged my sin unto thee, and mine iniquity have I not hid. I said, I will confess my transgressions unto the LORD ; and thou forgavest the iniquity of my sin. Selah.",
    "plain": "I acknowledged my sin to you, and my iniquity have I not hid. I said, I will confess my transgressions to the Lord ; and you forgave the iniquity of my sin. Selah.",
    "plainNote": "Shame can tell the truth and still be met with mercy.",
    "verses": [
      {
        "verse": 5,
        "text": "I acknowledged my sin unto thee, and mine iniquity have I not hid. I said, I will confess my transgressions unto the LORD ; and thou forgavest the iniquity of my sin. Selah.",
        "plain": "I acknowledged my sin to you, and my iniquity have I not hid. I said, I will confess my transgressions to the Lord ; and you forgave the iniquity of my sin. Selah."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Isaiah 1:18",
    "reference": "Isaiah 1:18",
    "book": "Isaiah",
    "chapter": 1,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "Come now, and let us reason together, saith the LORD : though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
    "plain": "Come now, and let us reason together, says the Lord : though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
    "plainNote": "A stained feeling is not the end of the story.",
    "verses": [
      {
        "verse": 18,
        "text": "Come now, and let us reason together, saith the LORD : though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
        "plain": "Come now, and let us reason together, says the Lord : though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Psalm 103:12",
    "reference": "Psalm 103:12",
    "book": "Psalms",
    "chapter": 103,
    "verseStart": 12,
    "verseEnd": 12,
    "text": "As far as the east is from the west, so far hath he removed our transgressions from us.",
    "plain": "As far as the east is from the west, so far has he removed our transgressions from us.",
    "plainNote": "You can come close before you feel clean.",
    "verses": [
      {
        "verse": 12,
        "text": "As far as the east is from the west, so far hath he removed our transgressions from us.",
        "plain": "As far as the east is from the west, so far has he removed our transgressions from us."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Micah 7:18",
    "reference": "Micah 7:18",
    "book": "Micah",
    "chapter": 7,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "Who is a God like unto thee, that pardoneth iniquity, and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because he delighteth in mercy.",
    "plain": "Who is a God like to you, that pardons iniquity, and pass by the transgression of the remnant of his heritage? he retains not his anger for ever, because he delights in mercy.",
    "plainNote": "Guilt can be spoken. It does not have to be carried in secret forever.",
    "verses": [
      {
        "verse": 18,
        "text": "Who is a God like unto thee, that pardoneth iniquity, and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because he delighteth in mercy.",
        "plain": "Who is a God like to you, that pardons iniquity, and pass by the transgression of the remnant of his heritage? he retains not his anger for ever, because he delights in mercy."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Psalm 51:10",
    "reference": "Psalm 51:10",
    "book": "Psalms",
    "chapter": 51,
    "verseStart": 10,
    "verseEnd": 10,
    "text": "Create in me a clean heart, O God; and renew a right spirit within me.",
    "plain": "Create in me a clean heart, O God; and renew a right spirit within me.",
    "plainNote": "Mercy is wider than the worst thing you remember.",
    "verses": [
      {
        "verse": 10,
        "text": "Create in me a clean heart, O God; and renew a right spirit within me.",
        "plain": "Create in me a clean heart, O God; and renew a right spirit within me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Isaiah 43:25",
    "reference": "Isaiah 43:25",
    "book": "Isaiah",
    "chapter": 43,
    "verseStart": 25,
    "verseEnd": 25,
    "text": "I, even I, am he that blotteth out thy transgressions for mine own sake, and will not remember thy sins.",
    "plain": "I, even I, am he that blots out your transgressions for my own sake, and will not remember your sins.",
    "plainNote": "You are not asked to earn your way back into kindness.",
    "verses": [
      {
        "verse": 25,
        "text": "I, even I, am he that blotteth out thy transgressions for mine own sake, and will not remember thy sins.",
        "plain": "I, even I, am he that blots out your transgressions for my own sake, and will not remember your sins."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Psalm 32:1",
    "reference": "Psalm 32:1",
    "book": "Psalms",
    "chapter": 32,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "Blessed is he whose transgression is forgiven, whose sin is covered.",
    "plain": "Blessed is he whose transgression is forgiven, whose sin is covered.",
    "plainNote": "A sorry heart is not turned away.",
    "verses": [
      {
        "verse": 1,
        "text": "Blessed is he whose transgression is forgiven, whose sin is covered.",
        "plain": "Blessed is he whose transgression is forgiven, whose sin is covered."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Romans 5:8",
    "reference": "Romans 5:8",
    "book": "Romans",
    "chapter": 5,
    "verseStart": 8,
    "verseEnd": 8,
    "text": "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
    "plain": "But God commends his love toward us, in that, while we were yet sinners, Christ died for us.",
    "plainNote": "The past can be named without becoming your name.",
    "verses": [
      {
        "verse": 8,
        "text": "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
        "plain": "But God commends his love toward us, in that, while we were yet sinners, Christ died for us."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Psalm 34:5",
    "reference": "Psalm 34:5",
    "book": "Psalms",
    "chapter": 34,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "They looked unto him, and were lightened: and their faces were not ashamed.",
    "plain": "They looked to him, and were lightened: and their faces were not ashamed.",
    "plainNote": "Forgiveness is offered, not dangled.",
    "verses": [
      {
        "verse": 5,
        "text": "They looked unto him, and were lightened: and their faces were not ashamed.",
        "plain": "They looked to him, and were lightened: and their faces were not ashamed."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Isaiah 54:4",
    "reference": "Isaiah 54:4",
    "book": "Isaiah",
    "chapter": 54,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "Fear not; for thou shalt not be ashamed: neither be thou confounded; for thou shalt not be put to shame: for thou shalt forget the shame of thy youth, and shalt not remember the reproach of thy widowhood any more.",
    "plain": "Fear not; for you shall not be ashamed: neither be you confounded; for you shall not be put to shame: for you shall forget the shame of your youth, and shall not remember the reproach of your widowhood any more.",
    "plainNote": "You may be honest and still be welcome.",
    "verses": [
      {
        "verse": 4,
        "text": "Fear not; for thou shalt not be ashamed: neither be thou confounded; for thou shalt not be put to shame: for thou shalt forget the shame of thy youth, and shalt not remember the reproach of thy widowhood any more.",
        "plain": "Fear not; for you shall not be ashamed: neither be you confounded; for you shall not be put to shame: for you shall forget the shame of your youth, and shall not remember the reproach of your widowhood any more."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Psalm 51:17",
    "reference": "Psalm 51:17",
    "book": "Psalms",
    "chapter": 51,
    "verseStart": 17,
    "verseEnd": 17,
    "text": "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, thou wilt not despise.",
    "plain": "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, you will not despise.",
    "plainNote": "What you hide can be brought into a gentle light.",
    "verses": [
      {
        "verse": 17,
        "text": "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, thou wilt not despise.",
        "plain": "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, you will not despise."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Joel 2:13",
    "reference": "Joel 2:13",
    "book": "Joel",
    "chapter": 2,
    "verseStart": 13,
    "verseEnd": 13,
    "text": "And rend your heart, and not your garments, and turn unto the LORD your God: for he is gracious and merciful, slow to anger, and of great kindness, and repenteth him of the evil.",
    "plain": "And rend your heart, and not your garments, and turn to the Lord your God: for he is gracious and merciful, slow to anger, and of great kindness, and repents him of the evil.",
    "plainNote": "Love does not wait until you have a tidy explanation.",
    "verses": [
      {
        "verse": 13,
        "text": "And rend your heart, and not your garments, and turn unto the LORD your God: for he is gracious and merciful, slow to anger, and of great kindness, and repenteth him of the evil.",
        "plain": "And rend your heart, and not your garments, and turn to the Lord your God: for he is gracious and merciful, slow to anger, and of great kindness, and repents him of the evil."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ]
  },
  {
    "key": "Psalm 27:14",
    "reference": "Psalm 27:14",
    "book": "Psalms",
    "chapter": 27,
    "verseStart": 14,
    "verseEnd": 14,
    "text": "Wait on the LORD : be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD .",
    "plain": "Wait on the Lord : be of good courage, and he shall strengthen your heart: wait, I say, on the Lord .",
    "plainNote": "Waiting is not the same as being forgotten.",
    "verses": [
      {
        "verse": 14,
        "text": "Wait on the LORD : be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD .",
        "plain": "Wait on the Lord : be of good courage, and he shall strengthen your heart: wait, I say, on the Lord ."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Isaiah 40:31",
    "reference": "Isaiah 40:31",
    "book": "Isaiah",
    "chapter": 40,
    "verseStart": 31,
    "verseEnd": 31,
    "text": "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    "plain": "But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    "plainNote": "A delayed hope can still be a living hope.",
    "verses": [
      {
        "verse": 31,
        "text": "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
        "plain": "But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Lamentations 3:25",
    "reference": "Lamentations 3:25",
    "book": "Lamentations",
    "chapter": 3,
    "verseStart": 25,
    "verseEnd": 25,
    "text": "The LORD is good unto them that wait for him, to the soul that seeketh him.",
    "plain": "The Lord is good to them that wait for him, to the soul that seeks him.",
    "plainNote": "You do not have to fill the silence to make it holy.",
    "verses": [
      {
        "verse": 25,
        "text": "The LORD is good unto them that wait for him, to the soul that seeketh him.",
        "plain": "The Lord is good to them that wait for him, to the soul that seeks him."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Psalm 37:7",
    "reference": "Psalm 37:7",
    "book": "Psalms",
    "chapter": 37,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "Rest in the LORD , and wait patiently for him: fret not thyself because of him who prospereth in his way, because of the man who bringeth wicked devices to pass.",
    "plain": "Rest in the Lord , and wait patiently for him: fret not thyself because of him who prospers in his way, because of the man who brings wicked devices to pass.",
    "plainNote": "Strength can arrive slowly, like morning.",
    "verses": [
      {
        "verse": 7,
        "text": "Rest in the LORD , and wait patiently for him: fret not thyself because of him who prospereth in his way, because of the man who bringeth wicked devices to pass.",
        "plain": "Rest in the Lord , and wait patiently for him: fret not thyself because of him who prospers in his way, because of the man who brings wicked devices to pass."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Psalm 130:5",
    "reference": "Psalm 130:5",
    "book": "Psalms",
    "chapter": 130,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "I wait for the LORD , my soul doth wait, and in his word do I hope.",
    "plain": "I wait for the Lord , my soul does wait, and in his word do I hope.",
    "plainNote": "The pause is part of the story, not a mistake in it.",
    "verses": [
      {
        "verse": 5,
        "text": "I wait for the LORD , my soul doth wait, and in his word do I hope.",
        "plain": "I wait for the Lord , my soul does wait, and in his word do I hope."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Habakkuk 2:3",
    "reference": "Habakkuk 2:3",
    "book": "Habakkuk",
    "chapter": 2,
    "verseStart": 3,
    "verseEnd": 3,
    "text": "For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry.",
    "plain": "For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry.",
    "plainNote": "You may be tired of waiting. That tiredness is understood.",
    "verses": [
      {
        "verse": 3,
        "text": "For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry.",
        "plain": "For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Romans 8:25",
    "reference": "Romans 8:25",
    "book": "Romans",
    "chapter": 8,
    "verseStart": 25,
    "verseEnd": 25,
    "text": "But if we hope for that we see not, then do we with patience wait for it .",
    "plain": "But if we hope for that we see not, then do we with patience wait for it .",
    "plainNote": "Nothing here shames a long season.",
    "verses": [
      {
        "verse": 25,
        "text": "But if we hope for that we see not, then do we with patience wait for it .",
        "plain": "But if we hope for that we see not, then do we with patience wait for it ."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Micah 7:7",
    "reference": "Micah 7:7",
    "book": "Micah",
    "chapter": 7,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "Therefore I will look unto the LORD ; I will wait for the God of my salvation: my God will hear me.",
    "plain": "Therefore I will look to the Lord ; I will wait for the God of my salvation: my God will hear me.",
    "plainNote": "Quiet trust can be very small and still be real.",
    "verses": [
      {
        "verse": 7,
        "text": "Therefore I will look unto the LORD ; I will wait for the God of my salvation: my God will hear me.",
        "plain": "Therefore I will look to the Lord ; I will wait for the God of my salvation: my God will hear me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Isaiah 30:18",
    "reference": "Isaiah 30:18",
    "book": "Isaiah",
    "chapter": 30,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "And therefore will the LORD wait, that he may be gracious unto you, and therefore will he be exalted, that he may have mercy upon you: for the LORD is a God of judgment: blessed are all they that wait for him.",
    "plain": "And therefore will the Lord wait, that he may be gracious to you, and therefore will he be exalted, that he may have mercy upon you: for the Lord is a God of judgment: blessed are all they that wait for him.",
    "plainNote": "A closed day is not a closed future.",
    "verses": [
      {
        "verse": 18,
        "text": "And therefore will the LORD wait, that he may be gracious unto you, and therefore will he be exalted, that he may have mercy upon you: for the LORD is a God of judgment: blessed are all they that wait for him.",
        "plain": "And therefore will the Lord wait, that he may be gracious to you, and therefore will he be exalted, that he may have mercy upon you: for the Lord is a God of judgment: blessed are all they that wait for him."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Psalm 62:5",
    "reference": "Psalm 62:5",
    "book": "Psalms",
    "chapter": 62,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "My soul, wait thou only upon God; for my expectation is from him.",
    "plain": "My soul, wait you only upon God; for my expectation is from him.",
    "plainNote": "You can rest while you wait. Rest is not giving up.",
    "verses": [
      {
        "verse": 5,
        "text": "My soul, wait thou only upon God; for my expectation is from him.",
        "plain": "My soul, wait you only upon God; for my expectation is from him."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Psalm 33:20",
    "reference": "Psalm 33:20",
    "book": "Psalms",
    "chapter": 33,
    "verseStart": 20,
    "verseEnd": 20,
    "text": "Our soul waiteth for the LORD : he is our help and our shield.",
    "plain": "Our soul waits for the Lord : he is our help and our shield.",
    "plainNote": "Time in God's hands is not wasted time.",
    "verses": [
      {
        "verse": 20,
        "text": "Our soul waiteth for the LORD : he is our help and our shield.",
        "plain": "Our soul waits for the Lord : he is our help and our shield."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Lamentations 3:26",
    "reference": "Lamentations 3:26",
    "book": "Lamentations",
    "chapter": 3,
    "verseStart": 26,
    "verseEnd": 26,
    "text": "It is good that a man should both hope and quietly wait for the salvation of the LORD .",
    "plain": "It is good that a man should both hope and quietly wait for the salvation of the Lord .",
    "plainNote": "Hope can sit with you without making promises about the clock.",
    "verses": [
      {
        "verse": 26,
        "text": "It is good that a man should both hope and quietly wait for the salvation of the LORD .",
        "plain": "It is good that a man should both hope and quietly wait for the salvation of the Lord ."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ]
  },
  {
    "key": "Matthew 6:13",
    "reference": "Matthew 6:13",
    "book": "Matthew",
    "chapter": 6,
    "verseStart": 13,
    "verseEnd": 13,
    "text": "And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.",
    "plain": "And lead us not into temptation, but deliver us from evil: For your is the kingdom, and the power, and the glory, for ever. Amen.",
    "plainNote": "A pull does not mean you have already lost.",
    "verses": [
      {
        "verse": 13,
        "text": "And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.",
        "plain": "And lead us not into temptation, but deliver us from evil: For your is the kingdom, and the power, and the glory, for ever. Amen."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "James 1:12",
    "reference": "James 1:12",
    "book": "James",
    "chapter": 1,
    "verseStart": 12,
    "verseEnd": 12,
    "text": "Blessed is the man that endureth temptation: for when he is tried, he shall receive the crown of life, which the Lord hath promised to them that love him.",
    "plain": "Blessed is the man that endures temptation: for when he is tried, he shall receive the crown of life, which the Lord has promised to them that love him.",
    "plainNote": "You can tell the truth about a craving and still be helped.",
    "verses": [
      {
        "verse": 12,
        "text": "Blessed is the man that endureth temptation: for when he is tried, he shall receive the crown of life, which the Lord hath promised to them that love him.",
        "plain": "Blessed is the man that endures temptation: for when he is tried, he shall receive the crown of life, which the Lord has promised to them that love him."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Hebrews 2:18",
    "reference": "Hebrews 2:18",
    "book": "Hebrews",
    "chapter": 2,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "For in that he himself hath suffered being tempted, he is able to succour them that are tempted.",
    "plain": "For in that he himself has suffered being tempted, he is able to succour them that are tempted.",
    "plainNote": "There is a way through, and you do not walk it alone.",
    "verses": [
      {
        "verse": 18,
        "text": "For in that he himself hath suffered being tempted, he is able to succour them that are tempted.",
        "plain": "For in that he himself has suffered being tempted, he is able to succour them that are tempted."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Hebrews 4:15",
    "reference": "Hebrews 4:15",
    "book": "Hebrews",
    "chapter": 4,
    "verseStart": 15,
    "verseEnd": 15,
    "text": "For we have not an high priest which cannot be touched with the feeling of our infirmities; but was in all points tempted like as we are, yet without sin.",
    "plain": "For we have not an high priest which cannot be touched with the feeling of our infirmities; but was in all points tempted like as we are, yet without sin.",
    "plainNote": "Wanting the wrong thing is a human hour, not a final verdict.",
    "verses": [
      {
        "verse": 15,
        "text": "For we have not an high priest which cannot be touched with the feeling of our infirmities; but was in all points tempted like as we are, yet without sin.",
        "plain": "For we have not an high priest which cannot be touched with the feeling of our infirmities; but was in all points tempted like as we are, yet without sin."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "James 4:7",
    "reference": "James 4:7",
    "book": "James",
    "chapter": 4,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
    "plain": "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
    "plainNote": "A small no, said gently, still counts.",
    "verses": [
      {
        "verse": 7,
        "text": "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
        "plain": "Submit yourselves therefore to God. Resist the devil, and he will flee from you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Galatians 5:16",
    "reference": "Galatians 5:16",
    "book": "Galatians",
    "chapter": 5,
    "verseStart": 16,
    "verseEnd": 16,
    "text": "This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.",
    "plain": "This I say then, Walk in the Spirit, and you shall not fulfil the lust of the flesh.",
    "plainNote": "You can ask for help before the moment gets loud.",
    "verses": [
      {
        "verse": 16,
        "text": "This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.",
        "plain": "This I say then, Walk in the Spirit, and you shall not fulfil the lust of the flesh."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Matthew 26:41",
    "reference": "Matthew 26:41",
    "book": "Matthew",
    "chapter": 26,
    "verseStart": 41,
    "verseEnd": 41,
    "text": "Watch and pray, that ye enter not into temptation: the spirit indeed is willing, but the flesh is weak.",
    "plain": "Watch and pray, that you enter not into temptation: the spirit indeed is willing, but the flesh is weak.",
    "plainNote": "Temptation is common. Shame does not have to follow it home.",
    "verses": [
      {
        "verse": 41,
        "text": "Watch and pray, that ye enter not into temptation: the spirit indeed is willing, but the flesh is weak.",
        "plain": "Watch and pray, that you enter not into temptation: the spirit indeed is willing, but the flesh is weak."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Psalm 119:11",
    "reference": "Psalm 119:11",
    "book": "Psalms",
    "chapter": 119,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "Thy word have I hid in mine heart, that I might not sin against thee.",
    "plain": "Your word have I hid in my heart, that I might not sin against you.",
    "plainNote": "Strength here looks like staying near people who are kind.",
    "verses": [
      {
        "verse": 11,
        "text": "Thy word have I hid in mine heart, that I might not sin against thee.",
        "plain": "Your word have I hid in my heart, that I might not sin against you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "2 Peter 2:9",
    "reference": "2 Peter 2:9",
    "book": "2 Peter",
    "chapter": 2,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "The Lord knoweth how to deliver the godly out of temptations, and to reserve the unjust unto the day of judgment to be punished:",
    "plain": "The Lord knows how to deliver the godly out of temptations, and to reserve the unjust to the day of judgment to be punished:",
    "plainNote": "You may begin again in the same day.",
    "verses": [
      {
        "verse": 9,
        "text": "The Lord knoweth how to deliver the godly out of temptations, and to reserve the unjust unto the day of judgment to be punished:",
        "plain": "The Lord knows how to deliver the godly out of temptations, and to reserve the unjust to the day of judgment to be punished:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "James 1:13",
    "reference": "James 1:13",
    "book": "James",
    "chapter": 1,
    "verseStart": 13,
    "verseEnd": 13,
    "text": "Let no man say when he is tempted, I am tempted of God: for God cannot be tempted with evil, neither tempteth he any man:",
    "plain": "Let no man say when he is tempted, I am tempted of God: for God cannot be tempted with evil, neither tempts he any man:",
    "plainNote": "The desire can be named without being fed.",
    "verses": [
      {
        "verse": 13,
        "text": "Let no man say when he is tempted, I am tempted of God: for God cannot be tempted with evil, neither tempteth he any man:",
        "plain": "Let no man say when he is tempted, I am tempted of God: for God cannot be tempted with evil, neither tempts he any man:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Proverbs 4:23",
    "reference": "Proverbs 4:23",
    "book": "Proverbs",
    "chapter": 4,
    "verseStart": 23,
    "verseEnd": 23,
    "text": "Keep thy heart with all diligence; for out of it are the issues of life.",
    "plain": "Keep your heart with all diligence; for out of it are the issues of life.",
    "plainNote": "A way out can be quiet: a walk, a prayer, a friend.",
    "verses": [
      {
        "verse": 23,
        "text": "Keep thy heart with all diligence; for out of it are the issues of life.",
        "plain": "Keep your heart with all diligence; for out of it are the issues of life."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Romans 12:21",
    "reference": "Romans 12:21",
    "book": "Romans",
    "chapter": 12,
    "verseStart": 21,
    "verseEnd": 21,
    "text": "Be not overcome of evil, but overcome evil with good.",
    "plain": "Be not overcome of evil, but overcome evil with good.",
    "plainNote": "You are not strange for struggling. Company exists for this.",
    "verses": [
      {
        "verse": 21,
        "text": "Be not overcome of evil, but overcome evil with good.",
        "plain": "Be not overcome of evil, but overcome evil with good."
      }
    ],
    "translation": "KJV",
    "tags": [
      "temptation"
    ]
  },
  {
    "key": "Matthew 25:40",
    "reference": "Matthew 25:40",
    "book": "Matthew",
    "chapter": 25,
    "verseStart": 40,
    "verseEnd": 40,
    "text": "And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
    "plain": "And the King shall answer and say to them, Truly I say to you, Inasmuch as you have done it to one of the least of these my brothers and sisters, you have done it to me.",
    "plainNote": "Caring for someone is holy work, and it is also tiring.",
    "verses": [
      {
        "verse": 40,
        "text": "And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
        "plain": "And the King shall answer and say to them, Truly I say to you, Inasmuch as you have done it to one of the least of these my brothers and sisters, you have done it to me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Psalm 41:1",
    "reference": "Psalm 41:1",
    "book": "Psalms",
    "chapter": 41,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "Blessed is he that considereth the poor: the LORD will deliver him in time of trouble.",
    "plain": "Blessed is he that considers the poor: the Lord will deliver him in time of trouble.",
    "plainNote": "Carrying another does not mean you must hide your own weight.",
    "verses": [
      {
        "verse": 1,
        "text": "Blessed is he that considereth the poor: the LORD will deliver him in time of trouble.",
        "plain": "Blessed is he that considers the poor: the Lord will deliver him in time of trouble."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Romans 15:1",
    "reference": "Romans 15:1",
    "book": "Romans",
    "chapter": 15,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "We then that are strong ought to bear the infirmities of the weak, and not to please ourselves.",
    "plain": "We then that are strong ought to bear the infirmities of the weak, and not to please ourselves.",
    "plainNote": "Gentle hands matter, including when they are your own and they are weary.",
    "verses": [
      {
        "verse": 1,
        "text": "We then that are strong ought to bear the infirmities of the weak, and not to please ourselves.",
        "plain": "We then that are strong ought to bear the infirmities of the weak, and not to please ourselves."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Galatians 6:9",
    "reference": "Galatians 6:9",
    "book": "Galatians",
    "chapter": 6,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    "plain": "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    "plainNote": "Help can be shared. You were not meant to be the only one.",
    "verses": [
      {
        "verse": 9,
        "text": "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
        "plain": "And let us not be weary in well doing: for in due season we shall reap, if we faint not."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "1 Thessalonians 5:11",
    "reference": "1 Thessalonians 5:11",
    "book": "1 Thessalonians",
    "chapter": 5,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "Wherefore comfort yourselves together, and edify one another, even as also ye do.",
    "plain": "So comfort yourselves together, and edify one another, even as also you do.",
    "plainNote": "A tired caregiver is still a loving one.",
    "verses": [
      {
        "verse": 11,
        "text": "Wherefore comfort yourselves together, and edify one another, even as also ye do.",
        "plain": "So comfort yourselves together, and edify one another, even as also you do."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Mark 6:31",
    "reference": "Mark 6:31",
    "book": "Mark",
    "chapter": 6,
    "verseStart": 31,
    "verseEnd": 31,
    "text": "And he said unto them, Come ye yourselves apart into a desert place, and rest a while: for there were many coming and going, and they had no leisure so much as to eat.",
    "plain": "And he said to them, Come you yourselves apart into a desert place, and rest a while: for there were many coming and going, and they had no leisure so much as to eat.",
    "plainNote": "Small care counts: water, a seat, a quiet hour.",
    "verses": [
      {
        "verse": 31,
        "text": "And he said unto them, Come ye yourselves apart into a desert place, and rest a while: for there were many coming and going, and they had no leisure so much as to eat.",
        "plain": "And he said to them, Come you yourselves apart into a desert place, and rest a while: for there were many coming and going, and they had no leisure so much as to eat."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Matthew 25:36",
    "reference": "Matthew 25:36",
    "book": "Matthew",
    "chapter": 25,
    "verseStart": 36,
    "verseEnd": 36,
    "text": "Naked, and ye clothed me: I was sick, and ye visited me: I was in prison, and ye came unto me.",
    "plain": "Naked, and you clothed me: I was sick, and you visited me: I was in prison, and you came to me.",
    "plainNote": "You can ask to be cared for too.",
    "verses": [
      {
        "verse": 36,
        "text": "Naked, and ye clothed me: I was sick, and ye visited me: I was in prison, and ye came unto me.",
        "plain": "Naked, and you clothed me: I was sick, and you visited me: I was in prison, and you came to me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Isaiah 46:4",
    "reference": "Isaiah 46:4",
    "book": "Isaiah",
    "chapter": 46,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "And even to your old age I am he; and even to hoar hairs will I carry you: I have made, and I will bear; even I will carry, and will deliver you .",
    "plain": "And even to your old age I am he; and even to hoar hairs will I carry you: I have made, and I will bear; even I will carry, and will deliver you .",
    "plainNote": "Strength for this day can be ordinary and enough.",
    "verses": [
      {
        "verse": 4,
        "text": "And even to your old age I am he; and even to hoar hairs will I carry you: I have made, and I will bear; even I will carry, and will deliver you .",
        "plain": "And even to your old age I am he; and even to hoar hairs will I carry you: I have made, and I will bear; even I will carry, and will deliver you ."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Psalm 68:19",
    "reference": "Psalm 68:19",
    "book": "Psalms",
    "chapter": 68,
    "verseStart": 19,
    "verseEnd": 19,
    "text": "Blessed be the Lord, who daily loadeth us with benefits, even the God of our salvation. Selah.",
    "plain": "Blessed be the Lord, who daily loads us with benefits, even the God of our salvation. Selah.",
    "plainNote": "Being near the sick or the sad is a kind of prayer.",
    "verses": [
      {
        "verse": 19,
        "text": "Blessed be the Lord, who daily loadeth us with benefits, even the God of our salvation. Selah.",
        "plain": "Blessed be the Lord, who daily loads us with benefits, even the God of our salvation. Selah."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Philippians 2:4",
    "reference": "Philippians 2:4",
    "book": "Philippians",
    "chapter": 2,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "Look not every man on his own things, but every man also on the things of others.",
    "plain": "Look not every man on his own things, but every man also on the things of others.",
    "plainNote": "You do not have to do this perfectly to do it faithfully.",
    "verses": [
      {
        "verse": 4,
        "text": "Look not every man on his own things, but every man also on the things of others.",
        "plain": "Look not every man on his own things, but every man also on the things of others."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "1 John 3:18",
    "reference": "1 John 3:18",
    "book": "1 John",
    "chapter": 3,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
    "plain": "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
    "plainNote": "Rest is part of caring, not a break from love.",
    "verses": [
      {
        "verse": 18,
        "text": "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
        "plain": "My little children, let us not love in word, neither in tongue; but in deed and in truth."
      }
    ],
    "translation": "KJV",
    "tags": [
      "caregiving"
    ]
  },
  {
    "key": "Ephesians 5:25",
    "reference": "Ephesians 5:25",
    "book": "Ephesians",
    "chapter": 5,
    "verseStart": 25,
    "verseEnd": 25,
    "text": "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;",
    "plain": "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;",
    "plainNote": "Love in a home can be gentle and ordinary.",
    "verses": [
      {
        "verse": 25,
        "text": "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;",
        "plain": "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;"
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Genesis 2:24",
    "reference": "Genesis 2:24",
    "book": "Genesis",
    "chapter": 2,
    "verseStart": 24,
    "verseEnd": 24,
    "text": "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
    "plain": "Therefore shall a man leave his father and his mother, and shall cleave to his wife: and they shall be one flesh.",
    "plainNote": "Two people can be a shelter for one another.",
    "verses": [
      {
        "verse": 24,
        "text": "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
        "plain": "Therefore shall a man leave his father and his mother, and shall cleave to his wife: and they shall be one flesh."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Ecclesiastes 4:9",
    "reference": "Ecclesiastes 4:9",
    "book": "Ecclesiastes",
    "chapter": 4,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "Two are better than one; because they have a good reward for their labour.",
    "plain": "Two are better than one; because they have a good reward for their labour.",
    "plainNote": "Kindness in the small hours is a form of faithfulness.",
    "verses": [
      {
        "verse": 9,
        "text": "Two are better than one; because they have a good reward for their labour.",
        "plain": "Two are better than one; because they have a good reward for their labour."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Ecclesiastes 4:12",
    "reference": "Ecclesiastes 4:12",
    "book": "Ecclesiastes",
    "chapter": 4,
    "verseStart": 12,
    "verseEnd": 12,
    "text": "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.",
    "plain": "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.",
    "plainNote": "A marriage can hold both joy and unfinished pain.",
    "verses": [
      {
        "verse": 12,
        "text": "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.",
        "plain": "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Ephesians 5:33",
    "reference": "Ephesians 5:33",
    "book": "Ephesians",
    "chapter": 5,
    "verseStart": 33,
    "verseEnd": 33,
    "text": "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband.",
    "plain": "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband.",
    "plainNote": "Staying tender is a daily kindness, not a performance.",
    "verses": [
      {
        "verse": 33,
        "text": "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband.",
        "plain": "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Mark 10:9",
    "reference": "Mark 10:9",
    "book": "Mark",
    "chapter": 10,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "What therefore God hath joined together, let not man put asunder.",
    "plain": "What therefore God has joined together, let not man put asunder.",
    "plainNote": "You can be honest with the person beside you and still be soft.",
    "verses": [
      {
        "verse": 9,
        "text": "What therefore God hath joined together, let not man put asunder.",
        "plain": "What therefore God has joined together, let not man put asunder."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Proverbs 5:18",
    "reference": "Proverbs 5:18",
    "book": "Proverbs",
    "chapter": 5,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "Let thy fountain be blessed: and rejoice with the wife of thy youth.",
    "plain": "Let your fountain be blessed: and rejoice with the wife of your youth.",
    "plainNote": "Promises are lived in dishes, silence, and returning.",
    "verses": [
      {
        "verse": 18,
        "text": "Let thy fountain be blessed: and rejoice with the wife of thy youth.",
        "plain": "Let your fountain be blessed: and rejoice with the wife of your youth."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Song of Solomon 8:7",
    "reference": "Song of Solomon 8:7",
    "book": "Song of Solomon",
    "chapter": 8,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "Many waters cannot quench love, neither can the floods drown it: if a man would give all the substance of his house for love, it would utterly be contemned.",
    "plain": "Many waters cannot quench love, neither can the floods drown it: if a man would give all the substance of his house for love, it would utterly be contemned.",
    "plainNote": "Being one does not mean losing your own soul.",
    "verses": [
      {
        "verse": 7,
        "text": "Many waters cannot quench love, neither can the floods drown it: if a man would give all the substance of his house for love, it would utterly be contemned.",
        "plain": "Many waters cannot quench love, neither can the floods drown it: if a man would give all the substance of his house for love, it would utterly be contemned."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Proverbs 18:22",
    "reference": "Proverbs 18:22",
    "book": "Proverbs",
    "chapter": 18,
    "verseStart": 22,
    "verseEnd": 22,
    "text": "Whoso findeth a wife findeth a good thing , and obtaineth favour of the LORD .",
    "plain": "Whoever finds a wife finds a good thing , and obtains favour of the Lord .",
    "plainNote": "A hard season in love is not a reason for contempt.",
    "verses": [
      {
        "verse": 22,
        "text": "Whoso findeth a wife findeth a good thing , and obtaineth favour of the LORD .",
        "plain": "Whoever finds a wife finds a good thing , and obtains favour of the Lord ."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Colossians 3:14",
    "reference": "Colossians 3:14",
    "book": "Colossians",
    "chapter": 3,
    "verseStart": 14,
    "verseEnd": 14,
    "text": "And above all these things put on charity, which is the bond of perfectness.",
    "plain": "And above all these things put on charity, which is the bond of perfectness.",
    "plainNote": "Warmth can be rebuilt in small, unhurried ways.",
    "verses": [
      {
        "verse": 14,
        "text": "And above all these things put on charity, which is the bond of perfectness.",
        "plain": "And above all these things put on charity, which is the bond of perfectness."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Song of Solomon 2:16",
    "reference": "Song of Solomon 2:16",
    "book": "Song of Solomon",
    "chapter": 2,
    "verseStart": 16,
    "verseEnd": 16,
    "text": "My beloved is mine, and I am his: he feedeth among the lilies.",
    "plain": "My beloved is mine, and I am his: he feeds among the lilies.",
    "plainNote": "Faithfulness looks like presence more than speeches.",
    "verses": [
      {
        "verse": 16,
        "text": "My beloved is mine, and I am his: he feedeth among the lilies.",
        "plain": "My beloved is mine, and I am his: he feeds among the lilies."
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Ruth 1:16",
    "reference": "Ruth 1:16",
    "book": "Ruth",
    "chapter": 1,
    "verseStart": 16,
    "verseEnd": 16,
    "text": "And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God:",
    "plain": "And Ruth said, Intreat me not to leave you, or to return from following after you: for where you go, I will go; and where you lodg, I will lodge: your people shall be my people, and your God my God:",
    "plainNote": "Love keeps no score in this room. It just stays.",
    "verses": [
      {
        "verse": 16,
        "text": "And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God:",
        "plain": "And Ruth said, Intreat me not to leave you, or to return from following after you: for where you go, I will go; and where you lodg, I will lodge: your people shall be my people, and your God my God:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "marriage"
    ]
  },
  {
    "key": "Deuteronomy 6:6",
    "reference": "Deuteronomy 6:6",
    "book": "Deuteronomy",
    "chapter": 6,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "And these words, which I command thee this day, shall be in thine heart:",
    "plain": "And these words, which I command you this day, shall be in your heart:",
    "plainNote": "A parent's love can be tired and still be true.",
    "verses": [
      {
        "verse": 6,
        "text": "And these words, which I command thee this day, shall be in thine heart:",
        "plain": "And these words, which I command you this day, shall be in your heart:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Deuteronomy 6:7",
    "reference": "Deuteronomy 6:7",
    "book": "Deuteronomy",
    "chapter": 6,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
    "plain": "And you shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way, and when you li down, and when you rise up.",
    "plainNote": "Teaching can be slow. Children learn from a calm voice.",
    "verses": [
      {
        "verse": 7,
        "text": "And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
        "plain": "And you shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way, and when you li down, and when you rise up."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Isaiah 54:13",
    "reference": "Isaiah 54:13",
    "book": "Isaiah",
    "chapter": 54,
    "verseStart": 13,
    "verseEnd": 13,
    "text": "And all thy children shall be taught of the LORD ; and great shall be the peace of thy children.",
    "plain": "And all your children shall be taught of the Lord ; and great shall be the peace of your children.",
    "plainNote": "You do not have to have every answer at bedtime.",
    "verses": [
      {
        "verse": 13,
        "text": "And all thy children shall be taught of the LORD ; and great shall be the peace of thy children.",
        "plain": "And all your children shall be taught of the Lord ; and great shall be the peace of your children."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "3 John 1:4",
    "reference": "3 John 1:4",
    "book": "3 John",
    "chapter": 1,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "I have no greater joy than to hear that my children walk in truth.",
    "plain": "I have no greater joy than to hear that my children walk in truth.",
    "plainNote": "Little ones are welcome close, questions and all.",
    "verses": [
      {
        "verse": 4,
        "text": "I have no greater joy than to hear that my children walk in truth.",
        "plain": "I have no greater joy than to hear that my children walk in truth."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Proverbs 17:6",
    "reference": "Proverbs 17:6",
    "book": "Proverbs",
    "chapter": 17,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "Children’s children are the crown of old men; and the glory of children are their fathers.",
    "plain": "Children’s children are the crown of old men; and the glory of children are their fathers.",
    "plainNote": "Correction can be gentle and still be clear.",
    "verses": [
      {
        "verse": 6,
        "text": "Children’s children are the crown of old men; and the glory of children are their fathers.",
        "plain": "Children’s children are the crown of old men; and the glory of children are their fathers."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Matthew 19:14",
    "reference": "Matthew 19:14",
    "book": "Matthew",
    "chapter": 19,
    "verseStart": 14,
    "verseEnd": 14,
    "text": "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
    "plain": "But Jesus said, Suffer little children, and forbid them not, to come to me: for of such is the kingdom of heaven.",
    "plainNote": "A home is built from ordinary repeated kindness.",
    "verses": [
      {
        "verse": 14,
        "text": "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
        "plain": "But Jesus said, Suffer little children, and forbid them not, to come to me: for of such is the kingdom of heaven."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Proverbs 1:8",
    "reference": "Proverbs 1:8",
    "book": "Proverbs",
    "chapter": 1,
    "verseStart": 8,
    "verseEnd": 8,
    "text": "My son, hear the instruction of thy father, and forsake not the law of thy mother:",
    "plain": "My son, hear the instruction of your father, and forsake not the law of your mother:",
    "plainNote": "You may grieve the parent you wish you had, and still love your children.",
    "verses": [
      {
        "verse": 8,
        "text": "My son, hear the instruction of thy father, and forsake not the law of thy mother:",
        "plain": "My son, hear the instruction of your father, and forsake not the law of your mother:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Isaiah 49:15",
    "reference": "Isaiah 49:15",
    "book": "Isaiah",
    "chapter": 49,
    "verseStart": 15,
    "verseEnd": 15,
    "text": "Can a woman forget her sucking child, that she should not have compassion on the son of her womb? yea, they may forget, yet will I not forget thee.",
    "plain": "Can a woman forget her sucking child, that she should not have compassion on the son of her womb? yes, they may forget, yet will I not forget you.",
    "plainNote": "God's care for you is the well you draw from for them.",
    "verses": [
      {
        "verse": 15,
        "text": "Can a woman forget her sucking child, that she should not have compassion on the son of her womb? yea, they may forget, yet will I not forget thee.",
        "plain": "Can a woman forget her sucking child, that she should not have compassion on the son of her womb? yes, they may forget, yet will I not forget you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Psalm 103:13",
    "reference": "Psalm 103:13",
    "book": "Psalms",
    "chapter": 103,
    "verseStart": 13,
    "verseEnd": 13,
    "text": "Like as a father pitieth his children, so the LORD pitieth them that fear him.",
    "plain": "Like as a father pities his children, so the Lord pities them that fear him.",
    "plainNote": "Presence is a gift, even when the day was messy.",
    "verses": [
      {
        "verse": 13,
        "text": "Like as a father pitieth his children, so the LORD pitieth them that fear him.",
        "plain": "Like as a father pities his children, so the Lord pities them that fear him."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Proverbs 20:7",
    "reference": "Proverbs 20:7",
    "book": "Proverbs",
    "chapter": 20,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "The just man walketh in his integrity: his children are blessed after him.",
    "plain": "The just man walks in his integrity: his children are blessed after him.",
    "plainNote": "You can begin again after a sharp word.",
    "verses": [
      {
        "verse": 7,
        "text": "The just man walketh in his integrity: his children are blessed after him.",
        "plain": "The just man walks in his integrity: his children are blessed after him."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Matthew 18:5",
    "reference": "Matthew 18:5",
    "book": "Matthew",
    "chapter": 18,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "And whoso shall receive one such little child in my name receiveth me.",
    "plain": "And whoever shall receive one such little child in my name receives me.",
    "plainNote": "Being a parent is holy work done in a very human house.",
    "verses": [
      {
        "verse": 5,
        "text": "And whoso shall receive one such little child in my name receiveth me.",
        "plain": "And whoever shall receive one such little child in my name receives me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "parenting"
    ]
  },
  {
    "key": "Psalm 3:5",
    "reference": "Psalm 3:5",
    "book": "Psalms",
    "chapter": 3,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "I laid me down and slept; I awaked; for the LORD sustained me.",
    "plain": "I laid me down and slept; I awaked; for the Lord sustained me.",
    "plainNote": "A wakeful night is not a moral failure.",
    "verses": [
      {
        "verse": 5,
        "text": "I laid me down and slept; I awaked; for the LORD sustained me.",
        "plain": "I laid me down and slept; I awaked; for the Lord sustained me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Psalm 127:2",
    "reference": "Psalm 127:2",
    "book": "Psalms",
    "chapter": 127,
    "verseStart": 2,
    "verseEnd": 2,
    "text": "It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep.",
    "plain": "It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he gives his beloved sleep.",
    "plainNote": "Rest is a gift, not a prize you must win.",
    "verses": [
      {
        "verse": 2,
        "text": "It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep.",
        "plain": "It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he gives his beloved sleep."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Proverbs 3:24",
    "reference": "Proverbs 3:24",
    "book": "Proverbs",
    "chapter": 3,
    "verseStart": 24,
    "verseEnd": 24,
    "text": "When thou liest down, thou shalt not be afraid: yea, thou shalt lie down, and thy sleep shall be sweet.",
    "plain": "When you li down, you shall not be afraid: yes, you shall lie down, and your sleep shall be sweet.",
    "plainNote": "You can lie in the dark and still be kept.",
    "verses": [
      {
        "verse": 24,
        "text": "When thou liest down, thou shalt not be afraid: yea, thou shalt lie down, and thy sleep shall be sweet.",
        "plain": "When you li down, you shall not be afraid: yes, you shall lie down, and your sleep shall be sweet."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Psalm 121:4",
    "reference": "Psalm 121:4",
    "book": "Psalms",
    "chapter": 121,
    "verseStart": 4,
    "verseEnd": 4,
    "text": "Behold, he that keepeth Israel shall neither slumber nor sleep.",
    "plain": "See, he that keeps Israel shall neither slumber nor sleep.",
    "plainNote": "Sleep may come slowly. You do not have to chase it.",
    "verses": [
      {
        "verse": 4,
        "text": "Behold, he that keepeth Israel shall neither slumber nor sleep.",
        "plain": "See, he that keeps Israel shall neither slumber nor sleep."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Psalm 121:3",
    "reference": "Psalm 121:3",
    "book": "Psalms",
    "chapter": 121,
    "verseStart": 3,
    "verseEnd": 3,
    "text": "He will not suffer thy foot to be moved: he that keepeth thee will not slumber.",
    "plain": "He will not suffer your foot to be moved: he that keeps you will not slumber.",
    "plainNote": "The night is not empty just because you are awake in it.",
    "verses": [
      {
        "verse": 3,
        "text": "He will not suffer thy foot to be moved: he that keepeth thee will not slumber.",
        "plain": "He will not suffer your foot to be moved: he that keeps you will not slumber."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Exodus 33:14",
    "reference": "Exodus 33:14",
    "book": "Exodus",
    "chapter": 33,
    "verseStart": 14,
    "verseEnd": 14,
    "text": "And he said, My presence shall go with thee , and I will give thee rest.",
    "plain": "And he said, My presence shall go with you , and I will give you rest.",
    "plainNote": "You may put the list down. It will wait until morning.",
    "verses": [
      {
        "verse": 14,
        "text": "And he said, My presence shall go with thee , and I will give thee rest.",
        "plain": "And he said, My presence shall go with you , and I will give you rest."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Psalm 62:1",
    "reference": "Psalm 62:1",
    "book": "Psalms",
    "chapter": 62,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "Truly my soul waiteth upon God: from him cometh my salvation.",
    "plain": "Truly my soul waits upon God: from him comes my salvation.",
    "plainNote": "God does not sleep on the watch while you are restless.",
    "verses": [
      {
        "verse": 1,
        "text": "Truly my soul waiteth upon God: from him cometh my salvation.",
        "plain": "Truly my soul waits upon God: from him comes my salvation."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Psalm 116:7",
    "reference": "Psalm 116:7",
    "book": "Psalms",
    "chapter": 116,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "Return unto thy rest, O my soul; for the LORD hath dealt bountifully with thee.",
    "plain": "Return to your rest, O my soul; for the Lord has dealt bountifully with you.",
    "plainNote": "The body is allowed to rest without earning it.",
    "verses": [
      {
        "verse": 7,
        "text": "Return unto thy rest, O my soul; for the LORD hath dealt bountifully with thee.",
        "plain": "Return to your rest, O my soul; for the Lord has dealt bountifully with you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Matthew 11:29",
    "reference": "Matthew 11:29",
    "book": "Matthew",
    "chapter": 11,
    "verseStart": 29,
    "verseEnd": 29,
    "text": "Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.",
    "plain": "Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and you shall find rest to your souls.",
    "plainNote": "Night thoughts can be set beside a psalm and left there.",
    "verses": [
      {
        "verse": 29,
        "text": "Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.",
        "plain": "Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and you shall find rest to your souls."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Psalm 63:6",
    "reference": "Psalm 63:6",
    "book": "Psalms",
    "chapter": 63,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "When I remember thee upon my bed, and meditate on thee in the night watches.",
    "plain": "When I remember you upon my bed, and meditate on you in the night watches.",
    "plainNote": "Morning will come. Until then, you are not alone in the dark.",
    "verses": [
      {
        "verse": 6,
        "text": "When I remember thee upon my bed, and meditate on thee in the night watches.",
        "plain": "When I remember you upon my bed, and meditate on you in the night watches."
      }
    ],
    "translation": "KJV",
    "tags": [
      "sleepless"
    ]
  },
  {
    "key": "Numbers 6:24-26",
    "reference": "Numbers 6:24-26",
    "book": "Numbers",
    "chapter": 6,
    "verseStart": 24,
    "verseEnd": 26,
    "text": "The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.",
    "plain": "The Lord bless you, and keep you: The Lord make his face shine upon you, and be gracious to you: The Lord lift up his countenance upon you, and give you peace.",
    "plainNote": "Peace here is a presence, not a demand to feel calm.",
    "verses": [
      {
        "verse": 24,
        "text": "The LORD bless thee, and keep thee:",
        "plain": "The Lord bless you, and keep you:"
      },
      {
        "verse": 25,
        "text": "The LORD make his face shine upon thee, and be gracious unto thee:",
        "plain": "The Lord make his face shine upon you, and be gracious to you:"
      },
      {
        "verse": 26,
        "text": "The LORD lift up his countenance upon thee, and give thee peace.",
        "plain": "The Lord lift up his countenance upon you, and give you peace."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Psalm 29:11",
    "reference": "Psalm 29:11",
    "book": "Psalms",
    "chapter": 29,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "The LORD will give strength unto his people; the LORD will bless his people with peace.",
    "plain": "The Lord will give strength to his people; the Lord will bless his people with peace.",
    "plainNote": "You may keep this near when the room is noisy.",
    "verses": [
      {
        "verse": 11,
        "text": "The LORD will give strength unto his people; the LORD will bless his people with peace.",
        "plain": "The Lord will give strength to his people; the Lord will bless his people with peace."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "John 16:33",
    "reference": "John 16:33",
    "book": "John",
    "chapter": 16,
    "verseStart": 33,
    "verseEnd": 33,
    "text": "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
    "plain": "These things I have spoken to you, that in me you might have peace. In the world you shall have tribulation: but be of good cheer; I have overcome the world.",
    "plainNote": "Peace can sit with unfinished problems.",
    "verses": [
      {
        "verse": 33,
        "text": "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
        "plain": "These things I have spoken to you, that in me you might have peace. In the world you shall have tribulation: but be of good cheer; I have overcome the world."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "2 Thessalonians 3:16",
    "reference": "2 Thessalonians 3:16",
    "book": "2 Thessalonians",
    "chapter": 3,
    "verseStart": 16,
    "verseEnd": 16,
    "text": "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.",
    "plain": "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.",
    "plainNote": "Stillness is offered. It is not a test.",
    "verses": [
      {
        "verse": 16,
        "text": "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.",
        "plain": "Now the Lord of peace himself give you peace always by all means. The Lord be with you all."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Psalm 85:8",
    "reference": "Psalm 85:8",
    "book": "Psalms",
    "chapter": 85,
    "verseStart": 8,
    "verseEnd": 8,
    "text": "I will hear what God the LORD will speak: for he will speak peace unto his people, and to his saints: but let them not turn again to folly.",
    "plain": "I will hear what God the Lord will speak: for he will speak peace to his people, and to his saints: but let them not turn again to folly.",
    "plainNote": "You do not have to understand everything to be steadied.",
    "verses": [
      {
        "verse": 8,
        "text": "I will hear what God the LORD will speak: for he will speak peace unto his people, and to his saints: but let them not turn again to folly.",
        "plain": "I will hear what God the Lord will speak: for he will speak peace to his people, and to his saints: but let them not turn again to folly."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Romans 5:1",
    "reference": "Romans 5:1",
    "book": "Romans",
    "chapter": 5,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:",
    "plain": "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:",
    "plainNote": "A gentle word can lower the shoulders.",
    "verses": [
      {
        "verse": 1,
        "text": "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:",
        "plain": "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Psalm 119:165",
    "reference": "Psalm 119:165",
    "book": "Psalms",
    "chapter": 119,
    "verseStart": 165,
    "verseEnd": 165,
    "text": "Great peace have they which love thy law: and nothing shall offend them.",
    "plain": "Great peace have they which love your law: and nothing shall offend them.",
    "plainNote": "Peace with God can begin before the day is sorted.",
    "verses": [
      {
        "verse": 165,
        "text": "Great peace have they which love thy law: and nothing shall offend them.",
        "plain": "Great peace have they which love your law: and nothing shall offend them."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Isaiah 32:17",
    "reference": "Isaiah 32:17",
    "book": "Isaiah",
    "chapter": 32,
    "verseStart": 17,
    "verseEnd": 17,
    "text": "And the work of righteousness shall be peace; and the effect of righteousness quietness and assurance for ever.",
    "plain": "And the work of righteousness shall be peace; and the effect of righteousness quietness and assurance for ever.",
    "plainNote": "The world can be loud and this line can stay soft.",
    "verses": [
      {
        "verse": 17,
        "text": "And the work of righteousness shall be peace; and the effect of righteousness quietness and assurance for ever.",
        "plain": "And the work of righteousness shall be peace; and the effect of righteousness quietness and assurance for ever."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Philippians 4:7",
    "reference": "Philippians 4:7",
    "book": "Philippians",
    "chapter": 4,
    "verseStart": 7,
    "verseEnd": 7,
    "text": "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
    "plain": "And the peace of God, which pass all understanding, shall keep your hearts and minds through Christ Jesus.",
    "plainNote": "Rest and trust can share the same breath.",
    "verses": [
      {
        "verse": 7,
        "text": "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
        "plain": "And the peace of God, which pass all understanding, shall keep your hearts and minds through Christ Jesus."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Philippians 4:9",
    "reference": "Philippians 4:9",
    "book": "Philippians",
    "chapter": 4,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "Those things, which ye have both learned, and received, and heard, and seen in me, do: and the God of peace shall be with you.",
    "plain": "Those things, which you have both learned, and received, and heard, and seen in me, do: and the God of peace shall be with you.",
    "plainNote": "Nothing in this passage hurries you toward a feeling.",
    "verses": [
      {
        "verse": 9,
        "text": "Those things, which ye have both learned, and received, and heard, and seen in me, do: and the God of peace shall be with you.",
        "plain": "Those things, which you have both learned, and received, and heard, and seen in me, do: and the God of peace shall be with you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ]
  },
  {
    "key": "Psalm 16:11",
    "reference": "Psalm 16:11",
    "book": "Psalms",
    "chapter": 16,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.",
    "plain": "You will show me the path of life: in your presence is fulness of joy; at your right hand there are pleasures for evermore.",
    "plainNote": "Joy can be quiet. It does not have to clap.",
    "verses": [
      {
        "verse": 11,
        "text": "Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.",
        "plain": "You will show me the path of life: in your presence is fulness of joy; at your right hand there are pleasures for evermore."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Nehemiah 8:10",
    "reference": "Nehemiah 8:10",
    "book": "Nehemiah",
    "chapter": 8,
    "verseStart": 10,
    "verseEnd": 10,
    "text": "Then he said unto them, Go your way, eat the fat, and drink the sweet, and send portions unto them for whom nothing is prepared: for this day is holy unto our Lord: neither be ye sorry; for the joy of the LORD is your strength.",
    "plain": "Then he said to them, Go your way, eat the fat, and drink the sweet, and send portions to them for whom nothing is prepared: for this day is holy to our Lord: neither be you sorry; for the joy of the Lord is your strength.",
    "plainNote": "Gladness is allowed even if sorrow is still in the room.",
    "verses": [
      {
        "verse": 10,
        "text": "Then he said unto them, Go your way, eat the fat, and drink the sweet, and send portions unto them for whom nothing is prepared: for this day is holy unto our Lord: neither be ye sorry; for the joy of the LORD is your strength.",
        "plain": "Then he said to them, Go your way, eat the fat, and drink the sweet, and send portions to them for whom nothing is prepared: for this day is holy to our Lord: neither be you sorry; for the joy of the Lord is your strength."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "John 15:11",
    "reference": "John 15:11",
    "book": "John",
    "chapter": 15,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "These things have I spoken unto you, that my joy might remain in you, and that your joy might be full.",
    "plain": "These things have I spoken to you, that my joy might remain in you, and that your joy might be full.",
    "plainNote": "A small thanks is a real joy.",
    "verses": [
      {
        "verse": 11,
        "text": "These things have I spoken unto you, that my joy might remain in you, and that your joy might be full.",
        "plain": "These things have I spoken to you, that my joy might remain in you, and that your joy might be full."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Psalm 126:5",
    "reference": "Psalm 126:5",
    "book": "Psalms",
    "chapter": 126,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "They that sow in tears shall reap in joy.",
    "plain": "They that sow in tears shall reap in joy.",
    "plainNote": "You may smile without explaining it.",
    "verses": [
      {
        "verse": 5,
        "text": "They that sow in tears shall reap in joy.",
        "plain": "They that sow in tears shall reap in joy."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Habakkuk 3:18",
    "reference": "Habakkuk 3:18",
    "book": "Habakkuk",
    "chapter": 3,
    "verseStart": 18,
    "verseEnd": 18,
    "text": "Yet I will rejoice in the LORD , I will joy in the God of my salvation.",
    "plain": "Yet I will rejoice in the Lord , I will joy in the God of my salvation.",
    "plainNote": "Joy after weeping is not a betrayal of the tears.",
    "verses": [
      {
        "verse": 18,
        "text": "Yet I will rejoice in the LORD , I will joy in the God of my salvation.",
        "plain": "Yet I will rejoice in the Lord , I will joy in the God of my salvation."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Isaiah 61:10",
    "reference": "Isaiah 61:10",
    "book": "Isaiah",
    "chapter": 61,
    "verseStart": 10,
    "verseEnd": 10,
    "text": "I will greatly rejoice in the LORD , my soul shall be joyful in my God; for he hath clothed me with the garments of salvation, he hath covered me with the robe of righteousness, as a bridegroom decketh himself with ornaments, and as a bride adorneth herself with her jewels.",
    "plain": "I will greatly rejoice in the Lord , my soul shall be joyful in my God; for he has clothed me with the garments of salvation, he has covered me with the robe of righteousness, as a bridegroom decks himself with ornaments, and as a bride adorns herself with her jewels.",
    "plainNote": "Light can visit a heavy day for a moment. Let it.",
    "verses": [
      {
        "verse": 10,
        "text": "I will greatly rejoice in the LORD , my soul shall be joyful in my God; for he hath clothed me with the garments of salvation, he hath covered me with the robe of righteousness, as a bridegroom decketh himself with ornaments, and as a bride adorneth herself with her jewels.",
        "plain": "I will greatly rejoice in the Lord , my soul shall be joyful in my God; for he has clothed me with the garments of salvation, he has covered me with the robe of righteousness, as a bridegroom decks himself with ornaments, and as a bride adorns herself with her jewels."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Psalm 118:24",
    "reference": "Psalm 118:24",
    "book": "Psalms",
    "chapter": 118,
    "verseStart": 24,
    "verseEnd": 24,
    "text": "This is the day which the LORD hath made; we will rejoice and be glad in it.",
    "plain": "This is the day which the Lord has made; we will rejoice and be glad in it.",
    "plainNote": "Praise can be as simple as noticing goodness.",
    "verses": [
      {
        "verse": 24,
        "text": "This is the day which the LORD hath made; we will rejoice and be glad in it.",
        "plain": "This is the day which the Lord has made; we will rejoice and be glad in it."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "John 16:22",
    "reference": "John 16:22",
    "book": "John",
    "chapter": 16,
    "verseStart": 22,
    "verseEnd": 22,
    "text": "And ye now therefore have sorrow: but I will see you again, and your heart shall rejoice, and your joy no man taketh from you.",
    "plain": "And you now therefore have sorrow: but I will see you again, and your heart shall rejoice, and your joy no man takes from you.",
    "plainNote": "You can be glad and still be honest about pain.",
    "verses": [
      {
        "verse": 22,
        "text": "And ye now therefore have sorrow: but I will see you again, and your heart shall rejoice, and your joy no man taketh from you.",
        "plain": "And you now therefore have sorrow: but I will see you again, and your heart shall rejoice, and your joy no man takes from you."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Psalm 51:12",
    "reference": "Psalm 51:12",
    "book": "Psalms",
    "chapter": 51,
    "verseStart": 12,
    "verseEnd": 12,
    "text": "Restore unto me the joy of thy salvation; and uphold me with thy free spirit.",
    "plain": "Restore to me the joy of your salvation; and uphold me with your free spirit.",
    "plainNote": "A song in a low season is still a true song.",
    "verses": [
      {
        "verse": 12,
        "text": "Restore unto me the joy of thy salvation; and uphold me with thy free spirit.",
        "plain": "Restore to me the joy of your salvation; and uphold me with your free spirit."
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Galatians 5:22",
    "reference": "Galatians 5:22",
    "book": "Galatians",
    "chapter": 5,
    "verseStart": 22,
    "verseEnd": 22,
    "text": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,",
    "plain": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,",
    "plainNote": "Joy does not cancel grief. It can sit beside it.",
    "verses": [
      {
        "verse": 22,
        "text": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,",
        "plain": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,"
      }
    ],
    "translation": "KJV",
    "tags": [
      "joy"
    ]
  },
  {
    "key": "Jeremiah 29:11",
    "reference": "Jeremiah 29:11",
    "book": "Jeremiah",
    "chapter": 29,
    "verseStart": 11,
    "verseEnd": 11,
    "text": "For I know the thoughts that I think toward you, saith the LORD , thoughts of peace, and not of evil, to give you an expected end.",
    "plain": "For I know the thoughts that I think toward you, says the Lord , thoughts of peace, and not of evil, to give you an expected end.",
    "plainNote": "Your days are held, even the ordinary ones.",
    "verses": [
      {
        "verse": 11,
        "text": "For I know the thoughts that I think toward you, saith the LORD , thoughts of peace, and not of evil, to give you an expected end.",
        "plain": "For I know the thoughts that I think toward you, says the Lord , thoughts of peace, and not of evil, to give you an expected end."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Ephesians 2:10",
    "reference": "Ephesians 2:10",
    "book": "Ephesians",
    "chapter": 2,
    "verseStart": 10,
    "verseEnd": 10,
    "text": "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
    "plain": "For we are his workmanship, created in Christ Jesus to good works, which God has before ordained that we should walk in them.",
    "plainNote": "Purpose can look like faithfulness in a small task.",
    "verses": [
      {
        "verse": 10,
        "text": "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
        "plain": "For we are his workmanship, created in Christ Jesus to good works, which God has before ordained that we should walk in them."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Proverbs 19:21",
    "reference": "Proverbs 19:21",
    "book": "Proverbs",
    "chapter": 19,
    "verseStart": 21,
    "verseEnd": 21,
    "text": "There are many devices in a man’s heart; nevertheless the counsel of the LORD , that shall stand.",
    "plain": "There are many devices in a man’s heart; nevertheless the counsel of the Lord , that shall stand.",
    "plainNote": "You do not have to see the whole path to take a kind step.",
    "verses": [
      {
        "verse": 21,
        "text": "There are many devices in a man’s heart; nevertheless the counsel of the LORD , that shall stand.",
        "plain": "There are many devices in a man’s heart; nevertheless the counsel of the Lord , that shall stand."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Psalm 138:8",
    "reference": "Psalm 138:8",
    "book": "Psalms",
    "chapter": 138,
    "verseStart": 8,
    "verseEnd": 8,
    "text": "The LORD will perfect that which concerneth me: thy mercy, O LORD , endureth for ever: forsake not the works of thine own hands.",
    "plain": "The Lord will perfect that which concerns me: your mercy, O Lord , endures for ever: forsake not the works of your own hands.",
    "plainNote": "Being made with care is already a kind of calling.",
    "verses": [
      {
        "verse": 8,
        "text": "The LORD will perfect that which concerneth me: thy mercy, O LORD , endureth for ever: forsake not the works of thine own hands.",
        "plain": "The Lord will perfect that which concerns me: your mercy, O Lord , endures for ever: forsake not the works of your own hands."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Romans 8:28",
    "reference": "Romans 8:28",
    "book": "Romans",
    "chapter": 8,
    "verseStart": 28,
    "verseEnd": 28,
    "text": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
    "plain": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
    "plainNote": "Work and love can both be offered simply.",
    "verses": [
      {
        "verse": 28,
        "text": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
        "plain": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Micah 6:8",
    "reference": "Micah 6:8",
    "book": "Micah",
    "chapter": 6,
    "verseStart": 8,
    "verseEnd": 8,
    "text": "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
    "plain": "He has shewed you, O man, what is good; and what does the Lord require of you, but to do justly, and to love mercy, and to walk humbly with your God?",
    "plainNote": "A hidden life is not a wasted life.",
    "verses": [
      {
        "verse": 8,
        "text": "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
        "plain": "He has shewed you, O man, what is good; and what does the Lord require of you, but to do justly, and to love mercy, and to walk humbly with your God?"
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Proverbs 16:9",
    "reference": "Proverbs 16:9",
    "book": "Proverbs",
    "chapter": 16,
    "verseStart": 9,
    "verseEnd": 9,
    "text": "A man’s heart deviseth his way: but the LORD directeth his steps.",
    "plain": "A man’s heart devises his way: but the Lord directs his steps.",
    "plainNote": "God's kindness has a direction, and it includes you.",
    "verses": [
      {
        "verse": 9,
        "text": "A man’s heart deviseth his way: but the LORD directeth his steps.",
        "plain": "A man’s heart devises his way: but the Lord directs his steps."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Philippians 1:6",
    "reference": "Philippians 1:6",
    "book": "Philippians",
    "chapter": 1,
    "verseStart": 6,
    "verseEnd": 6,
    "text": "Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ:",
    "plain": "Being confident of this very thing, that he which has begun a good work in you will perform it until the day of Jesus Christ:",
    "plainNote": "You may ask what you are for without panic.",
    "verses": [
      {
        "verse": 6,
        "text": "Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ:",
        "plain": "Being confident of this very thing, that he which has begun a good work in you will perform it until the day of Jesus Christ:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Ecclesiastes 3:1",
    "reference": "Ecclesiastes 3:1",
    "book": "Ecclesiastes",
    "chapter": 3,
    "verseStart": 1,
    "verseEnd": 1,
    "text": "To every thing there is a season, and a time to every purpose under the heaven:",
    "plain": "To every thing there is a season, and a time to every purpose under the heaven:",
    "plainNote": "Meaning can arrive through love of neighbor, not a grand plan.",
    "verses": [
      {
        "verse": 1,
        "text": "To every thing there is a season, and a time to every purpose under the heaven:",
        "plain": "To every thing there is a season, and a time to every purpose under the heaven:"
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Jeremiah 1:5",
    "reference": "Jeremiah 1:5",
    "book": "Jeremiah",
    "chapter": 1,
    "verseStart": 5,
    "verseEnd": 5,
    "text": "Before I formed thee in the belly I knew thee; and before thou camest forth out of the womb I sanctified thee, and I ordained thee a prophet unto the nations.",
    "plain": "Before I formed you in the belly I knew you; and before you cam forth out of the womb I sanctified you, and I ordained you a prophet to the nations.",
    "plainNote": "Today's obedience can be quiet and still matter.",
    "verses": [
      {
        "verse": 5,
        "text": "Before I formed thee in the belly I knew thee; and before thou camest forth out of the womb I sanctified thee, and I ordained thee a prophet unto the nations.",
        "plain": "Before I formed you in the belly I knew you; and before you cam forth out of the womb I sanctified you, and I ordained you a prophet to the nations."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "Psalm 57:2",
    "reference": "Psalm 57:2",
    "book": "Psalms",
    "chapter": 57,
    "verseStart": 2,
    "verseEnd": 2,
    "text": "I will cry unto God most high; unto God that performeth all things for me.",
    "plain": "I will cry to God most high; to God that performs all things for me.",
    "plainNote": "You are not late to a purpose that mercy is writing.",
    "verses": [
      {
        "verse": 2,
        "text": "I will cry unto God most high; unto God that performeth all things for me.",
        "plain": "I will cry to God most high; to God that performs all things for me."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "John 3:16",
    "reference": "John 3:16",
    "book": "John",
    "chapter": 3,
    "verseStart": 16,
    "verseEnd": 16,
    "text": "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    "plain": "For God so loved the world, that he gave his only begotten Son, that whoever believes in him should not perish, but have everlasting life.",
    "plainNote": "A life given to love is not a small life.",
    "verses": [
      {
        "verse": 16,
        "text": "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
        "plain": "For God so loved the world, that he gave his only begotten Son, that whoever believes in him should not perish, but have everlasting life."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ]
  },
  {
    "key": "chapter:psalm-23",
    "reference": "Psalm 23",
    "book": "Psalms",
    "chapter": 23,
    "verseStart": 1,
    "verseEnd": 6,
    "text": "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake. Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me. Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over. Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
    "plain": "The Lord is my shepherd; I shall not want. He makes me to lie down in green pastures: he leads me beside the still waters. He restores my soul: he leads me in the paths of righteousness for his name’s sake. Yes, though I walk through the valley of the shadow of death, I will fear no evil: for you are with me; your rod and your staff they comfort me. You prepare a table before me in the presence of my enemies: you anoint my head with oil; my cup runs over. Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the Lord for ever.",
    "plainNote": "A whole psalm about being led, even through a dark valley. Read it straight through.",
    "verses": [
      {
        "verse": 1,
        "text": "The LORD is my shepherd; I shall not want.",
        "plain": "The Lord is my shepherd; I shall not want."
      },
      {
        "verse": 2,
        "text": "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
        "plain": "He makes me to lie down in green pastures: he leads me beside the still waters."
      },
      {
        "verse": 3,
        "text": "He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.",
        "plain": "He restores my soul: he leads me in the paths of righteousness for his name’s sake."
      },
      {
        "verse": 4,
        "text": "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
        "plain": "Yes, though I walk through the valley of the shadow of death, I will fear no evil: for you are with me; your rod and your staff they comfort me."
      },
      {
        "verse": 5,
        "text": "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
        "plain": "You prepare a table before me in the presence of my enemies: you anoint my head with oil; my cup runs over."
      },
      {
        "verse": 6,
        "text": "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
        "plain": "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the Lord for ever."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ],
    "wholeChapter": true
  },
  {
    "key": "chapter:psalm-46",
    "reference": "Psalm 46",
    "book": "Psalms",
    "chapter": 46,
    "verseStart": 1,
    "verseEnd": 11,
    "text": "God is our refuge and strength, a very present help in trouble. Therefore will not we fear, though the earth be removed, and though the mountains be carried into the midst of the sea; Though the waters thereof roar and be troubled, though the mountains shake with the swelling thereof. Selah. There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the most High. God is in the midst of her; she shall not be moved: God shall help her, and that right early. The heathen raged, the kingdoms were moved: he uttered his voice, the earth melted. The LORD of hosts is with us; the God of Jacob is our refuge. Selah. Come, behold the works of the LORD , what desolations he hath made in the earth. He maketh wars to cease unto the end of the earth; he breaketh the bow, and cutteth the spear in sunder; he burneth the chariot in the fire. Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth. The LORD of hosts is with us; the God of Jacob is our refuge. Selah.",
    "plain": "God is our refuge and strength, a very present help in trouble. Therefore will not we fear, though the earth be removed, and though the mountains be carried into the midst of the sea; Though the waters of it roar and be troubled, though the mountains shake with the swelling of it. Selah. There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the most High. God is in the midst of her; she shall not be moved: God shall help her, and that right early. The heathen raged, the kingdoms were moved: he uttered his voice, the earth melted. The Lord of hosts is with us; the God of Jacob is our refuge. Selah. Come, see the works of the Lord , what desolations he has made in the earth. He makes wars to cease to the end of the earth; he breaks the bow, and cuts the spear in sunder; he burns the chariot in the fire. Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth. The Lord of hosts is with us; the God of Jacob is our refuge. Selah.",
    "plainNote": "A whole psalm about a refuge that does not move. Read it as slowly as you need.",
    "verses": [
      {
        "verse": 1,
        "text": "God is our refuge and strength, a very present help in trouble.",
        "plain": "God is our refuge and strength, a very present help in trouble."
      },
      {
        "verse": 2,
        "text": "Therefore will not we fear, though the earth be removed, and though the mountains be carried into the midst of the sea;",
        "plain": "Therefore will not we fear, though the earth be removed, and though the mountains be carried into the midst of the sea;"
      },
      {
        "verse": 3,
        "text": "Though the waters thereof roar and be troubled, though the mountains shake with the swelling thereof. Selah.",
        "plain": "Though the waters of it roar and be troubled, though the mountains shake with the swelling of it. Selah."
      },
      {
        "verse": 4,
        "text": "There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the most High.",
        "plain": "There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the most High."
      },
      {
        "verse": 5,
        "text": "God is in the midst of her; she shall not be moved: God shall help her, and that right early.",
        "plain": "God is in the midst of her; she shall not be moved: God shall help her, and that right early."
      },
      {
        "verse": 6,
        "text": "The heathen raged, the kingdoms were moved: he uttered his voice, the earth melted.",
        "plain": "The heathen raged, the kingdoms were moved: he uttered his voice, the earth melted."
      },
      {
        "verse": 7,
        "text": "The LORD of hosts is with us; the God of Jacob is our refuge. Selah.",
        "plain": "The Lord of hosts is with us; the God of Jacob is our refuge. Selah."
      },
      {
        "verse": 8,
        "text": "Come, behold the works of the LORD , what desolations he hath made in the earth.",
        "plain": "Come, see the works of the Lord , what desolations he has made in the earth."
      },
      {
        "verse": 9,
        "text": "He maketh wars to cease unto the end of the earth; he breaketh the bow, and cutteth the spear in sunder; he burneth the chariot in the fire.",
        "plain": "He makes wars to cease to the end of the earth; he breaks the bow, and cuts the spear in sunder; he burns the chariot in the fire."
      },
      {
        "verse": 10,
        "text": "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.",
        "plain": "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth."
      },
      {
        "verse": 11,
        "text": "The LORD of hosts is with us; the God of Jacob is our refuge. Selah.",
        "plain": "The Lord of hosts is with us; the God of Jacob is our refuge. Selah."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ],
    "wholeChapter": true
  },
  {
    "key": "chapter:psalm-91",
    "reference": "Psalm 91",
    "book": "Psalms",
    "chapter": 91,
    "verseStart": 1,
    "verseEnd": 16,
    "text": "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty. I will say of the LORD , He is my refuge and my fortress: my God; in him will I trust. Surely he shall deliver thee from the snare of the fowler, and from the noisome pestilence. He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler. Thou shalt not be afraid for the terror by night; nor for the arrow that flieth by day; Nor for the pestilence that walketh in darkness; nor for the destruction that wasteth at noonday. A thousand shall fall at thy side, and ten thousand at thy right hand; but it shall not come nigh thee. Only with thine eyes shalt thou behold and see the reward of the wicked. Because thou hast made the LORD , which is my refuge, even the most High, thy habitation; There shall no evil befall thee, neither shall any plague come nigh thy dwelling. For he shall give his angels charge over thee, to keep thee in all thy ways. They shall bear thee up in their hands, lest thou dash thy foot against a stone. Thou shalt tread upon the lion and adder: the young lion and the dragon shalt thou trample under feet. Because he hath set his love upon me, therefore will I deliver him: I will set him on high, because he hath known my name. He shall call upon me, and I will answer him: I will be with him in trouble; I will deliver him, and honour him. With long life will I satisfy him, and shew him my salvation.",
    "plain": "He that dwels in the secret place of the most High shall abide under the shadow of the Almighty. I will say of the Lord , He is my refuge and my fortress: my God; in him will I trust. Surely he shall deliver you from the snare of the fowler, and from the noisome pestilence. He shall cover you with his feathers, and under his wings shall you trust: his truth shall be your shield and buckler. You shall not be afraid for the terror by night; nor for the arrow that flis by day; Nor for the pestilence that walks in darkness; nor for the destruction that wasts at noonday. A thousand shall fall at your side, and ten thousand at your right hand; but it shall not come near you. Only with your eyes shall you see and see the reward of the wicked. Because you have made the Lord , which is my refuge, even the most High, your habitation; There shall no evil befall you, neither shall any plague come near your dwelling. For he shall give his angels charge over you, to keep you in all your ways. They shall bear you up in their hands, or else you dash your foot against a stone. You shall tread upon the lion and adder: the young lion and the dragon shall you trample under feet. Because he has set his love upon me, therefore will I deliver him: I will set him on high, because he has known my name. He shall call upon me, and I will answer him: I will be with him in trouble; I will deliver him, and honour him. With long life will I satisfy him, and show him my salvation.",
    "plainNote": "A whole psalm about being covered. Stay with one verse if the chapter feels long.",
    "verses": [
      {
        "verse": 1,
        "text": "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.",
        "plain": "He that dwels in the secret place of the most High shall abide under the shadow of the Almighty."
      },
      {
        "verse": 2,
        "text": "I will say of the LORD , He is my refuge and my fortress: my God; in him will I trust.",
        "plain": "I will say of the Lord , He is my refuge and my fortress: my God; in him will I trust."
      },
      {
        "verse": 3,
        "text": "Surely he shall deliver thee from the snare of the fowler, and from the noisome pestilence.",
        "plain": "Surely he shall deliver you from the snare of the fowler, and from the noisome pestilence."
      },
      {
        "verse": 4,
        "text": "He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler.",
        "plain": "He shall cover you with his feathers, and under his wings shall you trust: his truth shall be your shield and buckler."
      },
      {
        "verse": 5,
        "text": "Thou shalt not be afraid for the terror by night; nor for the arrow that flieth by day;",
        "plain": "You shall not be afraid for the terror by night; nor for the arrow that flis by day;"
      },
      {
        "verse": 6,
        "text": "Nor for the pestilence that walketh in darkness; nor for the destruction that wasteth at noonday.",
        "plain": "Nor for the pestilence that walks in darkness; nor for the destruction that wasts at noonday."
      },
      {
        "verse": 7,
        "text": "A thousand shall fall at thy side, and ten thousand at thy right hand; but it shall not come nigh thee.",
        "plain": "A thousand shall fall at your side, and ten thousand at your right hand; but it shall not come near you."
      },
      {
        "verse": 8,
        "text": "Only with thine eyes shalt thou behold and see the reward of the wicked.",
        "plain": "Only with your eyes shall you see and see the reward of the wicked."
      },
      {
        "verse": 9,
        "text": "Because thou hast made the LORD , which is my refuge, even the most High, thy habitation;",
        "plain": "Because you have made the Lord , which is my refuge, even the most High, your habitation;"
      },
      {
        "verse": 10,
        "text": "There shall no evil befall thee, neither shall any plague come nigh thy dwelling.",
        "plain": "There shall no evil befall you, neither shall any plague come near your dwelling."
      },
      {
        "verse": 11,
        "text": "For he shall give his angels charge over thee, to keep thee in all thy ways.",
        "plain": "For he shall give his angels charge over you, to keep you in all your ways."
      },
      {
        "verse": 12,
        "text": "They shall bear thee up in their hands, lest thou dash thy foot against a stone.",
        "plain": "They shall bear you up in their hands, or else you dash your foot against a stone."
      },
      {
        "verse": 13,
        "text": "Thou shalt tread upon the lion and adder: the young lion and the dragon shalt thou trample under feet.",
        "plain": "You shall tread upon the lion and adder: the young lion and the dragon shall you trample under feet."
      },
      {
        "verse": 14,
        "text": "Because he hath set his love upon me, therefore will I deliver him: I will set him on high, because he hath known my name.",
        "plain": "Because he has set his love upon me, therefore will I deliver him: I will set him on high, because he has known my name."
      },
      {
        "verse": 15,
        "text": "He shall call upon me, and I will answer him: I will be with him in trouble; I will deliver him, and honour him.",
        "plain": "He shall call upon me, and I will answer him: I will be with him in trouble; I will deliver him, and honour him."
      },
      {
        "verse": 16,
        "text": "With long life will I satisfy him, and shew him my salvation.",
        "plain": "With long life will I satisfy him, and show him my salvation."
      }
    ],
    "translation": "KJV",
    "tags": [
      "fear"
    ],
    "wholeChapter": true
  },
  {
    "key": "chapter:psalm-139",
    "reference": "Psalm 139",
    "book": "Psalms",
    "chapter": 139,
    "verseStart": 1,
    "verseEnd": 24,
    "text": "O LORD , thou hast searched me, and known me . Thou knowest my downsitting and mine uprising, thou understandest my thought afar off. Thou compassest my path and my lying down, and art acquainted with all my ways. For there is not a word in my tongue, but , lo, O LORD , thou knowest it altogether. Thou hast beset me behind and before, and laid thine hand upon me. Such knowledge is too wonderful for me; it is high, I cannot attain unto it. Whither shall I go from thy spirit? or whither shall I flee from thy presence? If I ascend up into heaven, thou art there: if I make my bed in hell, behold, thou art there . If I take the wings of the morning, and dwell in the uttermost parts of the sea; Even there shall thy hand lead me, and thy right hand shall hold me. If I say, Surely the darkness shall cover me; even the night shall be light about me. Yea, the darkness hideth not from thee; but the night shineth as the day: the darkness and the light are both alike to thee . For thou hast possessed my reins: thou hast covered me in my mother’s womb. I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well. My substance was not hid from thee, when I was made in secret, and curiously wrought in the lowest parts of the earth. Thine eyes did see my substance, yet being unperfect; and in thy book all my members were written, which in continuance were fashioned, when as yet there was none of them. How precious also are thy thoughts unto me, O God! how great is the sum of them! If I should count them, they are more in number than the sand: when I awake, I am still with thee. Surely thou wilt slay the wicked, O God: depart from me therefore, ye bloody men. For they speak against thee wickedly, and thine enemies take thy name in vain. Do not I hate them, O LORD , that hate thee? and am not I grieved with those that rise up against thee? I hate them with perfect hatred: I count them mine enemies. Search me, O God, and know my heart: try me, and know my thoughts: And see if there be any wicked way in me, and lead me in the way everlasting.",
    "plain": "O Lord , you have searched me, and known me . You know my downsitting and my uprising, you understand my thought afar off. You compas my path and my lying down, and are acquainted with all my ways. For there is not a word in my tongue, but , lo, O Lord , you know it altogether. You have beset me behind and before, and laid your hand upon me. Such knowledge is too wonderful for me; it is high, I cannot attain to it. Where shall I go from your spirit? or where shall I flee from your presence? If I ascend up into heaven, you are there: if I make my bed in hell, see, you are there . If I take the wings of the morning, and dwell in the uttermost parts of the sea; Even there shall your hand lead me, and your right hand shall hold me. If I say, Surely the darkness shall cover me; even the night shall be light about me. Yes, the darkness hides not from you; but the night shines as the day: the darkness and the light are both alike to you . For you have possessed my reins: you have covered me in my mother’s womb. I will praise you; for I am fearfully and wonderfully made: marvellous are your works; and that my soul knows right well. My substance was not hid from you, when I was made in secret, and curiously wrought in the lowest parts of the earth. your eyes did see my substance, yet being unperfect; and in your book all my members were written, which in continuance were fashioned, when as yet there was none of them. How precious also are your thoughts to me, O God! how great is the sum of them! If I should count them, they are more in number than the sand: when I awake, I am still with you. Surely you will slay the wicked, O God: depart from me therefore, you bloody men. For they speak against you wickedly, and your enemies take your name in vain. Do not I hate them, O Lord , that hate you? and am not I grieved with those that rise up against you? I hate them with perfect hatred: I count them my enemies. Search me, O God, and know my heart: try me, and know my thoughts: And see if there be any wicked way in me, and lead me in the way everlasting.",
    "plainNote": "A whole psalm about being known. Nothing in you is hidden from kindness.",
    "verses": [
      {
        "verse": 1,
        "text": "O LORD , thou hast searched me, and known me .",
        "plain": "O Lord , you have searched me, and known me ."
      },
      {
        "verse": 2,
        "text": "Thou knowest my downsitting and mine uprising, thou understandest my thought afar off.",
        "plain": "You know my downsitting and my uprising, you understand my thought afar off."
      },
      {
        "verse": 3,
        "text": "Thou compassest my path and my lying down, and art acquainted with all my ways.",
        "plain": "You compas my path and my lying down, and are acquainted with all my ways."
      },
      {
        "verse": 4,
        "text": "For there is not a word in my tongue, but , lo, O LORD , thou knowest it altogether.",
        "plain": "For there is not a word in my tongue, but , lo, O Lord , you know it altogether."
      },
      {
        "verse": 5,
        "text": "Thou hast beset me behind and before, and laid thine hand upon me.",
        "plain": "You have beset me behind and before, and laid your hand upon me."
      },
      {
        "verse": 6,
        "text": "Such knowledge is too wonderful for me; it is high, I cannot attain unto it.",
        "plain": "Such knowledge is too wonderful for me; it is high, I cannot attain to it."
      },
      {
        "verse": 7,
        "text": "Whither shall I go from thy spirit? or whither shall I flee from thy presence?",
        "plain": "Where shall I go from your spirit? or where shall I flee from your presence?"
      },
      {
        "verse": 8,
        "text": "If I ascend up into heaven, thou art there: if I make my bed in hell, behold, thou art there .",
        "plain": "If I ascend up into heaven, you are there: if I make my bed in hell, see, you are there ."
      },
      {
        "verse": 9,
        "text": "If I take the wings of the morning, and dwell in the uttermost parts of the sea;",
        "plain": "If I take the wings of the morning, and dwell in the uttermost parts of the sea;"
      },
      {
        "verse": 10,
        "text": "Even there shall thy hand lead me, and thy right hand shall hold me.",
        "plain": "Even there shall your hand lead me, and your right hand shall hold me."
      },
      {
        "verse": 11,
        "text": "If I say, Surely the darkness shall cover me; even the night shall be light about me.",
        "plain": "If I say, Surely the darkness shall cover me; even the night shall be light about me."
      },
      {
        "verse": 12,
        "text": "Yea, the darkness hideth not from thee; but the night shineth as the day: the darkness and the light are both alike to thee .",
        "plain": "Yes, the darkness hides not from you; but the night shines as the day: the darkness and the light are both alike to you ."
      },
      {
        "verse": 13,
        "text": "For thou hast possessed my reins: thou hast covered me in my mother’s womb.",
        "plain": "For you have possessed my reins: you have covered me in my mother’s womb."
      },
      {
        "verse": 14,
        "text": "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.",
        "plain": "I will praise you; for I am fearfully and wonderfully made: marvellous are your works; and that my soul knows right well."
      },
      {
        "verse": 15,
        "text": "My substance was not hid from thee, when I was made in secret, and curiously wrought in the lowest parts of the earth.",
        "plain": "My substance was not hid from you, when I was made in secret, and curiously wrought in the lowest parts of the earth."
      },
      {
        "verse": 16,
        "text": "Thine eyes did see my substance, yet being unperfect; and in thy book all my members were written, which in continuance were fashioned, when as yet there was none of them.",
        "plain": "your eyes did see my substance, yet being unperfect; and in your book all my members were written, which in continuance were fashioned, when as yet there was none of them."
      },
      {
        "verse": 17,
        "text": "How precious also are thy thoughts unto me, O God! how great is the sum of them!",
        "plain": "How precious also are your thoughts to me, O God! how great is the sum of them!"
      },
      {
        "verse": 18,
        "text": "If I should count them, they are more in number than the sand: when I awake, I am still with thee.",
        "plain": "If I should count them, they are more in number than the sand: when I awake, I am still with you."
      },
      {
        "verse": 19,
        "text": "Surely thou wilt slay the wicked, O God: depart from me therefore, ye bloody men.",
        "plain": "Surely you will slay the wicked, O God: depart from me therefore, you bloody men."
      },
      {
        "verse": 20,
        "text": "For they speak against thee wickedly, and thine enemies take thy name in vain.",
        "plain": "For they speak against you wickedly, and your enemies take your name in vain."
      },
      {
        "verse": 21,
        "text": "Do not I hate them, O LORD , that hate thee? and am not I grieved with those that rise up against thee?",
        "plain": "Do not I hate them, O Lord , that hate you? and am not I grieved with those that rise up against you?"
      },
      {
        "verse": 22,
        "text": "I hate them with perfect hatred: I count them mine enemies.",
        "plain": "I hate them with perfect hatred: I count them my enemies."
      },
      {
        "verse": 23,
        "text": "Search me, O God, and know my heart: try me, and know my thoughts:",
        "plain": "Search me, O God, and know my heart: try me, and know my thoughts:"
      },
      {
        "verse": 24,
        "text": "And see if there be any wicked way in me, and lead me in the way everlasting.",
        "plain": "And see if there be any wicked way in me, and lead me in the way everlasting."
      }
    ],
    "translation": "KJV",
    "tags": [
      "purpose"
    ],
    "wholeChapter": true
  },
  {
    "key": "chapter:isaiah-40",
    "reference": "Isaiah 40",
    "book": "Isaiah",
    "chapter": 40,
    "verseStart": 1,
    "verseEnd": 31,
    "text": "Comfort ye, comfort ye my people, saith your God. Speak ye comfortably to Jerusalem, and cry unto her, that her warfare is accomplished, that her iniquity is pardoned: for she hath received of the LORD’s hand double for all her sins. The voice of him that crieth in the wilderness, Prepare ye the way of the LORD , make straight in the desert a highway for our God. Every valley shall be exalted, and every mountain and hill shall be made low: and the crooked shall be made straight, and the rough places plain: And the glory of the LORD shall be revealed, and all flesh shall see it together: for the mouth of the LORD hath spoken it . The voice said, Cry. And he said, What shall I cry? All flesh is grass, and all the goodliness thereof is as the flower of the field: The grass withereth, the flower fadeth: because the spirit of the LORD bloweth upon it: surely the people is grass. The grass withereth, the flower fadeth: but the word of our God shall stand for ever. O Zion, that bringest good tidings, get thee up into the high mountain; O Jerusalem, that bringest good tidings, lift up thy voice with strength; lift it up, be not afraid; say unto the cities of Judah, Behold your God! Behold, the Lord GOD will come with strong hand , and his arm shall rule for him: behold, his reward is with him, and his work before him. He shall feed his flock like a shepherd: he shall gather the lambs with his arm, and carry them in his bosom, and shall gently lead those that are with young. Who hath measured the waters in the hollow of his hand, and meted out heaven with the span, and comprehended the dust of the earth in a measure, and weighed the mountains in scales, and the hills in a balance? Who hath directed the Spirit of the LORD , or being his counsellor hath taught him? With whom took he counsel, and who instructed him, and taught him in the path of judgment, and taught him knowledge, and shewed to him the way of understanding? Behold, the nations are as a drop of a bucket, and are counted as the small dust of the balance: behold, he taketh up the isles as a very little thing. And Lebanon is not sufficient to burn, nor the beasts thereof sufficient for a burnt offering. All nations before him are as nothing; and they are counted to him less than nothing, and vanity. To whom then will ye liken God? or what likeness will ye compare unto him? The workman melteth a graven image, and the goldsmith spreadeth it over with gold, and casteth silver chains. He that is so impoverished that he hath no oblation chooseth a tree that will not rot; he seeketh unto him a cunning workman to prepare a graven image, that shall not be moved. Have ye not known? have ye not heard? hath it not been told you from the beginning? have ye not understood from the foundations of the earth? It is he that sitteth upon the circle of the earth, and the inhabitants thereof are as grasshoppers; that stretcheth out the heavens as a curtain, and spreadeth them out as a tent to dwell in: That bringeth the princes to nothing; he maketh the judges of the earth as vanity. Yea, they shall not be planted; yea, they shall not be sown: yea, their stock shall not take root in the earth: and he shall also blow upon them, and they shall wither, and the whirlwind shall take them away as stubble. To whom then will ye liken me, or shall I be equal? saith the Holy One. Lift up your eyes on high, and behold who hath created these things , that bringeth out their host by number: he calleth them all by names by the greatness of his might, for that he is strong in power; not one faileth. Why sayest thou, O Jacob, and speakest, O Israel, My way is hid from the LORD , and my judgment is passed over from my God? Hast thou not known? hast thou not heard, that the everlasting God, the LORD , the Creator of the ends of the earth, fainteth not, neither is weary? there is no searching of his understanding. He giveth power to the faint; and to them that have no might he increaseth strength. Even the youths shall faint and be weary, and the young men shall utterly fall: But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    "plain": "Comfort you, comfort you my people, says your God. Speak you comfortably to Jerusalem, and cry to her, that her warfare is accomplished, that her iniquity is pardoned: for she has received of the Lord’s hand double for all her sins. The voice of him that cries in the wilderness, Prepare you the way of the Lord , make straight in the desert a highway for our God. Every valley shall be exalted, and every mountain and hill shall be made low: and the crooked shall be made straight, and the rough places plain: And the glory of the Lord shall be revealed, and all flesh shall see it together: for the mouth of the Lord has spoken it . The voice said, Cry. And he said, What shall I cry? All flesh is grass, and all the goodliness of it is as the flower of the field: The grass withers, the flower fads: because the spirit of the Lord blows upon it: surely the people is grass. The grass withers, the flower fads: but the word of our God shall stand for ever. O Zion, that bring good tidings, get you up into the high mountain; O Jerusalem, that bring good tidings, lift up your voice with strength; lift it up, be not afraid; say to the cities of Judah, See your God! See, the Lord God will come with strong hand , and his arm shall rule for him: see, his reward is with him, and his work before him. He shall feed his flock like a shepherd: he shall gather the lambs with his arm, and carry them in his bosom, and shall gently lead those that are with young. Who has measured the waters in the hollow of his hand, and meted out heaven with the span, and comprehended the dust of the earth in a measure, and weighed the mountains in scales, and the hills in a balance? Who has directed the Spirit of the Lord , or being his counsellor has taught him? With whom took he counsel, and who instructed him, and taught him in the path of judgment, and taught him knowledge, and shewed to him the way of understanding? See, the nations are as a drop of a bucket, and are counted as the small dust of the balance: see, he takes up the isles as a very little thing. And Lebanon is not sufficient to burn, nor the beasts of it sufficient for a burnt offering. All nations before him are as nothing; and they are counted to him less than nothing, and vanity. To whom then will you liken God? or what likeness will you compare to him? The workman melts a graven image, and the goldsmith spreads it over with gold, and casts silver chains. He that is so impoverished that he has no oblation chooses a tree that will not rot; he seeks to him a cunning workman to prepare a graven image, that shall not be moved. Have you not known? have you not heard? has it not been told you from the beginning? have you not understood from the foundations of the earth? It is he that sits upon the circle of the earth, and the inhabitants of it are as grasshoppers; that stretches out the heavens as a curtain, and spreads them out as a tent to dwell in: That brings the princes to nothing; he makes the judges of the earth as vanity. Yes, they shall not be planted; yes, they shall not be sown: yes, their stock shall not take root in the earth: and he shall also blow upon them, and they shall wither, and the whirlwind shall take them away as stubble. To whom then will you liken me, or shall I be equal? says the Holy One. Lift up your eyes on high, and see who has created these things , that brings out their host by number: he cals them all by names by the greatness of his might, for that he is strong in power; not one fails. Why say you, O Jacob, and speak, O Israel, My way is hid from the Lord , and my judgment is passed over from my God? Have you not known? have you not heard, that the everlasting God, the Lord , the Creator of the ends of the earth, faints not, neither is weary? there is no searching of his understanding. He gives power to the faint; and to them that have no might he increases strength. Even the youths shall faint and be weary, and the young men shall utterly fall: But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    "plainNote": "A whole chapter about comfort and a strength that comes while you wait.",
    "verses": [
      {
        "verse": 1,
        "text": "Comfort ye, comfort ye my people, saith your God.",
        "plain": "Comfort you, comfort you my people, says your God."
      },
      {
        "verse": 2,
        "text": "Speak ye comfortably to Jerusalem, and cry unto her, that her warfare is accomplished, that her iniquity is pardoned: for she hath received of the LORD’s hand double for all her sins.",
        "plain": "Speak you comfortably to Jerusalem, and cry to her, that her warfare is accomplished, that her iniquity is pardoned: for she has received of the Lord’s hand double for all her sins."
      },
      {
        "verse": 3,
        "text": "The voice of him that crieth in the wilderness, Prepare ye the way of the LORD , make straight in the desert a highway for our God.",
        "plain": "The voice of him that cries in the wilderness, Prepare you the way of the Lord , make straight in the desert a highway for our God."
      },
      {
        "verse": 4,
        "text": "Every valley shall be exalted, and every mountain and hill shall be made low: and the crooked shall be made straight, and the rough places plain:",
        "plain": "Every valley shall be exalted, and every mountain and hill shall be made low: and the crooked shall be made straight, and the rough places plain:"
      },
      {
        "verse": 5,
        "text": "And the glory of the LORD shall be revealed, and all flesh shall see it together: for the mouth of the LORD hath spoken it .",
        "plain": "And the glory of the Lord shall be revealed, and all flesh shall see it together: for the mouth of the Lord has spoken it ."
      },
      {
        "verse": 6,
        "text": "The voice said, Cry. And he said, What shall I cry? All flesh is grass, and all the goodliness thereof is as the flower of the field:",
        "plain": "The voice said, Cry. And he said, What shall I cry? All flesh is grass, and all the goodliness of it is as the flower of the field:"
      },
      {
        "verse": 7,
        "text": "The grass withereth, the flower fadeth: because the spirit of the LORD bloweth upon it: surely the people is grass.",
        "plain": "The grass withers, the flower fads: because the spirit of the Lord blows upon it: surely the people is grass."
      },
      {
        "verse": 8,
        "text": "The grass withereth, the flower fadeth: but the word of our God shall stand for ever.",
        "plain": "The grass withers, the flower fads: but the word of our God shall stand for ever."
      },
      {
        "verse": 9,
        "text": "O Zion, that bringest good tidings, get thee up into the high mountain; O Jerusalem, that bringest good tidings, lift up thy voice with strength; lift it up, be not afraid; say unto the cities of Judah, Behold your God!",
        "plain": "O Zion, that bring good tidings, get you up into the high mountain; O Jerusalem, that bring good tidings, lift up your voice with strength; lift it up, be not afraid; say to the cities of Judah, See your God!"
      },
      {
        "verse": 10,
        "text": "Behold, the Lord GOD will come with strong hand , and his arm shall rule for him: behold, his reward is with him, and his work before him.",
        "plain": "See, the Lord God will come with strong hand , and his arm shall rule for him: see, his reward is with him, and his work before him."
      },
      {
        "verse": 11,
        "text": "He shall feed his flock like a shepherd: he shall gather the lambs with his arm, and carry them in his bosom, and shall gently lead those that are with young.",
        "plain": "He shall feed his flock like a shepherd: he shall gather the lambs with his arm, and carry them in his bosom, and shall gently lead those that are with young."
      },
      {
        "verse": 12,
        "text": "Who hath measured the waters in the hollow of his hand, and meted out heaven with the span, and comprehended the dust of the earth in a measure, and weighed the mountains in scales, and the hills in a balance?",
        "plain": "Who has measured the waters in the hollow of his hand, and meted out heaven with the span, and comprehended the dust of the earth in a measure, and weighed the mountains in scales, and the hills in a balance?"
      },
      {
        "verse": 13,
        "text": "Who hath directed the Spirit of the LORD , or being his counsellor hath taught him?",
        "plain": "Who has directed the Spirit of the Lord , or being his counsellor has taught him?"
      },
      {
        "verse": 14,
        "text": "With whom took he counsel, and who instructed him, and taught him in the path of judgment, and taught him knowledge, and shewed to him the way of understanding?",
        "plain": "With whom took he counsel, and who instructed him, and taught him in the path of judgment, and taught him knowledge, and shewed to him the way of understanding?"
      },
      {
        "verse": 15,
        "text": "Behold, the nations are as a drop of a bucket, and are counted as the small dust of the balance: behold, he taketh up the isles as a very little thing.",
        "plain": "See, the nations are as a drop of a bucket, and are counted as the small dust of the balance: see, he takes up the isles as a very little thing."
      },
      {
        "verse": 16,
        "text": "And Lebanon is not sufficient to burn, nor the beasts thereof sufficient for a burnt offering.",
        "plain": "And Lebanon is not sufficient to burn, nor the beasts of it sufficient for a burnt offering."
      },
      {
        "verse": 17,
        "text": "All nations before him are as nothing; and they are counted to him less than nothing, and vanity.",
        "plain": "All nations before him are as nothing; and they are counted to him less than nothing, and vanity."
      },
      {
        "verse": 18,
        "text": "To whom then will ye liken God? or what likeness will ye compare unto him?",
        "plain": "To whom then will you liken God? or what likeness will you compare to him?"
      },
      {
        "verse": 19,
        "text": "The workman melteth a graven image, and the goldsmith spreadeth it over with gold, and casteth silver chains.",
        "plain": "The workman melts a graven image, and the goldsmith spreads it over with gold, and casts silver chains."
      },
      {
        "verse": 20,
        "text": "He that is so impoverished that he hath no oblation chooseth a tree that will not rot; he seeketh unto him a cunning workman to prepare a graven image, that shall not be moved.",
        "plain": "He that is so impoverished that he has no oblation chooses a tree that will not rot; he seeks to him a cunning workman to prepare a graven image, that shall not be moved."
      },
      {
        "verse": 21,
        "text": "Have ye not known? have ye not heard? hath it not been told you from the beginning? have ye not understood from the foundations of the earth?",
        "plain": "Have you not known? have you not heard? has it not been told you from the beginning? have you not understood from the foundations of the earth?"
      },
      {
        "verse": 22,
        "text": "It is he that sitteth upon the circle of the earth, and the inhabitants thereof are as grasshoppers; that stretcheth out the heavens as a curtain, and spreadeth them out as a tent to dwell in:",
        "plain": "It is he that sits upon the circle of the earth, and the inhabitants of it are as grasshoppers; that stretches out the heavens as a curtain, and spreads them out as a tent to dwell in:"
      },
      {
        "verse": 23,
        "text": "That bringeth the princes to nothing; he maketh the judges of the earth as vanity.",
        "plain": "That brings the princes to nothing; he makes the judges of the earth as vanity."
      },
      {
        "verse": 24,
        "text": "Yea, they shall not be planted; yea, they shall not be sown: yea, their stock shall not take root in the earth: and he shall also blow upon them, and they shall wither, and the whirlwind shall take them away as stubble.",
        "plain": "Yes, they shall not be planted; yes, they shall not be sown: yes, their stock shall not take root in the earth: and he shall also blow upon them, and they shall wither, and the whirlwind shall take them away as stubble."
      },
      {
        "verse": 25,
        "text": "To whom then will ye liken me, or shall I be equal? saith the Holy One.",
        "plain": "To whom then will you liken me, or shall I be equal? says the Holy One."
      },
      {
        "verse": 26,
        "text": "Lift up your eyes on high, and behold who hath created these things , that bringeth out their host by number: he calleth them all by names by the greatness of his might, for that he is strong in power; not one faileth.",
        "plain": "Lift up your eyes on high, and see who has created these things , that brings out their host by number: he cals them all by names by the greatness of his might, for that he is strong in power; not one fails."
      },
      {
        "verse": 27,
        "text": "Why sayest thou, O Jacob, and speakest, O Israel, My way is hid from the LORD , and my judgment is passed over from my God?",
        "plain": "Why say you, O Jacob, and speak, O Israel, My way is hid from the Lord , and my judgment is passed over from my God?"
      },
      {
        "verse": 28,
        "text": "Hast thou not known? hast thou not heard, that the everlasting God, the LORD , the Creator of the ends of the earth, fainteth not, neither is weary? there is no searching of his understanding.",
        "plain": "Have you not known? have you not heard, that the everlasting God, the Lord , the Creator of the ends of the earth, faints not, neither is weary? there is no searching of his understanding."
      },
      {
        "verse": 29,
        "text": "He giveth power to the faint; and to them that have no might he increaseth strength.",
        "plain": "He gives power to the faint; and to them that have no might he increases strength."
      },
      {
        "verse": 30,
        "text": "Even the youths shall faint and be weary, and the young men shall utterly fall:",
        "plain": "Even the youths shall faint and be weary, and the young men shall utterly fall:"
      },
      {
        "verse": 31,
        "text": "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
        "plain": "But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint."
      }
    ],
    "translation": "KJV",
    "tags": [
      "waiting"
    ],
    "wholeChapter": true
  },
  {
    "key": "chapter:romans-8",
    "reference": "Romans 8",
    "book": "Romans",
    "chapter": 8,
    "verseStart": 1,
    "verseEnd": 39,
    "text": "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit. For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death. For what the law could not do, in that it was weak through the flesh, God sending his own Son in the likeness of sinful flesh, and for sin, condemned sin in the flesh: That the righteousness of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit. For they that are after the flesh do mind the things of the flesh; but they that are after the Spirit the things of the Spirit. For to be carnally minded is death; but to be spiritually minded is life and peace. Because the carnal mind is enmity against God: for it is not subject to the law of God, neither indeed can be. So then they that are in the flesh cannot please God. But ye are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his. And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness. But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you. Therefore, brethren, we are debtors, not to the flesh, to live after the flesh. For if ye live after the flesh, ye shall die: but if ye through the Spirit do mortify the deeds of the body, ye shall live. For as many as are led by the Spirit of God, they are the sons of God. For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father. The Spirit itself beareth witness with our spirit, that we are the children of God: And if children, then heirs; heirs of God, and joint-heirs with Christ; if so be that we suffer with him , that we may be also glorified together. For I reckon that the sufferings of this present time are not worthy to be compared with the glory which shall be revealed in us. For the earnest expectation of the creature waiteth for the manifestation of the sons of God. For the creature was made subject to vanity, not willingly, but by reason of him who hath subjected the same in hope, Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God. For we know that the whole creation groaneth and travaileth in pain together until now. And not only they , but ourselves also, which have the firstfruits of the Spirit, even we ourselves groan within ourselves, waiting for the adoption, to wit , the redemption of our body. For we are saved by hope: but hope that is seen is not hope: for what a man seeth, why doth he yet hope for? But if we hope for that we see not, then do we with patience wait for it . Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered. And he that searcheth the hearts knoweth what is the mind of the Spirit, because he maketh intercession for the saints according to the will of God. And we know that all things work together for good to them that love God, to them who are the called according to his purpose. For whom he did foreknow, he also did predestinate to be conformed to the image of his Son, that he might be the firstborn among many brethren. Moreover whom he did predestinate, them he also called: and whom he called, them he also justified: and whom he justified, them he also glorified. What shall we then say to these things? If God be for us, who can be against us? He that spared not his own Son, but delivered him up for us all, how shall he not with him also freely give us all things? Who shall lay any thing to the charge of God’s elect? It is God that justifieth. Who is he that condemneth? It is Christ that died, yea rather, that is risen again, who is even at the right hand of God, who also maketh intercession for us. Who shall separate us from the love of Christ? shall tribulation, or distress, or persecution, or famine, or nakedness, or peril, or sword? As it is written, For thy sake we are killed all the day long; we are accounted as sheep for the slaughter. Nay, in all these things we are more than conquerors through him that loved us. For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
    "plain": "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit. For the law of the Spirit of life in Christ Jesus has made me free from the law of sin and death. For what the law could not do, in that it was weak through the flesh, God sending his own Son in the likeness of sinful flesh, and for sin, condemned sin in the flesh: That the righteousness of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit. For they that are after the flesh do mind the things of the flesh; but they that are after the Spirit the things of the Spirit. For to be carnally minded is death; but to be spiritually minded is life and peace. Because the carnal mind is enmity against God: for it is not subject to the law of God, neither indeed can be. So then they that are in the flesh cannot please God. But you are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his. And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness. But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwels in you. Therefore, brothers and sisters, we are debtors, not to the flesh, to live after the flesh. For if you live after the flesh, you shall die: but if you through the Spirit do mortify the deeds of the body, you shall live. For as many as are led by the Spirit of God, they are the sons of God. For you have not received the spirit of bondage again to fear; but you have received the Spirit of adoption, whereby we cry, Abba, Father. The Spirit itself bears witness with our spirit, that we are the children of God: And if children, then heirs; heirs of God, and joint-heirs with Christ; if so be that we suffer with him , that we may be also glorified together. For I reckon that the sufferings of this present time are not worthy to be compared with the glory which shall be revealed in us. For the earnest expectation of the creature waits for the manifestation of the sons of God. For the creature was made subject to vanity, not willingly, but by reason of him who has subjected the same in hope, Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God. For we know that the whole creation groans and travails in pain together until now. And not only they , but ourselves also, which have the firstfruits of the Spirit, even we ourselves groan within ourselves, waiting for the adoption, to wit , the redemption of our body. For we are saved by hope: but hope that is seen is not hope: for what a man ses, why does he yet hope for? But if we hope for that we see not, then do we with patience wait for it . Likewise the Spirit also helps our infirmities: for we know not what we should pray for as we ought: but the Spirit itself makes intercession for us with groanings which cannot be uttered. And he that searches the hearts knows what is the mind of the Spirit, because he makes intercession for the saints according to the will of God. And we know that all things work together for good to them that love God, to them who are the called according to his purpose. For whom he did foreknow, he also did predestinate to be conformed to the image of his Son, that he might be the firstborn among many brothers and sisters. Moreover whom he did predestinate, them he also called: and whom he called, them he also justified: and whom he justified, them he also glorified. What shall we then say to these things? If God be for us, who can be against us? He that spared not his own Son, but delivered him up for us all, how shall he not with him also freely give us all things? Who shall lay any thing to the charge of God’s elect? It is God that justifis. Who is he that condemns? It is Christ that died, yes rather, that is risen again, who is even at the right hand of God, who also makes intercession for us. Who shall separate us from the love of Christ? shall tribulation, or distress, or persecution, or famine, or nakedness, or peril, or sword? As it is written, For your sake we are killed all the day long; we are accounted as sheep for the slaughter. No, in all these things we are more than conquerors through him that loved us. For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
    "plainNote": "A whole chapter about mercy, the Spirit, and a love that does not let go.",
    "verses": [
      {
        "verse": 1,
        "text": "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.",
        "plain": "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit."
      },
      {
        "verse": 2,
        "text": "For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death.",
        "plain": "For the law of the Spirit of life in Christ Jesus has made me free from the law of sin and death."
      },
      {
        "verse": 3,
        "text": "For what the law could not do, in that it was weak through the flesh, God sending his own Son in the likeness of sinful flesh, and for sin, condemned sin in the flesh:",
        "plain": "For what the law could not do, in that it was weak through the flesh, God sending his own Son in the likeness of sinful flesh, and for sin, condemned sin in the flesh:"
      },
      {
        "verse": 4,
        "text": "That the righteousness of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit.",
        "plain": "That the righteousness of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit."
      },
      {
        "verse": 5,
        "text": "For they that are after the flesh do mind the things of the flesh; but they that are after the Spirit the things of the Spirit.",
        "plain": "For they that are after the flesh do mind the things of the flesh; but they that are after the Spirit the things of the Spirit."
      },
      {
        "verse": 6,
        "text": "For to be carnally minded is death; but to be spiritually minded is life and peace.",
        "plain": "For to be carnally minded is death; but to be spiritually minded is life and peace."
      },
      {
        "verse": 7,
        "text": "Because the carnal mind is enmity against God: for it is not subject to the law of God, neither indeed can be.",
        "plain": "Because the carnal mind is enmity against God: for it is not subject to the law of God, neither indeed can be."
      },
      {
        "verse": 8,
        "text": "So then they that are in the flesh cannot please God.",
        "plain": "So then they that are in the flesh cannot please God."
      },
      {
        "verse": 9,
        "text": "But ye are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his.",
        "plain": "But you are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his."
      },
      {
        "verse": 10,
        "text": "And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness.",
        "plain": "And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness."
      },
      {
        "verse": 11,
        "text": "But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you.",
        "plain": "But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwels in you."
      },
      {
        "verse": 12,
        "text": "Therefore, brethren, we are debtors, not to the flesh, to live after the flesh.",
        "plain": "Therefore, brothers and sisters, we are debtors, not to the flesh, to live after the flesh."
      },
      {
        "verse": 13,
        "text": "For if ye live after the flesh, ye shall die: but if ye through the Spirit do mortify the deeds of the body, ye shall live.",
        "plain": "For if you live after the flesh, you shall die: but if you through the Spirit do mortify the deeds of the body, you shall live."
      },
      {
        "verse": 14,
        "text": "For as many as are led by the Spirit of God, they are the sons of God.",
        "plain": "For as many as are led by the Spirit of God, they are the sons of God."
      },
      {
        "verse": 15,
        "text": "For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father.",
        "plain": "For you have not received the spirit of bondage again to fear; but you have received the Spirit of adoption, whereby we cry, Abba, Father."
      },
      {
        "verse": 16,
        "text": "The Spirit itself beareth witness with our spirit, that we are the children of God:",
        "plain": "The Spirit itself bears witness with our spirit, that we are the children of God:"
      },
      {
        "verse": 17,
        "text": "And if children, then heirs; heirs of God, and joint-heirs with Christ; if so be that we suffer with him , that we may be also glorified together.",
        "plain": "And if children, then heirs; heirs of God, and joint-heirs with Christ; if so be that we suffer with him , that we may be also glorified together."
      },
      {
        "verse": 18,
        "text": "For I reckon that the sufferings of this present time are not worthy to be compared with the glory which shall be revealed in us.",
        "plain": "For I reckon that the sufferings of this present time are not worthy to be compared with the glory which shall be revealed in us."
      },
      {
        "verse": 19,
        "text": "For the earnest expectation of the creature waiteth for the manifestation of the sons of God.",
        "plain": "For the earnest expectation of the creature waits for the manifestation of the sons of God."
      },
      {
        "verse": 20,
        "text": "For the creature was made subject to vanity, not willingly, but by reason of him who hath subjected the same in hope,",
        "plain": "For the creature was made subject to vanity, not willingly, but by reason of him who has subjected the same in hope,"
      },
      {
        "verse": 21,
        "text": "Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God.",
        "plain": "Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God."
      },
      {
        "verse": 22,
        "text": "For we know that the whole creation groaneth and travaileth in pain together until now.",
        "plain": "For we know that the whole creation groans and travails in pain together until now."
      },
      {
        "verse": 23,
        "text": "And not only they , but ourselves also, which have the firstfruits of the Spirit, even we ourselves groan within ourselves, waiting for the adoption, to wit , the redemption of our body.",
        "plain": "And not only they , but ourselves also, which have the firstfruits of the Spirit, even we ourselves groan within ourselves, waiting for the adoption, to wit , the redemption of our body."
      },
      {
        "verse": 24,
        "text": "For we are saved by hope: but hope that is seen is not hope: for what a man seeth, why doth he yet hope for?",
        "plain": "For we are saved by hope: but hope that is seen is not hope: for what a man ses, why does he yet hope for?"
      },
      {
        "verse": 25,
        "text": "But if we hope for that we see not, then do we with patience wait for it .",
        "plain": "But if we hope for that we see not, then do we with patience wait for it ."
      },
      {
        "verse": 26,
        "text": "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered.",
        "plain": "Likewise the Spirit also helps our infirmities: for we know not what we should pray for as we ought: but the Spirit itself makes intercession for us with groanings which cannot be uttered."
      },
      {
        "verse": 27,
        "text": "And he that searcheth the hearts knoweth what is the mind of the Spirit, because he maketh intercession for the saints according to the will of God.",
        "plain": "And he that searches the hearts knows what is the mind of the Spirit, because he makes intercession for the saints according to the will of God."
      },
      {
        "verse": 28,
        "text": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
        "plain": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose."
      },
      {
        "verse": 29,
        "text": "For whom he did foreknow, he also did predestinate to be conformed to the image of his Son, that he might be the firstborn among many brethren.",
        "plain": "For whom he did foreknow, he also did predestinate to be conformed to the image of his Son, that he might be the firstborn among many brothers and sisters."
      },
      {
        "verse": 30,
        "text": "Moreover whom he did predestinate, them he also called: and whom he called, them he also justified: and whom he justified, them he also glorified.",
        "plain": "Moreover whom he did predestinate, them he also called: and whom he called, them he also justified: and whom he justified, them he also glorified."
      },
      {
        "verse": 31,
        "text": "What shall we then say to these things? If God be for us, who can be against us?",
        "plain": "What shall we then say to these things? If God be for us, who can be against us?"
      },
      {
        "verse": 32,
        "text": "He that spared not his own Son, but delivered him up for us all, how shall he not with him also freely give us all things?",
        "plain": "He that spared not his own Son, but delivered him up for us all, how shall he not with him also freely give us all things?"
      },
      {
        "verse": 33,
        "text": "Who shall lay any thing to the charge of God’s elect? It is God that justifieth.",
        "plain": "Who shall lay any thing to the charge of God’s elect? It is God that justifis."
      },
      {
        "verse": 34,
        "text": "Who is he that condemneth? It is Christ that died, yea rather, that is risen again, who is even at the right hand of God, who also maketh intercession for us.",
        "plain": "Who is he that condemns? It is Christ that died, yes rather, that is risen again, who is even at the right hand of God, who also makes intercession for us."
      },
      {
        "verse": 35,
        "text": "Who shall separate us from the love of Christ? shall tribulation, or distress, or persecution, or famine, or nakedness, or peril, or sword?",
        "plain": "Who shall separate us from the love of Christ? shall tribulation, or distress, or persecution, or famine, or nakedness, or peril, or sword?"
      },
      {
        "verse": 36,
        "text": "As it is written, For thy sake we are killed all the day long; we are accounted as sheep for the slaughter.",
        "plain": "As it is written, For your sake we are killed all the day long; we are accounted as sheep for the slaughter."
      },
      {
        "verse": 37,
        "text": "Nay, in all these things we are more than conquerors through him that loved us.",
        "plain": "No, in all these things we are more than conquerors through him that loved us."
      },
      {
        "verse": 38,
        "text": "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,",
        "plain": "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,"
      },
      {
        "verse": 39,
        "text": "Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
        "plain": "Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord."
      }
    ],
    "translation": "KJV",
    "tags": [
      "shame"
    ],
    "wholeChapter": true
  },
  {
    "key": "chapter:john-14",
    "reference": "John 14",
    "book": "John",
    "chapter": 14,
    "verseStart": 1,
    "verseEnd": 31,
    "text": "Let not your heart be troubled: ye believe in God, believe also in me. In my Father’s house are many mansions: if it were not so , I would have told you. I go to prepare a place for you. And if I go and prepare a place for you, I will come again, and receive you unto myself; that where I am, there ye may be also. And whither I go ye know, and the way ye know. Thomas saith unto him, Lord, we know not whither thou goest; and how can we know the way? Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me. If ye had known me, ye should have known my Father also: and from henceforth ye know him, and have seen him. Philip saith unto him, Lord, shew us the Father, and it sufficeth us. Jesus saith unto him, Have I been so long time with you, and yet hast thou not known me, Philip? he that hath seen me hath seen the Father; and how sayest thou then , Shew us the Father? Believest thou not that I am in the Father, and the Father in me? the words that I speak unto you I speak not of myself: but the Father that dwelleth in me, he doeth the works. Believe me that I am in the Father, and the Father in me: or else believe me for the very works’ sake. Verily, verily, I say unto you, He that believeth on me, the works that I do shall he do also; and greater works than these shall he do; because I go unto my Father. And whatsoever ye shall ask in my name, that will I do, that the Father may be glorified in the Son. If ye shall ask any thing in my name, I will do it. If ye love me, keep my commandments. And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever; Even the Spirit of truth; whom the world cannot receive, because it seeth him not, neither knoweth him: but ye know him; for he dwelleth with you, and shall be in you. I will not leave you comfortless: I will come to you. Yet a little while, and the world seeth me no more; but ye see me: because I live, ye shall live also. At that day ye shall know that I am in my Father, and ye in me, and I in you. He that hath my commandments, and keepeth them, he it is that loveth me: and he that loveth me shall be loved of my Father, and I will love him, and will manifest myself to him. Judas saith unto him, not Iscariot, Lord, how is it that thou wilt manifest thyself unto us, and not unto the world? Jesus answered and said unto him, If a man love me, he will keep my words: and my Father will love him, and we will come unto him, and make our abode with him. He that loveth me not keepeth not my sayings: and the word which ye hear is not mine, but the Father’s which sent me. These things have I spoken unto you, being yet present with you. But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you. Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid. Ye have heard how I said unto you, I go away, and come again unto you. If ye loved me, ye would rejoice, because I said, I go unto the Father: for my Father is greater than I. And now I have told you before it come to pass, that, when it is come to pass, ye might believe. Hereafter I will not talk much with you: for the prince of this world cometh, and hath nothing in me. But that the world may know that I love the Father; and as the Father gave me commandment, even so I do. Arise, let us go hence.",
    "plain": "Let not your heart be troubled: you believe in God, believe also in me. In my Father’s house are many mansions: if it were not so , I would have told you. I go to prepare a place for you. And if I go and prepare a place for you, I will come again, and receive you to myself; that where I am, there you may be also. And where I go you know, and the way you know. Thomas says to him, Lord, we know not where you go; and how can we know the way? Jesus says to him, I am the way, the truth, and the life: no man comes to the Father, but by me. If you had known me, you should have known my Father also: and from henceforth you know him, and have seen him. Philip says to him, Lord, show us the Father, and it suffices us. Jesus says to him, Have I been so long time with you, and yet have you not known me, Philip? he that has seen me has seen the Father; and how say you then , Show us the Father? Believe you not that I am in the Father, and the Father in me? the words that I speak to you I speak not of myself: but the Father that dwels in me, he does the works. Believe me that I am in the Father, and the Father in me: or else believe me for the very works’ sake. Truly, truly, I say to you, He that believes on me, the works that I do shall he do also; and greater works than these shall he do; because I go to my Father. And whatsoever you shall ask in my name, that will I do, that the Father may be glorified in the Son. If you shall ask any thing in my name, I will do it. If you love me, keep my commandments. And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever; Even the Spirit of truth; whom the world cannot receive, because it ses him not, neither knows him: but you know him; for he dwels with you, and shall be in you. I will not leave you comfortless: I will come to you. Yet a little while, and the world ses me no more; but you see me: because I live, you shall live also. At that day you shall know that I am in my Father, and you in me, and I in you. He that has my commandments, and keeps them, he it is that loves me: and he that loves me shall be loved of my Father, and I will love him, and will manifest myself to him. Judas says to him, not Iscariot, Lord, how is it that you will manifest thyself to us, and not to the world? Jesus answered and said to him, If a man love me, he will keep my words: and my Father will love him, and we will come to him, and make our abode with him. He that loves me not keeps not my sayings: and the word which you hear is not mine, but the Father’s which sent me. These things have I spoken to you, being yet present with you. But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said to you. Peace I leave with you, my peace I give to you: not as the world gives, give I to you. Let not your heart be troubled, neither let it be afraid. You have heard how I said to you, I go away, and come again to you. If you loved me, you would rejoice, because I said, I go to the Father: for my Father is greater than I. And now I have told you before it come to pass, that, when it is come to pass, you might believe. Hereafter I will not talk much with you: for the prince of this world comes, and has nothing in me. But that the world may know that I love the Father; and as the Father gave me commandment, even so I do. Arise, let us go hence.",
    "plainNote": "A whole chapter of Jesus speaking peace to friends who were unsettled.",
    "verses": [
      {
        "verse": 1,
        "text": "Let not your heart be troubled: ye believe in God, believe also in me.",
        "plain": "Let not your heart be troubled: you believe in God, believe also in me."
      },
      {
        "verse": 2,
        "text": "In my Father’s house are many mansions: if it were not so , I would have told you. I go to prepare a place for you.",
        "plain": "In my Father’s house are many mansions: if it were not so , I would have told you. I go to prepare a place for you."
      },
      {
        "verse": 3,
        "text": "And if I go and prepare a place for you, I will come again, and receive you unto myself; that where I am, there ye may be also.",
        "plain": "And if I go and prepare a place for you, I will come again, and receive you to myself; that where I am, there you may be also."
      },
      {
        "verse": 4,
        "text": "And whither I go ye know, and the way ye know.",
        "plain": "And where I go you know, and the way you know."
      },
      {
        "verse": 5,
        "text": "Thomas saith unto him, Lord, we know not whither thou goest; and how can we know the way?",
        "plain": "Thomas says to him, Lord, we know not where you go; and how can we know the way?"
      },
      {
        "verse": 6,
        "text": "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
        "plain": "Jesus says to him, I am the way, the truth, and the life: no man comes to the Father, but by me."
      },
      {
        "verse": 7,
        "text": "If ye had known me, ye should have known my Father also: and from henceforth ye know him, and have seen him.",
        "plain": "If you had known me, you should have known my Father also: and from henceforth you know him, and have seen him."
      },
      {
        "verse": 8,
        "text": "Philip saith unto him, Lord, shew us the Father, and it sufficeth us.",
        "plain": "Philip says to him, Lord, show us the Father, and it suffices us."
      },
      {
        "verse": 9,
        "text": "Jesus saith unto him, Have I been so long time with you, and yet hast thou not known me, Philip? he that hath seen me hath seen the Father; and how sayest thou then , Shew us the Father?",
        "plain": "Jesus says to him, Have I been so long time with you, and yet have you not known me, Philip? he that has seen me has seen the Father; and how say you then , Show us the Father?"
      },
      {
        "verse": 10,
        "text": "Believest thou not that I am in the Father, and the Father in me? the words that I speak unto you I speak not of myself: but the Father that dwelleth in me, he doeth the works.",
        "plain": "Believe you not that I am in the Father, and the Father in me? the words that I speak to you I speak not of myself: but the Father that dwels in me, he does the works."
      },
      {
        "verse": 11,
        "text": "Believe me that I am in the Father, and the Father in me: or else believe me for the very works’ sake.",
        "plain": "Believe me that I am in the Father, and the Father in me: or else believe me for the very works’ sake."
      },
      {
        "verse": 12,
        "text": "Verily, verily, I say unto you, He that believeth on me, the works that I do shall he do also; and greater works than these shall he do; because I go unto my Father.",
        "plain": "Truly, truly, I say to you, He that believes on me, the works that I do shall he do also; and greater works than these shall he do; because I go to my Father."
      },
      {
        "verse": 13,
        "text": "And whatsoever ye shall ask in my name, that will I do, that the Father may be glorified in the Son.",
        "plain": "And whatsoever you shall ask in my name, that will I do, that the Father may be glorified in the Son."
      },
      {
        "verse": 14,
        "text": "If ye shall ask any thing in my name, I will do it.",
        "plain": "If you shall ask any thing in my name, I will do it."
      },
      {
        "verse": 15,
        "text": "If ye love me, keep my commandments.",
        "plain": "If you love me, keep my commandments."
      },
      {
        "verse": 16,
        "text": "And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever;",
        "plain": "And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever;"
      },
      {
        "verse": 17,
        "text": "Even the Spirit of truth; whom the world cannot receive, because it seeth him not, neither knoweth him: but ye know him; for he dwelleth with you, and shall be in you.",
        "plain": "Even the Spirit of truth; whom the world cannot receive, because it ses him not, neither knows him: but you know him; for he dwels with you, and shall be in you."
      },
      {
        "verse": 18,
        "text": "I will not leave you comfortless: I will come to you.",
        "plain": "I will not leave you comfortless: I will come to you."
      },
      {
        "verse": 19,
        "text": "Yet a little while, and the world seeth me no more; but ye see me: because I live, ye shall live also.",
        "plain": "Yet a little while, and the world ses me no more; but you see me: because I live, you shall live also."
      },
      {
        "verse": 20,
        "text": "At that day ye shall know that I am in my Father, and ye in me, and I in you.",
        "plain": "At that day you shall know that I am in my Father, and you in me, and I in you."
      },
      {
        "verse": 21,
        "text": "He that hath my commandments, and keepeth them, he it is that loveth me: and he that loveth me shall be loved of my Father, and I will love him, and will manifest myself to him.",
        "plain": "He that has my commandments, and keeps them, he it is that loves me: and he that loves me shall be loved of my Father, and I will love him, and will manifest myself to him."
      },
      {
        "verse": 22,
        "text": "Judas saith unto him, not Iscariot, Lord, how is it that thou wilt manifest thyself unto us, and not unto the world?",
        "plain": "Judas says to him, not Iscariot, Lord, how is it that you will manifest thyself to us, and not to the world?"
      },
      {
        "verse": 23,
        "text": "Jesus answered and said unto him, If a man love me, he will keep my words: and my Father will love him, and we will come unto him, and make our abode with him.",
        "plain": "Jesus answered and said to him, If a man love me, he will keep my words: and my Father will love him, and we will come to him, and make our abode with him."
      },
      {
        "verse": 24,
        "text": "He that loveth me not keepeth not my sayings: and the word which ye hear is not mine, but the Father’s which sent me.",
        "plain": "He that loves me not keeps not my sayings: and the word which you hear is not mine, but the Father’s which sent me."
      },
      {
        "verse": 25,
        "text": "These things have I spoken unto you, being yet present with you.",
        "plain": "These things have I spoken to you, being yet present with you."
      },
      {
        "verse": 26,
        "text": "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
        "plain": "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said to you."
      },
      {
        "verse": 27,
        "text": "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
        "plain": "Peace I leave with you, my peace I give to you: not as the world gives, give I to you. Let not your heart be troubled, neither let it be afraid."
      },
      {
        "verse": 28,
        "text": "Ye have heard how I said unto you, I go away, and come again unto you. If ye loved me, ye would rejoice, because I said, I go unto the Father: for my Father is greater than I.",
        "plain": "You have heard how I said to you, I go away, and come again to you. If you loved me, you would rejoice, because I said, I go to the Father: for my Father is greater than I."
      },
      {
        "verse": 29,
        "text": "And now I have told you before it come to pass, that, when it is come to pass, ye might believe.",
        "plain": "And now I have told you before it come to pass, that, when it is come to pass, you might believe."
      },
      {
        "verse": 30,
        "text": "Hereafter I will not talk much with you: for the prince of this world cometh, and hath nothing in me.",
        "plain": "Hereafter I will not talk much with you: for the prince of this world comes, and has nothing in me."
      },
      {
        "verse": 31,
        "text": "But that the world may know that I love the Father; and as the Father gave me commandment, even so I do. Arise, let us go hence.",
        "plain": "But that the world may know that I love the Father; and as the Father gave me commandment, even so I do. Arise, let us go hence."
      }
    ],
    "translation": "KJV",
    "tags": [
      "peace"
    ],
    "wholeChapter": true
  }
] as GrowthPassage[];

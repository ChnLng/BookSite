// Short English guides. Published names and author-provided copy remain available verbatim.
export const bookGuides: Partial<Record<string, { story: string; focus: string }>> = {
  lumi: {
    story: "Lumi wants everyone to be happy. One day he realises he has no energy left for himself. Little by little, he learns to say no kindly and follow his own path.",
    focus: "Setting boundaries and speaking up for yourself, with beginner Chinese at HSK levels 1–2.",
  },
  jiti: {
    story: "Jiti agrees to almost anything he is asked to do. As he looks more closely at the world around him, he begins to wonder who really benefits when he says yes.",
    focus: "Thinking independently and recognising feelings through an accessible bilingual story.",
  },
  taogao: {
    story: "Taogao carries other people’s sadness as if it were his own. In this gentle story he learns to give it back, and finds he can breathe a little more easily.",
    focus: "Learning words for feelings and exploring how to care for others while looking after yourself.",
  },
  fulbert: {
    story: "Fulbert loves to draw, but helping everyone else leaves him little time for his pictures. With help from a bigger cat, he learns to make time for what matters to him.",
    focus: "Setting priorities and making time for yourself while learning Chinese at a gentle pace.",
  },
};

export const toolGuides: Partial<Record<string, string>> = {
  "carte-des-dialectes-en-chine-android": "Explore a map of China and discover the regional variety of spoken Chinese.",
  "cles-des-sinogrammes-android": "Discover the radicals that help you recognise and look up Chinese characters.",
  "heures-du-monde-android": "Practise telling the time in Chinese with clocks from around the world.",
  "reconnaissance-de-sinogrammes-manuscrits-android": "Write a Chinese character by hand to identify it.",
  "roue-chromatique-se-pan-android-en-chinois": "Explore the colour wheel to learn the names of colours in Chinese.",
  "calendrier-lunisolaire-chinois-wannianli-android": "Explore dates in the traditional Chinese lunisolar calendar.",
  "nombres-en-chinois-android": "Practise reading and writing numbers in Chinese.",
  "classificateurs-chinois-liangci-android": "Learn which Chinese measure words go with different nouns.",
  "chinois-en-binome-android": "Play seven Chinese games face to face on one phone. Match pinyin to characters, improvise a dialogue or spot the odd one out.",
  "exprimer-le-temps-android": "Practise aspect, duration and frequency in Chinese with 32 adverbs and 75 grammar exercises.",
  "expressions-idiomatiques-android": "Explore Chinese idioms character by character, from their origins to the ways people use them today.",
  "dico-contextuel-du-chinois-android": "Choose the right Chinese translation for a situation with French explanations, pinyin and examples.",
  "titres-de-parente-android": "Learn what to call relatives in Chinese with an interactive family tree, filters, pinyin and a quiz.",
  "trace-des-sinogrammes-android": "Follow each stroke in order and see how a Chinese character takes shape in a holographic projection.",
  "verbes-chinois-en-mime-android": "Watch animated dolls act out Chinese verbs. Follow along with pinyin, audio and augmented reality.",
  "hub-bilingue-chinois-francais-android": "Explore twelve Chinese–French modules, pinyin and a translation space. After the 14-day trial, choose individual modules through in-app purchases.",
  pinyin: "Explore pinyin, the system for writing Mandarin pronunciation with the Latin alphabet.",
  echecschinois: "Discover xiangqi, the traditional Chinese game of chess.",
};

export function englishPublicationDate(value: string) {
  const match = /^(\d{1,2}) (\p{L}+) (\d{4})$/u.exec(value);
  if (!match) return value;
  const month = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" ").indexOf(match[2].toLowerCase());
  if (month < 0) return value;
  return match[1] + " " + new Intl.DateTimeFormat("en-GB", {month:"long", timeZone:"UTC"}).format(Date.UTC(2026,month,1)) + " " + match[3];
}

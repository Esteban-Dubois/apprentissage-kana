import type { Kana } from '@/types/kana'

const kanas: Kana[] = [
  { "id": "h_a", "char": "あ", "romaji": "a", "type": "hiragana", "row": "a" },
  { "id": "h_i", "char": "い", "romaji": "i", "type": "hiragana", "row": "a" },
  { "id": "h_u", "char": "う", "romaji": "u", "type": "hiragana", "row": "a" },
  { "id": "h_e", "char": "え", "romaji": "e", "type": "hiragana", "row": "a" },
  { "id": "h_o", "char": "お", "romaji": "o", "type": "hiragana", "row": "a" },

  { "id": "h_ka", "char": "か", "romaji": "ka", "type": "hiragana", "row": "k" },
  { "id": "h_ki", "char": "き", "romaji": "ki", "type": "hiragana", "row": "k" },
  { "id": "h_ku", "char": "く", "romaji": "ku", "type": "hiragana", "row": "k" },
  { "id": "h_ke", "char": "け", "romaji": "ke", "type": "hiragana", "row": "k" },
  { "id": "h_ko", "char": "こ", "romaji": "ko", "type": "hiragana", "row": "k" },

  { "id": "h_sa", "char": "さ", "romaji": "sa", "type": "hiragana", "row": "s" },
  { "id": "h_shi", "char": "し", "romaji": "shi", "type": "hiragana", "row": "s" },
  { "id": "h_su", "char": "す", "romaji": "su", "type": "hiragana", "row": "s" },
  { "id": "h_se", "char": "せ", "romaji": "se", "type": "hiragana", "row": "s" },
  { "id": "h_so", "char": "そ", "romaji": "so", "type": "hiragana", "row": "s" },

  { "id": "h_ta", "char": "た", "romaji": "ta", "type": "hiragana", "row": "t" },
  { "id": "h_chi", "char": "ち", "romaji": "chi", "type": "hiragana", "row": "t" },
  { "id": "h_tsu", "char": "つ", "romaji": "tsu", "type": "hiragana", "row": "t" },
  { "id": "h_te", "char": "て", "romaji": "te", "type": "hiragana", "row": "t" },
  { "id": "h_to", "char": "と", "romaji": "to", "type": "hiragana", "row": "t" },

  { "id": "h_na", "char": "な", "romaji": "na", "type": "hiragana", "row": "n" },
  { "id": "h_ni", "char": "に", "romaji": "ni", "type": "hiragana", "row": "n" },
  { "id": "h_nu", "char": "ぬ", "romaji": "nu", "type": "hiragana", "row": "n" },
  { "id": "h_ne", "char": "ね", "romaji": "ne", "type": "hiragana", "row": "n" },
  { "id": "h_no", "char": "の", "romaji": "no", "type": "hiragana", "row": "n" },

  { "id": "h_ha", "char": "は", "romaji": "ha", "type": "hiragana", "row": "h" },
  { "id": "h_hi", "char": "ひ", "romaji": "hi", "type": "hiragana", "row": "h" },
  { "id": "h_fu", "char": "ふ", "romaji": "fu", "type": "hiragana", "row": "h" },
  { "id": "h_he", "char": "へ", "romaji": "he", "type": "hiragana", "row": "h" },
  { "id": "h_ho", "char": "ほ", "romaji": "ho", "type": "hiragana", "row": "h" },

  { "id": "h_ma", "char": "ま", "romaji": "ma", "type": "hiragana", "row": "m" },
  { "id": "h_mi", "char": "み", "romaji": "mi", "type": "hiragana", "row": "m" },
  { "id": "h_mu", "char": "む", "romaji": "mu", "type": "hiragana", "row": "m" },
  { "id": "h_me", "char": "め", "romaji": "me", "type": "hiragana", "row": "m" },
  { "id": "h_mo", "char": "も", "romaji": "mo", "type": "hiragana", "row": "m" },

  { "id": "h_ya", "char": "や", "romaji": "ya", "type": "hiragana", "row": "y" },
  { "id": "h_yu", "char": "ゆ", "romaji": "yu", "type": "hiragana", "row": "y" },
  { "id": "h_yo", "char": "よ", "romaji": "yo", "type": "hiragana", "row": "y" },

  { "id": "h_ra", "char": "ら", "romaji": "ra", "type": "hiragana", "row": "r" },
  { "id": "h_ri", "char": "り", "romaji": "ri", "type": "hiragana", "row": "r" },
  { "id": "h_ru", "char": "る", "romaji": "ru", "type": "hiragana", "row": "r" },
  { "id": "h_re", "char": "れ", "romaji": "re", "type": "hiragana", "row": "r" },
  { "id": "h_ro", "char": "ろ", "romaji": "ro", "type": "hiragana", "row": "r" },

  { "id": "h_wa", "char": "わ", "romaji": "wa", "type": "hiragana", "row": "w" },
  { "id": "h_wo", "char": "を", "romaji": "wo", "type": "hiragana", "row": "w" },
  { "id": "h_n", "char": "ん", "romaji": "n", "type": "hiragana", "row": "special" },

  { "id": "k_a", "char": "ア", "romaji": "a", "type": "katakana", "row": "a" },
  { "id": "k_i", "char": "イ", "romaji": "i", "type": "katakana", "row": "a" },
  { "id": "k_u", "char": "ウ", "romaji": "u", "type": "katakana", "row": "a" },
  { "id": "k_e", "char": "エ", "romaji": "e", "type": "katakana", "row": "a" },
  { "id": "k_o", "char": "オ", "romaji": "o", "type": "katakana", "row": "a" },

  { "id": "k_ka", "char": "カ", "romaji": "ka", "type": "katakana", "row": "k" },
  { "id": "k_ki", "char": "キ", "romaji": "ki", "type": "katakana", "row": "k" },
  { "id": "k_ku", "char": "ク", "romaji": "ku", "type": "katakana", "row": "k" },
  { "id": "k_ke", "char": "ケ", "romaji": "ke", "type": "katakana", "row": "k" },
  { "id": "k_ko", "char": "コ", "romaji": "ko", "type": "katakana", "row": "k" },

  { "id": "k_sa", "char": "サ", "romaji": "sa", "type": "katakana", "row": "s" },
  { "id": "k_shi", "char": "シ", "romaji": "shi", "type": "katakana", "row": "s" },
  { "id": "k_su", "char": "ス", "romaji": "su", "type": "katakana", "row": "s" },
  { "id": "k_se", "char": "セ", "romaji": "se", "type": "katakana", "row": "s" },
  { "id": "k_so", "char": "ソ", "romaji": "so", "type": "katakana", "row": "s" },

  { "id": "k_ta", "char": "タ", "romaji": "ta", "type": "katakana", "row": "t" },
  { "id": "k_chi", "char": "チ", "romaji": "chi", "type": "katakana", "row": "t" },
  { "id": "k_tsu", "char": "ツ", "romaji": "tsu", "type": "katakana", "row": "t" },
  { "id": "k_te", "char": "テ", "romaji": "te", "type": "katakana", "row": "t" },
  { "id": "k_to", "char": "ト", "romaji": "to", "type": "katakana", "row": "t" },

  { "id": "k_na", "char": "ナ", "romaji": "na", "type": "katakana", "row": "n" },
  { "id": "k_ni", "char": "ニ", "romaji": "ni", "type": "katakana", "row": "n" },
  { "id": "k_nu", "char": "ヌ", "romaji": "nu", "type": "katakana", "row": "n" },
  { "id": "k_ne", "char": "ネ", "romaji": "ne", "type": "katakana", "row": "n" },
  { "id": "k_no", "char": "ノ", "romaji": "no", "type": "katakana", "row": "n" },

  { "id": "k_ha", "char": "ハ", "romaji": "ha", "type": "katakana", "row": "h" },
  { "id": "k_hi", "char": "ヒ", "romaji": "hi", "type": "katakana", "row": "h" },
  { "id": "k_fu", "char": "フ", "romaji": "fu", "type": "katakana", "row": "h" },
  { "id": "k_he", "char": "ヘ", "romaji": "he", "type": "katakana", "row": "h" },
  { "id": "k_ho", "char": "ホ", "romaji": "ho", "type": "katakana", "row": "h" },

  { "id": "k_ma", "char": "マ", "romaji": "ma", "type": "katakana", "row": "m" },
  { "id": "k_mi", "char": "ミ", "romaji": "mi", "type": "katakana", "row": "m" },
  { "id": "k_mu", "char": "ム", "romaji": "mu", "type": "katakana", "row": "m" },
  { "id": "k_me", "char": "メ", "romaji": "me", "type": "katakana", "row": "m" },
  { "id": "k_mo", "char": "モ", "romaji": "mo", "type": "katakana", "row": "m" },

  { "id": "k_ya", "char": "ヤ", "romaji": "ya", "type": "katakana", "row": "y" },
  { "id": "k_yu", "char": "ユ", "romaji": "yu", "type": "katakana", "row": "y" },
  { "id": "k_yo", "char": "ヨ", "romaji": "yo", "type": "katakana", "row": "y" },

  { "id": "k_ra", "char": "ラ", "romaji": "ra", "type": "katakana", "row": "r" },
  { "id": "k_ri", "char": "リ", "romaji": "ri", "type": "katakana", "row": "r" },
  { "id": "k_ru", "char": "ル", "romaji": "ru", "type": "katakana", "row": "r" },
  { "id": "k_re", "char": "レ", "romaji": "re", "type": "katakana", "row": "r" },
  { "id": "k_ro", "char": "ロ", "romaji": "ro", "type": "katakana", "row": "r" },

  { "id": "k_wa", "char": "ワ", "romaji": "wa", "type": "katakana", "row": "w" },
  { "id": "k_wo", "char": "ヲ", "romaji": "wo", "type": "katakana", "row": "w" },
  { "id": "k_n", "char": "ン", "romaji": "n", "type": "katakana", "row": "special" }
]

export {
    kanas
};
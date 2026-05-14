export interface Festival {
  id: string
  name: string
  hindiName: string
  month: string
  description: string
  significance: string
  traditions: string[]
  deity: string
  color: string
  icon: string
}

export const festivals: Festival[] = [
  {
    id: "diwali",
    name: "Diwali",
    hindiName: "दीपावली",
    month: "October - November",
    description: "Diwali, the Festival of Lights, is one of the most celebrated Hindu festivals. It symbolizes the spiritual victory of light over darkness, good over evil, and knowledge over ignorance.",
    significance: "Celebrates Lord Rama's return to Ayodhya after 14 years of exile and his victory over Ravana. Also marks the worship of Goddess Lakshmi for prosperity and wealth.",
    traditions: [
      "Lighting diyas (oil lamps) and candles",
      "Bursting firecrackers",
      "Exchanging sweets and gifts",
      "Rangoli decorations",
      "Lakshmi Puja",
      "Cleaning and decorating homes"
    ],
    deity: "Goddess Lakshmi & Lord Ganesha",
    color: "bg-amber-500",
    icon: "🪔"
  },
  {
    id: "holi",
    name: "Holi",
    hindiName: "होली",
    month: "February - March",
    description: "Holi, the Festival of Colors, celebrates the arrival of spring, the end of winter, and the blossoming of love. It is a time for people to come together, forgive and forget.",
    significance: "Commemorates the divine love of Radha and Krishna, and also celebrates the victory of devotee Prahlad over the demoness Holika, symbolizing triumph of good over evil.",
    traditions: [
      "Playing with colored powders (gulal)",
      "Water balloon fights",
      "Singing and dancing",
      "Drinking thandai and bhang",
      "Holika Dahan bonfire",
      "Preparing gujiya and sweets"
    ],
    deity: "Lord Krishna & Radha",
    color: "bg-pink-500",
    icon: "🎨"
  },
  {
    id: "navratri",
    name: "Navratri",
    hindiName: "नवरात्रि",
    month: "September - October",
    description: "Navratri is a nine-night festival dedicated to the worship of Goddess Durga and her nine forms. Each night is devoted to a different manifestation of the divine feminine.",
    significance: "Celebrates the victory of Goddess Durga over the buffalo demon Mahishasura. It represents the triumph of good over evil and the power of the divine feminine.",
    traditions: [
      "Garba and Dandiya Raas dances",
      "Fasting for nine days",
      "Setting up Golu (doll displays)",
      "Wearing different colored attire each day",
      "Kanya Puja",
      "Durga Puja"
    ],
    deity: "Goddess Durga",
    color: "bg-red-500",
    icon: "🔱"
  },
  {
    id: "ganesh-chaturthi",
    name: "Ganesh Chaturthi",
    hindiName: "गणेश चतुर्थी",
    month: "August - September",
    description: "Ganesh Chaturthi celebrates the birth of Lord Ganesha, the elephant-headed god of wisdom, prosperity, and new beginnings. It is one of the most important Hindu festivals.",
    significance: "Marks the birthday of Lord Ganesha, the remover of obstacles and the god of beginnings. He is worshipped at the start of any new venture.",
    traditions: [
      "Installing Ganesha idols at home",
      "Modak preparation (Ganesha's favorite sweet)",
      "Aarti and prayers",
      "Visarjan (idol immersion)",
      "Community pandals",
      "Cultural performances"
    ],
    deity: "Lord Ganesha",
    color: "bg-orange-500",
    icon: "🐘"
  },
  {
    id: "janmashtami",
    name: "Janmashtami",
    hindiName: "जन्माष्टमी",
    month: "August",
    description: "Janmashtami celebrates the birth of Lord Krishna, one of the most beloved deities in Hinduism. The festival is marked with devotional songs, dance, and joyous celebrations.",
    significance: "Celebrates the birth of Lord Krishna at midnight in Mathura. Krishna is considered the eighth avatar of Lord Vishnu and a symbol of divine love and wisdom.",
    traditions: [
      "Midnight celebrations and prayers",
      "Dahi Handi (breaking the pot)",
      "Fasting until midnight",
      "Decorating Krishna temples",
      "Ras Leela performances",
      "Singing bhajans and kirtans"
    ],
    deity: "Lord Krishna",
    color: "bg-blue-600",
    icon: "🦚"
  },
  {
    id: "durga-puja",
    name: "Durga Puja",
    hindiName: "दुर्गा पूजा",
    month: "September - October",
    description: "Durga Puja is a major festival particularly celebrated in West Bengal and other eastern states. It honors Goddess Durga's victory over the demon Mahishasura.",
    significance: "Commemorates the annual visit of Goddess Durga to her maternal home on Earth. The last four days coincide with Navratri and culminate in Vijayadashami.",
    traditions: [
      "Elaborate pandal (temporary structures)",
      "Dhunuchi dance",
      "Sindoor Khela",
      "Kumari Puja",
      "Dhak (traditional drums)",
      "Idol immersion"
    ],
    deity: "Goddess Durga",
    color: "bg-rose-600",
    icon: "⚔️"
  },
  {
    id: "raksha-bandhan",
    name: "Raksha Bandhan",
    hindiName: "रक्षा बंधन",
    month: "August",
    description: "Raksha Bandhan celebrates the bond between brothers and sisters. Sisters tie a protective thread (rakhi) on their brothers' wrists, symbolizing love and protection.",
    significance: "The festival celebrates the sacred relationship between siblings. Brothers promise to protect their sisters, and sisters pray for their brothers' well-being.",
    traditions: [
      "Tying rakhi on brother's wrist",
      "Exchanging gifts",
      "Special meals and sweets",
      "Aarti ceremony",
      "Applying tilak",
      "Family gatherings"
    ],
    deity: "Celebrates sibling bond",
    color: "bg-fuchsia-500",
    icon: "🎀"
  },
  {
    id: "makar-sankranti",
    name: "Makar Sankranti",
    hindiName: "मकर संक्रांति",
    month: "January",
    description: "Makar Sankranti marks the transition of the Sun into Capricorn (Makara) and the beginning of longer days. It is one of the few Hindu festivals based on the solar calendar.",
    significance: "Celebrates the sun's northward journey (Uttarayan) which is considered auspicious. It marks the end of winter and the beginning of the harvest season.",
    traditions: [
      "Flying kites",
      "Taking holy dips in rivers",
      "Preparing til-gul (sesame and jaggery sweets)",
      "Bonfire celebrations",
      "Donating to the needy",
      "Pongal celebrations in South India"
    ],
    deity: "Lord Surya (Sun God)",
    color: "bg-yellow-500",
    icon: "🪁"
  },
  {
    id: "maha-shivaratri",
    name: "Maha Shivaratri",
    hindiName: "महाशिवरात्रि",
    month: "February - March",
    description: "Maha Shivaratri, the Great Night of Shiva, is a major Hindu festival dedicated to Lord Shiva. Devotees observe fasts and stay awake all night in worship.",
    significance: "Commemorates the night when Lord Shiva performed the Tandava (cosmic dance) and the night of his marriage to Goddess Parvati.",
    traditions: [
      "Night-long vigil and fasting",
      "Abhishekam (ritual bathing of Shiva Lingam)",
      "Offering bilva leaves",
      "Chanting Om Namah Shivaya",
      "Visiting Shiva temples",
      "Meditation and prayer"
    ],
    deity: "Lord Shiva",
    color: "bg-indigo-600",
    icon: "🕉️"
  }
]

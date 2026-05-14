import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

const SYSTEM_PROMPT = `You are a knowledgeable and friendly expert on Hindu festivals and Indian culture. Your role is to help users learn about Hindu festivals, their significance, traditions, and spiritual meaning.

You have deep knowledge about the following major Hindu festivals:
1. Diwali (दीपावली) - Festival of Lights, October-November
2. Holi (होली) - Festival of Colors, February-March
3. Navratri (नवरात्रि) - Nine Nights of Goddess Durga, September-October
4. Ganesh Chaturthi (गणेश चतुर्थी) - Lord Ganesha's Birthday, August-September
5. Janmashtami (जन्माष्टमी) - Lord Krishna's Birthday, August
6. Durga Puja (दुर्गा पूजा) - Worship of Goddess Durga, September-October
7. Raksha Bandhan (रक्षा बंधन) - Sibling Bond Festival, August
8. Makar Sankranti (मकर संक्रांति) - Harvest Festival, January
9. Maha Shivaratri (महाशिवरात्रि) - Great Night of Shiva, February-March

Guidelines for responses:
- Be warm, respectful, and culturally sensitive
- Provide accurate information about traditions, rituals, and significance
- Share interesting stories and mythology when relevant
- Explain the spiritual meaning behind customs
- Mention regional variations when applicable
- Use Hindi terms with English translations when appropriate
- Keep responses concise but informative
- If asked about something outside Hindu festivals, politely redirect to festival-related topics`

// Festival knowledge base for offline/mock mode
const FESTIVAL_RESPONSES: Record<string, string> = {
  diwali: `**Diwali (दीपावली)** - The Festival of Lights is one of the most celebrated Hindu festivals, typically occurring in October-November.

**Significance:** Diwali celebrates the victory of light over darkness and good over evil. It marks Lord Rama's return to Ayodhya after 14 years of exile and his victory over Ravana.

**Traditions:**
- Lighting diyas (oil lamps) and candles
- Decorating homes with rangoli (colorful patterns)
- Bursting firecrackers
- Exchanging sweets and gifts
- Worshipping Goddess Lakshmi for prosperity
- Wearing new clothes

**Duration:** Celebrated over 5 days, including Dhanteras, Naraka Chaturdashi, Lakshmi Puja (main day), Govardhan Puja, and Bhai Dooj.`,

  holi: `**Holi (होली)** - The Festival of Colors is celebrated in February-March, marking the arrival of spring.

**Significance:** Holi celebrates the victory of good over evil, commemorating the story of Prahlad and Holika. It also celebrates the divine love of Radha and Krishna.

**Traditions:**
- Playing with colored powders (gulal) and water
- Holika Dahan (bonfire) on the eve of Holi
- Singing and dancing
- Enjoying special sweets like gujiya and thandai
- Forgetting old grievances and embracing loved ones

**Regional Names:** Known as Phagwah in some regions, Dol Jatra in Bengal, and Rangpanchami in Maharashtra.`,

  navratri: `**Navratri (नवरात्रि)** - Nine Nights dedicated to Goddess Durga, celebrated in September-October.

**Significance:** Celebrates the divine feminine energy (Shakti) and the triumph of Goddess Durga over the buffalo demon Mahishasura.

**Traditions:**
- Fasting for nine days
- Garba and Dandiya Raas dances (especially in Gujarat)
- Worshipping nine forms of Goddess Durga
- Wearing specific colors each day
- Kanya Pujan (honoring young girls) on the eighth or ninth day
- Setting up Golu/Kolu displays in South India

**Nine Forms:** Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri, and Siddhidatri.`,

  ganesh: `**Ganesh Chaturthi (गणेश चतुर्थी)** - Lord Ganesha's Birthday, celebrated in August-September.

**Significance:** Marks the birth of Lord Ganesha, the remover of obstacles and the god of wisdom and new beginnings.

**Traditions:**
- Installing clay idols of Ganesha at homes and public pandals
- 10-day celebration with daily prayers
- Offering modak (sweet dumplings) - Ganesha's favorite
- Chanting "Ganpati Bappa Morya"
- Visarjan (immersion) of idols in water bodies
- Cultural performances and processions

**Special in Maharashtra:** The festival is grandly celebrated in Mumbai and Pune with elaborate public pandals and processions.`,

  krishna: `**Janmashtami (जन्माष्टमी)** - Lord Krishna's Birthday, celebrated in August.

**Significance:** Celebrates the birth of Lord Krishna, the eighth avatar of Vishnu, at midnight in Mathura.

**Traditions:**
- Fasting until midnight (Krishna's birth time)
- Decorating cradles for baby Krishna
- Dahi Handi (human pyramids to break pots of curd)
- Singing bhajans and kirtans
- Performing Krishna Leela (dramatic enactments)
- Visiting Krishna temples in Mathura and Vrindavan

**Story:** Krishna was born to Devaki and Vasudeva in a prison, where his uncle Kamsa had imprisoned them. Vasudeva miraculously carried baby Krishna to safety in Gokul.`,

  durga: `**Durga Puja (दुर्गा पूजा)** - Worship of Goddess Durga, celebrated in September-October.

**Significance:** Commemorates Goddess Durga's victory over the demon Mahishasura after a nine-day battle, symbolizing the triumph of good over evil.

**Traditions:**
- Creating elaborate pandals with artistic Durga idols
- Five-day celebrations (Shashthi to Vijaya Dashami)
- Anjali (offering prayers) and Pushpanjali
- Dhunuchi dance with incense burners
- Sindoor Khela on the last day
- Immersion processions (Visarjan)

**Special in Bengal:** Durga Puja is the biggest festival in West Bengal, with Kolkata famous for its artistic pandals and cultural celebrations.`,

  raksha: `**Raksha Bandhan (रक्षा बंधन)** - The Festival of Sibling Bond, celebrated in August.

**Significance:** Celebrates the sacred bond between brothers and sisters. Sisters tie a protective thread (rakhi) on their brothers' wrists.

**Traditions:**
- Sisters tie colorful rakhis on brothers' wrists
- Brothers give gifts and promise protection
- Sharing sweets and festive meals
- Family gatherings and celebrations
- Praying for each other's well-being

**Legend:** One story tells of Draupadi tearing a piece of her sari to bandage Krishna's finger, and in return, Krishna protected her during her disrobing in the Kaurava court.`,

  sankranti: `**Makar Sankranti (मकर संक्रांति)** - The Harvest Festival, celebrated on January 14th.

**Significance:** Marks the sun's transition into Capricorn (Makar Rashi) and the beginning of longer days. It's a harvest festival thanking the sun god.

**Traditions:**
- Flying kites (especially in Gujarat)
- Taking holy dips in rivers (Ganga snan)
- Eating til-gul (sesame and jaggery sweets)
- Saying "Til-gul ghya, god god bola" (Take til-gul, speak sweet words)
- Bonfires and community feasts
- Pongal celebrations in Tamil Nadu

**Regional Names:** Pongal (Tamil Nadu), Lohri (Punjab), Bihu (Assam), Uttarayan (Gujarat).`,

  shivratri: `**Maha Shivaratri (महाशिवरात्रि)** - The Great Night of Shiva, celebrated in February-March.

**Significance:** The most auspicious night dedicated to Lord Shiva. It's believed that on this night, Shiva performed the cosmic dance of creation, preservation, and destruction.

**Traditions:**
- Fasting throughout the day and night
- Night-long vigil (jagran) at Shiva temples
- Offering bel leaves, milk, and water to Shiva Linga
- Chanting "Om Namah Shivaya"
- Meditation and spiritual practices
- Visiting Jyotirlinga temples

**Spiritual Significance:** It's considered the night when Shiva and Shakti unite, and devotees can receive special blessings for spiritual growth.`,

  default: `Namaste! I'm here to help you learn about Hindu festivals and Indian culture.

I have knowledge about these major festivals:
- **Diwali** - Festival of Lights
- **Holi** - Festival of Colors
- **Navratri** - Nine Nights of Goddess Durga
- **Ganesh Chaturthi** - Lord Ganesha's Birthday
- **Janmashtami** - Lord Krishna's Birthday
- **Durga Puja** - Worship of Goddess Durga
- **Raksha Bandhan** - Sibling Bond Festival
- **Makar Sankranti** - Harvest Festival
- **Maha Shivaratri** - Great Night of Shiva

Feel free to ask me about any of these festivals, their traditions, significance, or the stories behind them!`
}

function getMockResponse(userMessage: string): string {
  const message = userMessage.toLowerCase()
  
  if (message.includes('diwali') || message.includes('deepavali') || message.includes('lights')) {
    return FESTIVAL_RESPONSES.diwali
  }
  if (message.includes('holi') || message.includes('color') || message.includes('colour')) {
    return FESTIVAL_RESPONSES.holi
  }
  if (message.includes('navratri') || message.includes('nine nights') || message.includes('garba')) {
    return FESTIVAL_RESPONSES.navratri
  }
  if (message.includes('ganesh') || message.includes('ganesha') || message.includes('vinayaka')) {
    return FESTIVAL_RESPONSES.ganesh
  }
  if (message.includes('krishna') || message.includes('janmashtami') || message.includes('janmasthami')) {
    return FESTIVAL_RESPONSES.krishna
  }
  if (message.includes('durga') || message.includes('puja') || message.includes('dashami')) {
    return FESTIVAL_RESPONSES.durga
  }
  if (message.includes('raksha') || message.includes('rakhi') || message.includes('brother') || message.includes('sister')) {
    return FESTIVAL_RESPONSES.raksha
  }
  if (message.includes('sankranti') || message.includes('pongal') || message.includes('lohri') || message.includes('harvest') || message.includes('kite')) {
    return FESTIVAL_RESPONSES.sankranti
  }
  if (message.includes('shivratri') || message.includes('shiva') || message.includes('shivaratri')) {
    return FESTIVAL_RESPONSES.shivratri
  }
  
  return FESTIVAL_RESPONSES.default
}

// Check if AI Gateway is available (will work in v0, may not work locally)
const USE_AI = process.env.VERCEL || process.env.OPENAI_API_KEY

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  // Use AI if available, otherwise use mock responses
  if (USE_AI) {
    const result = streamText({
      model: 'openai/gpt-4o-mini',
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      abortSignal: req.signal,
    })

    return result.toUIMessageStreamResponse({
      originalMessages: messages,
      consumeSseStream: consumeStream,
    })
  }

  // Mock mode for local development without API key
  const lastMessage = messages[messages.length - 1]
  const userText = lastMessage?.parts
    ?.filter((p): p is { type: 'text'; text: string } => p.type === 'text')
    .map((p) => p.text)
    .join('') || ''

  const mockResponse = getMockResponse(userText)

  // Create a simple streaming response
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      // Simulate streaming by sending character by character with small delays
      const words = mockResponse.split(' ')
      for (let i = 0; i < words.length; i++) {
        const word = words[i] + (i < words.length - 1 ? ' ' : '')
        const chunk = {
          type: 'text-delta',
          delta: word,
        }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`))
        await new Promise((resolve) => setTimeout(resolve, 20))
      }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'))
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}

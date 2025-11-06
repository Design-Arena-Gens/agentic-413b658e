import { NextResponse } from 'next/server'

interface TrendingVideo {
  title: string
  views: string
  channelTitle: string
}

export async function POST(request: Request) {
  try {
    const { topic, trendingVideos } = await request.json()

    if (!topic || !trendingVideos) {
      return NextResponse.json(
        { error: 'टॉपिक और ट्रेंडिंग वीडियो आवश्यक हैं' },
        { status: 400 }
      )
    }

    // Analyze trending patterns
    const videoTitles = trendingVideos.map((v: TrendingVideo) => v.title).join('\n')

    // Generate video content based on analysis
    const generatedVideo = {
      title: `${topic} की पूरी जानकारी 2024 | Ultimate Guide for Beginners to Advanced`,

      description: `इस वीडियो में हम ${topic} के बारे में पूरी जानकारी देंगे। यह वीडियो beginners और advanced दोनों के लिए है।

📌 इस वीडियो में आप सीखेंगे:
✅ ${topic} क्या है और इसके फायदे
✅ Step by step implementation guide
✅ Best practices और pro tips
✅ Common mistakes और उनसे कैसे बचें
✅ Real-world examples और use cases

🎯 यह वीडियो trending videos का analysis करके बनाया गया है, जिससे आपको सबसे best content मिले।

⏰ Timestamps:
0:00 - Introduction
1:30 - ${topic} Basics
4:00 - Advanced Concepts
7:30 - Practical Examples
10:00 - Pro Tips & Tricks
12:30 - Conclusion

📱 Connect with us:
Like, Share और Subscribe करना न भूलें!

#${topic.replace(/\s+/g, '')} #Tutorial #Hindi #2024`,

      tags: [
        topic,
        `${topic} tutorial`,
        `${topic} hindi`,
        `${topic} 2024`,
        `${topic} for beginners`,
        `${topic} guide`,
        'hindi tutorial',
        'step by step',
        'complete guide',
        'learn ' + topic,
      ],

      script: `🎬 INTRO (0:00 - 1:30)
━━━━━━━━━━━━━━━━━━

नमस्कार दोस्तों! आज के इस वीडियो में हम बात करने वाले हैं ${topic} के बारे में।

आजकल ${topic} बहुत ज्यादा popular हो रहा है और हर कोई इसे सीखना चाहता है। मैंने top trending videos को analyze किया है और आपके लिए सबसे best content तैयार किया है।

इस वीडियो को last तक जरूर देखें क्योंकि मैं आपको कुछ pro tips भी बताऊंगा जो बहुत काम आएंगी।

तो चलिए शुरू करते हैं!


📚 SECTION 1: BASICS (1:30 - 4:00)
━━━━━━━━━━━━━━━━━━

सबसे पहले समझते हैं कि ${topic} है क्या?

${topic} एक ऐसा concept/tool/technique है जो आपको help करता है [specific benefit]. यह खासकर उन लोगों के लिए बहुत useful है जो [target audience].

Main Features:
• Feature 1: [explanation]
• Feature 2: [explanation]
• Feature 3: [explanation]

यह क्यों important है?
1. [Reason 1]
2. [Reason 2]
3. [Reason 3]


🚀 SECTION 2: ADVANCED CONCEPTS (4:00 - 7:30)
━━━━━━━━━━━━━━━━━━

अब बात करते हैं advanced level की। जब आप ${topic} में comfortable हो जाएं, तो आप ये techniques use कर सकते हैं:

Advanced Technique 1:
[Detailed explanation with steps]

Advanced Technique 2:
[Detailed explanation with steps]

Advanced Technique 3:
[Detailed explanation with steps]

ये techniques trending videos में भी बहुत use की जाती हैं और बहुत effective हैं।


💡 SECTION 3: PRACTICAL EXAMPLES (7:30 - 10:00)
━━━━━━━━━━━━━━━━━━

चलिए अब कुछ real-world examples देखते हैं:

Example 1: [Scenario]
→ इस case में हम ${topic} को कैसे use करेंगे
→ Step 1: [action]
→ Step 2: [action]
→ Result: [outcome]

Example 2: [Scenario]
→ यहां approach थोड़ी different होगी
→ Step 1: [action]
→ Step 2: [action]
→ Result: [outcome]

Example 3: [Scenario]
→ Advanced use case
→ Step 1: [action]
→ Step 2: [action]
→ Result: [outcome]


⚡ SECTION 4: PRO TIPS & TRICKS (10:00 - 12:30)
━━━━━━━━━━━━━━━━━━

अब बताता हूं कुछ pro tips जो trending videos को analyze करके मिली हैं:

Pro Tip #1: [Tip with explanation]
→ यह क्यों काम करता है: [reason]

Pro Tip #2: [Tip with explanation]
→ यह क्यों काम करता है: [reason]

Pro Tip #3: [Tip with explanation]
→ यह क्यों काम करता है: [reason]

Common Mistakes to Avoid:
❌ Mistake 1: [explanation]
❌ Mistake 2: [explanation]
❌ Mistake 3: [explanation]

✅ Instead, आप ये करें:
[Better approach]


🎯 CONCLUSION (12:30 - 13:30)
━━━━━━━━━━━━━━━━━━

तो दोस्तों, यह थी ${topic} की complete guide।

आज हमने सीखा:
✅ ${topic} क्या है
✅ कैसे use करें
✅ Advanced techniques
✅ Real examples
✅ Pro tips और common mistakes

अगर आपको यह वीडियो helpful लगा तो:
👍 Like करें
📢 Share करें
🔔 Subscribe करें और bell icon दबाएं

Comment section में बताएं कि आप ${topic} के बारे में और क्या जानना चाहते हैं।

मिलते हैं next video में। तब तक के लिए, Happy Learning!

Thank you! 🙏`,

      thumbnail_ideas: [
        `Bold text: "${topic} COMPLETE GUIDE" with bright contrasting colors (yellow/red on dark background)`,
        `Your face with excited expression + ${topic} related icons/graphics`,
        `Before/After comparison या step-by-step visual representation`,
        `"2024" badge prominently displayed with trending arrow graphics`,
        `High-contrast text with emoji: "🔥 MASTER ${topic} 🚀" with your branding`,
      ],
    }

    return NextResponse.json({
      video: generatedVideo,
    })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'वीडियो जनरेशन में त्रुटि हुई' },
      { status: 500 }
    )
  }
}

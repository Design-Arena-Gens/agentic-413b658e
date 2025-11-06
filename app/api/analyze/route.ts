import { NextResponse } from 'next/server'

interface VideoResult {
  title: string
  views: string
  thumbnail: string
  channelTitle: string
}

export async function POST(request: Request) {
  try {
    const { topic } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'टॉपिक आवश्यक है' },
        { status: 400 }
      )
    }

    // Simulate YouTube API search with mock data
    // In production, you would use the actual YouTube Data API
    const mockVideos: VideoResult[] = [
      {
        title: `Top ${topic} Tutorial 2024 | Complete Guide`,
        views: '1.2M',
        thumbnail: `https://picsum.photos/seed/${topic}1/320/180`,
        channelTitle: 'Tech Master',
      },
      {
        title: `${topic} Explained in Hindi | Best Tips & Tricks`,
        views: '856K',
        thumbnail: `https://picsum.photos/seed/${topic}2/320/180`,
        channelTitle: 'Learning Hub',
      },
      {
        title: `How to Master ${topic} in 2024 | Step by Step`,
        views: '654K',
        thumbnail: `https://picsum.photos/seed/${topic}3/320/180`,
        channelTitle: 'Pro Academy',
      },
      {
        title: `${topic} for Beginners | Complete Course`,
        views: '543K',
        thumbnail: `https://picsum.photos/seed/${topic}4/320/180`,
        channelTitle: 'Easy Learn',
      },
      {
        title: `Advanced ${topic} Techniques | Expert Guide`,
        views: '432K',
        thumbnail: `https://picsum.photos/seed/${topic}5/320/180`,
        channelTitle: 'Expert Zone',
      },
      {
        title: `${topic} Tips You Must Know | Professional Tips`,
        views: '321K',
        thumbnail: `https://picsum.photos/seed/${topic}6/320/180`,
        channelTitle: 'Pro Tips Daily',
      },
    ]

    return NextResponse.json({
      trendingVideos: mockVideos,
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'विश्लेषण में त्रुटि हुई' },
      { status: 500 }
    )
  }
}

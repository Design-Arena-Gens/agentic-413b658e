'use client'

import { useState } from 'react'

interface VideoAnalysis {
  title: string
  views: string
  thumbnail: string
  channelTitle: string
}

interface GeneratedVideo {
  title: string
  description: string
  tags: string[]
  script: string
  thumbnail_ideas: string[]
}

export default function Home() {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [trendingVideos, setTrendingVideos] = useState<VideoAnalysis[]>([])
  const [generatedVideo, setGeneratedVideo] = useState<GeneratedVideo | null>(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!topic.trim()) {
      setError('कृपया एक टॉपिक दर्ज करें')
      return
    }

    setLoading(true)
    setAnalyzing(true)
    setError('')
    setTrendingVideos([])
    setGeneratedVideo(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      })

      if (!response.ok) {
        throw new Error('विश्लेषण में विफल')
      }

      const data = await response.json()
      setTrendingVideos(data.trendingVideos)
      setAnalyzing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'कुछ गलत हो गया')
      setAnalyzing(false)
      setLoading(false)
    }
  }

  const handleGenerate = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, trendingVideos }),
      })

      if (!response.ok) {
        throw new Error('वीडियो जनरेशन में विफल')
      }

      const data = await response.json()
      setGeneratedVideo(data.video)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'कुछ गलत हो गया')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🎬 YouTube Video Agent
          </h1>
          <p className="text-center text-gray-600 mb-8">
            ट्रेंडिंग वीडियो का विश्लेषण करें और AI से नया वीडियो बनाएं
          </p>

          <div className="mb-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="टॉपिक दर्ज करें (उदाहरण: AI Tutorial, Cooking Recipe)"
                className="flex-1 px-6 py-4 border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 text-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
              />
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? '🔍 विश्लेषण...' : '🚀 शुरू करें'}
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl">
              {error}
            </div>
          )}

          {trendingVideos.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                📊 ट्रेंडिंग वीडियो विश्लेषण
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {trendingVideos.map((video, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-40 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-xs text-gray-600">{video.channelTitle}</p>
                    <p className="text-xs text-purple-600 font-semibold">
                      👁️ {video.views} views
                    </p>
                  </div>
                ))}
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {loading ? '✨ वीडियो बना रहे हैं...' : '✨ AI से वीडियो बनाएं'}
              </button>
            </div>
          )}

          {generatedVideo && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                🎥 आपका नया वीडियो तैयार है!
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-purple-700">📝 शीर्षक:</h3>
                  <p className="bg-white p-3 rounded-lg">{generatedVideo.title}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-purple-700">📄 विवरण:</h3>
                  <p className="bg-white p-3 rounded-lg whitespace-pre-wrap">{generatedVideo.description}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-purple-700">🏷️ टैग:</h3>
                  <div className="flex flex-wrap gap-2">
                    {generatedVideo.tags.map((tag, idx) => (
                      <span key={idx} className="bg-purple-200 px-3 py-1 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-purple-700">🎬 वीडियो स्क्रिप्ट:</h3>
                  <div className="bg-white p-4 rounded-lg max-h-96 overflow-y-auto whitespace-pre-wrap">
                    {generatedVideo.script}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-purple-700">🖼️ थंबनेल आइडियाज:</h3>
                  <ul className="bg-white p-4 rounded-lg list-disc list-inside space-y-2">
                    {generatedVideo.thumbnail_ideas.map((idea, idx) => (
                      <li key={idx}>{idea}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-white text-sm">
          <p>💡 यह एजेंट ट्रेंडिंग वीडियो को analyze करके आपके लिए unique content बनाता है</p>
        </div>
      </div>
    </main>
  )
}

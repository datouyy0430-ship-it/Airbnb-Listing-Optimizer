import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // TODO: 从环境变量获取 OpenAI API Key
    const apiKey = process.env.OPENAI_API_KEY || ''

    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API Key not configured' },
        { status: 500 }
      )
    }

    // 构建提示词
    const prompt = `
You are an Airbnb listing optimization expert. Generate optimized titles, descriptions, keywords, and pricing advice based on the following property information:

Property Details:
- Location: ${body.location || 'Not specified'}
- Property Type: ${body.propertyType || 'Not specified'}
- Bedrooms: ${body.bedrooms || 0}
- Beds: ${body.beds || 0}
- Bathrooms: ${body.bathrooms || 0}
- Max Guests: ${body.maxGuests || 0}
- Current Price: ${body.currency || '$'}${body.currentPrice || 0}
- Amenities: ${body.amenities?.join(', ') || 'None'}
- Highlights: ${body.highlights || 'None'}

Requirements:
1. Generate 3 optimized titles (25-50 characters each, avoid "!", "Best", "#" marketing words)
2. Generate 3 descriptions (200-300 words each) with different styles:
   - Family-friendly
   - Romantic for couples
   - Business traveler focused
3. Provide 10-15 SEO keywords (categorized: location, amenities, target audience)
4. Give pricing advice based on location, property type, and amenities

Return the result in this exact JSON format:
{
  "titles": ["title1", "title2", "title3"],
  "descriptions": {
    "family": "...",
    "couples": "...",
    "business": "..."
  },
  "keywords": {
    "mustAdd": ["keyword1", "keyword2"],
    "optional": ["keyword3", "keyword4"]
  },
  "pricingAdvice": {
    "suggestedRange": [minPrice, maxPrice],
    "currentRating": "low|reasonable|high",
    "adjustmentAdvice": "..."
  }
}

Respond ONLY with valid JSON, no additional text.
    `.trim()

    // 调用 OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that always responds with valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('OpenAI API error:', errorData)
      return NextResponse.json(
        { error: 'Failed to generate optimization' },
        { status: 500 }
      )
    }

    const data = await response.json()
    const result = JSON.parse(data.choices[0].message.content)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Optimization error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

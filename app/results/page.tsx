'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Copy, Star, CheckCircle2 } from 'lucide-react'

type OptimizationResult = {
  titles: string[]
  descriptions: {
    family: string
    couples: string
    business: string
  }
  keywords: {
    mustAdd: string[]
    optional: string[]
  }
  pricingAdvice: {
    suggestedRange: [number, number]
    currentRating: string
    adjustmentAdvice: string
  }
}

type PropertyInfo = {
  location: string
  propertyType: string
  bedrooms: string
  beds: string
  bathrooms: string
  maxGuests: string
  currentPrice: string
  currency: string
  amenities: string[]
  highlights: string
}

export default function ResultsPage() {
  const router = useRouter()
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [result, setResult] = useState<OptimizationResult | null>(null)
  const [propertyInfo, setPropertyInfo] = useState<PropertyInfo | null>(null)
  const [activeTab, setActiveTab] = useState<'family' | 'couples' | 'business'>('family')

  useEffect(() => {
    // Load data from sessionStorage
    const resultData = sessionStorage.getItem('optimizationResult')
    const propertyData = sessionStorage.getItem('propertyInfo')

    if (resultData) {
      setResult(JSON.parse(resultData))
    }

    if (propertyData) {
      setPropertyInfo(JSON.parse(propertyData))
    }

    // Redirect if no data
    if (!resultData || !propertyData) {
      router.push('/')
    }
  }, [router])

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  if (!result || !propertyInfo) {
    return <div className="min-h-screen flex items-center justify-center">加载中...</div>
  }

  const getCurrentPrice = () => {
    return `${propertyInfo.currency || '$'}${propertyInfo.currentPrice}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🎉 优化结果
          </h1>
          <p className="text-gray-600">
            点击"重新生成"调整输入，或直接复制使用
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Original Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-600" />
                原始信息
              </h2>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium">位置：</span>
                  <span className="text-gray-600"> {propertyInfo.location || '未填写'}</span>
                </div>
                <div>
                  <span className="font-medium">房型：</span>
                  <span className="text-gray-600"> {propertyInfo.propertyType || '未填写'}</span>
                </div>
                <div>
                  <span className="font-medium">卧室：</span>
                  <span className="text-gray-600"> {propertyInfo.bedrooms || '0'}</span>
                </div>
                <div>
                  <span className="font-medium">价格：</span>
                  <span className="text-gray-600"> {getCurrentPrice()}/晚</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => router.push('/')}
              >
                重新生成
              </Button>
            </div>
          </div>

          {/* Right: Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Titles */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                📝 标题优化方案
              </h2>
              <div className="space-y-3">
                {result.titles?.map((title, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center">
                        {Array(3).fill(0).map((_, j) => (
                          <Star key={j} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-900 mt-1">{title}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopy(title, `title-${i}`)}
                    >
                      {copiedId === `title-${i}` ? '已复制!' : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Descriptions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                📄 描述生成
              </h2>
              
              {/* Tab Switcher */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setActiveTab('family')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    activeTab === 'family'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  家庭友好型
                </button>
                <button
                  onClick={() => setActiveTab('couples')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    activeTab === 'couples'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  情侣浪漫型
                </button>
                <button
                  onClick={() => setActiveTab('business')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    activeTab === 'business'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  商务差旅型
                </button>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-900 leading-relaxed">
                  {result.descriptions?.[activeTab] || '暂无描述'}
                </p>
              </div>

              <Button
                size="sm"
                variant="outline"
                className="w-full mt-4"
                onClick={() => handleCopy(result.descriptions?.[activeTab] || '', 'description')}
              >
                {copiedId === 'description' ? '已复制!' : '复制描述'}
              </Button>
            </div>

            {/* Keywords */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                🔑 关键词建议
              </h2>

              <div className="mb-4">
                <h3 className="text-sm font-medium text-red-600 mb-2">
                  必须添加到描述中：
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.keywords?.mustAdd?.map((keyword, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-sm font-medium text-blue-600 mb-2">
                  可选补充关键词：
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.keywords?.optional?.map((keyword, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                size="sm"
                variant="outline"
                className="w-full"
                onClick={() => handleCopy(
                  [...(result.keywords?.mustAdd || []), ...(result.keywords?.optional || [])].join(', '),
                  'keywords'
                )}
              >
                {copiedId === 'keywords' ? '已复制!' : '复制所有关键词'}
              </Button>
            </div>

            {/* Pricing Advice */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                💰 定价建议
              </h2>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">建议价格区间：</span>
                  <span className="text-lg font-bold text-green-700">
                    {result.pricingAdvice?.suggestedRange 
                      ? `${propertyInfo.currency || '$'}${result.pricingAdvice.suggestedRange[0]} - ${propertyInfo.currency || '$'}${result.pricingAdvice.suggestedRange[1]}`
                      : '暂无建议'
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600">当前价格评级：</span>
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                    result.pricingAdvice?.currentRating === 'reasonable' ? 'bg-green-100 text-green-600' :
                    result.pricingAdvice?.currentRating === 'low' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {result.pricingAdvice?.currentRating === 'reasonable' ? '合理' :
                     result.pricingAdvice?.currentRating === 'low' ? '偏低' :
                     result.pricingAdvice?.currentRating === 'high' ? '偏高' : '未知'}
                  </span>
                </div>
                <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                  💡 {result.pricingAdvice?.adjustmentAdvice || '暂无建议'}
                </p>
              </div>
            </div>

            {/* Upgrade CTA */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-6 text-white text-center">
              <h3 className="text-xl font-bold mb-2">
                解锁无限生成
              </h3>
              <p className="text-blue-100 mb-4">
                单次付费仅需 $4.99，月度会员 $19.99 无限使用
              </p>
              <Button
                size="lg"
                className="w-full bg-white text-blue-600 hover:bg-gray-50"
              >
                立即解锁
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

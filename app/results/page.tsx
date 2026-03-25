'use client'

import { Button } from '@/components/ui/button'
import { Copy, Star, CheckCircle2 } from 'lucide-react'

export default function ResultsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const titles = [
    { id: 1, text: 'Modern 2BR Apt in Downtown Bangkok near BTS', rating: 3 },
    { id: 2, text: 'Cozy Bangkok Apartment with Netflix & Fast WiFi', rating: 3 },
    { id: 3, text: 'Sukhumvit 2-Bedroom Apartment, Perfect for Families', rating: 2 },
  ]

  const keywords = {
    mustAdd: ['Downtown Bangkok', 'Fast WiFi', 'Netflix'],
    optional: ['Near BTS', 'Family-friendly', 'Air conditioning'],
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
                  <span className="text-gray-600"> Bangkok, Thailand</span>
                </div>
                <div>
                  <span className="font-medium">房型：</span>
                  <span className="text-gray-600"> 整套公寓</span>
                </div>
                <div>
                  <span className="font-medium">卧室：</span>
                  <span className="text-gray-600"> 2</span>
                </div>
                <div>
                  <span className="font-medium">价格：</span>
                  <span className="text-gray-600"> $50/晚</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => window.location.href = '/'}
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
                {titles.map((title) => (
                  <div key={title.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center">
                        {Array(title.rating).fill(0).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-900 mt-1">{title.text}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopy(title.text, `title-${title.id}`)}
                    >
                      {copiedId === `title-${title.id}` ? '已复制!' : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                ))}
              </div>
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
                  {keywords.mustAdd.map((keyword, i) => (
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
                  {keywords.optional.map((keyword, i) => (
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
                  [...keywords.mustAdd, ...keywords.optional].join(', '),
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
                  <span className="text-lg font-bold text-green-700">$45 - $65</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600">当前价格评级：</span>
                  <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
                    合理
                  </span>
                </div>
                <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                  💡 您的当前价格 $50 在合理范围内，与周边房源相比具有竞争力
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

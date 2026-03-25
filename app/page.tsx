'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Building2, Wifi, Tv, Car, Dumbbell } from 'lucide-react'

export default function Home() {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // TODO: 集成 OpenAI API
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Airbnb 房源优化工具
          </h1>
          <p className="text-lg text-gray-600">
            AI 一键生成优化的标题、描述、关键词和定价建议
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                位置 *
              </label>
              <input
                type="text"
                placeholder="例如: Bangkok, Thailand"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                房型 *
              </label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>整套公寓</option>
                <option>独立房间</option>
                <option>合住房间</option>
                <option>整套房屋</option>
                <option>特色房源</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                卧室数 *
              </label>
              <input
                type="number"
                min="1"
                max="10"
                placeholder="1-10"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Beds */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                床位数 *
              </label>
              <input
                type="number"
                min="1"
                max="20"
                placeholder="1-20"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Bathrooms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                卫浴数 *
              </label>
              <input
                type="number"
                min="1"
                max="5"
                placeholder="1-5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Max Guests */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                最大入住人数 *
              </label>
              <input
                type="number"
                min="1"
                max="16"
                placeholder="1-16"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                当前价格 *
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="50"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
            </div>

            {/* Highlights */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                房源亮点 (可选)
              </label>
              <input
                type="text"
                placeholder="例如: 市中心, 海景, 步行到地铁"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Amenities */}
          <div className="mt-8">
            <label className="block text-sm font-medium text-gray-700 mb-4">
              周边设施 (多选)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['WiFi', '空调', '电视', 'Netflix', '洗衣机', '烘干机', '免费停车位', '游泳池', '健身房', '书桌', '完整厨房', '阳台'].map((amenity) => (
                <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700"
            >
              {loading ? '生成中...' : '开始优化'}
            </Button>
          </div>

          {/* Free Limit Notice */}
          <div className="mt-4 text-center text-sm text-gray-500">
            免费用户可使用 1 次，解锁无限生成仅需 $4.99
          </div>
        </form>
      </div>
    </div>
  )
}

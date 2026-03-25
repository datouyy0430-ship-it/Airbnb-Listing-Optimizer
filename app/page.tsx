'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Building2 } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    location: '',
    propertyType: '整套公寓',
    bedrooms: '',
    beds: '',
    bathrooms: '',
    maxGuests: '',
    currentPrice: '',
    currency: 'USD',
    highlights: '',
    amenities: [] as string[],
  })

  const handleAmenityChange = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Simple validation
    if (!formData.location || !formData.bedrooms || !formData.currentPrice) {
      alert('请填写所有必填项')
      return
    }

    setLoading(true)

    try {
      // Call API
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        alert(errorData.error || '生成失败，请重试')
        setLoading(false)
        return
      }

      const result = await response.json()

      // Store result and navigate to results page
      sessionStorage.setItem('optimizationResult', JSON.stringify(result))
      sessionStorage.setItem('propertyInfo', JSON.stringify(formData))

      router.push('/results')
    } catch (error) {
      console.error('Error:', error)
      alert('网络错误，请重试后')
    } finally {
      setLoading(false)
    }
  }

  const amenities = ['WiFi', '空调', '电视', 'Netflix', '洗衣机', '烘干机', '免费停车位', '游泳池', '健身房', '书桌', '完整厨房', '阳台']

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
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="例如: Bangkok, Thailand"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                房型 *
              </label>
              <select
                value={formData.propertyType}
                onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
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
                value={formData.bedrooms}
                onChange={(e) => setFormData({...formData, bedrooms: e.target.value})}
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
                value={formData.beds}
                onChange={(e) => setFormData({...formData, beds: e.target.value})}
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
                value={formData.bathrooms}
                onChange={(e) => setFormData({...formData, bathrooms: e.target.value})}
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
                value={formData.maxGuests}
                onChange={(e) => setFormData({...formData, maxGuests: e.target.value})}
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
                  value={formData.currentPrice}
                  onChange={(e) => setFormData({...formData, currentPrice: e.target.value})}
                  placeholder="50"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({...formData, currency: e.target.value})}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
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
                value={formData.highlights}
                onChange={(e) => setFormData({...formData, highlights: e.target.value})}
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
              {amenities.map((amenity) => (
                <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handle(amenityChange(amenity))}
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

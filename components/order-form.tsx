"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShoppingCart, Phone, User, Package, MapPin, Home } from "lucide-react"
import Image from "next/image"
import type { FishProduct } from "@/lib/fish-products"

interface OrderFormProps {
  product: FishProduct
}

export function OrderForm({ product }: OrderFormProps) {
  const [quantity, setQuantity] = useState(0)
  const [stockWarning, setStockWarning] = useState<string | null>(null)

  const getDeliveryPrice = (qty: number) => {
    if (qty >= 10) return 0 // مجاني
    if (qty >= 5) return 1 // 1 ريال
    return 2 // 2 ريال
  }

  const deliveryPrice = getDeliveryPrice(quantity)
  const totalPrice = Number.parseInt(product.price) * quantity + deliveryPrice
  const stock = (product as any).stock ?? Infinity

  // validate quantity vs stock
  React.useEffect(() => {
    if (quantity > stock) {
      setStockWarning('المخزون انتهى')
    } else {
      setStockWarning(null)
    }
  }, [quantity, stock])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      product: product.name,
      name: formData.get("name"),
      phone: formData.get("phone"),
      quantity,
      houseNumber: formData.get("houseNumber"),
      location: formData.get("location"),
      deliveryPrice,
      totalPrice,
    }
    console.log("[v0] Order data:", data)
    alert("تم إرسال طلبك بنجاح! سنتواصل معك قريباً")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* صور المنتج */}
      <div className="space-y-4">
        {/* الصورة الرئيسية */}
        <div className="relative w-full h-64 sm:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
          <Image
            src={(product as any).image_urls?.[0] || (product as any).image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        {/* الصور الإضافية */}
        {(product as any).image_urls && (product as any).image_urls.length > 1 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {(product as any).image_urls.map((img: string, idx: number) => (
              <div key={idx} className="relative h-20 rounded-lg overflow-hidden bg-gray-200 cursor-pointer hover:opacity-80 transition-opacity">
                <Image src={img} alt={`صورة ${idx + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground mb-2">{product.name}</h2>
          <p className="text-sm text-muted-foreground font-mono mb-3">{product.nameEn}</p>
          <p className="text-muted-foreground mb-3">{product.description}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-primary">{product.price}</span>
            <span className="text-lg text-muted-foreground">ريال</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-semibold flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              الاسم الكامل
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="أدخل اسمك الكامل"
              required
              className="glass-card border-0 h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base font-semibold flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              رقم الهاتف العماني
            </Label>
            <div className="flex items-center gap-2" dir="rtl">
              <span className="glass-card border-0 h-12 px-4 flex items-center justify-center text-base font-semibold text-muted-foreground rounded-lg">
                +968
              </span>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="9X XXX XXX"
                pattern="[0-9]{8}"
                required
                className="glass-card border-0 h-12 text-base flex-1"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity" className="text-base font-semibold flex items-center gap-2">
            <Package className="h-4 w-4 text-primary" />
            الكمية
          </Label>
          <div className="flex items-center gap-3">
            <Input
              id="quantity"
              name="quantity"
              type="number"
              min="0"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(Number.parseInt(e.target.value) || 0)}
              required
              className="glass-card border-0 h-12 text-base w-32"
            />
          </div>
          <div className="text-sm text-muted-foreground mt-3 space-y-2">
            <p className="font-semibold">💡 سعر التوصيل:</p>
            <ul className="mr-4 space-y-1.5">
              <li className={quantity >= 10 ? "text-green-600 font-semibold" : ""}>• 10 كجم أو أكثر: مجاني</li>
              <li className={quantity >= 5 && quantity < 10 ? "text-blue-600 font-semibold" : ""}>
                • من 5 إلى 10 كجم: 1 ريال
              </li>
              <li className={quantity < 5 ? "text-orange-600 font-semibold" : ""}>• أقل من 5 كجم: 2 ريال</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="houseNumber" className="text-base font-semibold flex items-center gap-2">
              <Home className="h-4 w-4 text-primary" />
              رقم البيت
            </Label>
            <Input
              id="houseNumber"
              name="houseNumber"
              placeholder="أدخل رقم البيت"
              required
              className="glass-card border-0 h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-base font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              المنطقة
            </Label>
            <Input
              id="location"
              name="location"
              placeholder="مثال: السيب، الخوض، مطرح"
              required
              className="glass-card border-0 h-12 text-base"
            />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3 bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
          <div className="flex justify-between text-base">
            <span className="text-muted-foreground">سعر المنتج ({quantity} kg)</span>
            <span className="font-semibold">{(Number.parseInt(product.price) * quantity).toFixed(2)} ريال</span>
          </div>
          <div className="flex justify-between text-base">
            <span className="text-muted-foreground">رسوم التوصيل</span>
            <span className={`font-semibold ${deliveryPrice === 0 ? "text-green-600" : ""}`}>
              {deliveryPrice === 0 ? "مجاني 🎉" : `${deliveryPrice} ريال`}
            </span>
          </div>
          <div className="border-t border-border/50 pt-3 flex justify-between text-xl">
            <span className="font-bold">الإجمالي</span>
            <span className="font-bold text-primary">{totalPrice.toFixed(2)} ريال</span>
          </div>
        </div>
        {stockWarning && (
          <div className="text-sm text-red-600 font-semibold">{stockWarning}</div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={!!stockWarning}
          className="w-full h-14 text-lg font-bold bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-xl hover:shadow-2xl transition-all disabled:opacity-50"
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          تأكيد الطلب
        </Button>
      </div>
    </form>
  )
}

'use client';

import { ShoppingBag, Search, Heart, ArrowRight, Star, TrendingUp, Sparkles, Play, Users, Package, Award, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full border-b bg-gradient-to-r from-[#302F38] to-[#2F3A6E] backdrop-blur"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white">
              Fashion Ville
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-sm font-medium text-white hover:text-[#ABC4E6] transition-colors">
                Home
              </Link>
              <Link href="/new-arrivals" className="text-sm font-medium text-white hover:text-[#ABC4E6] transition-colors">
                New Arrival
              </Link>
              <Link href="/shop" className="text-sm font-medium text-white hover:text-[#ABC4E6] transition-colors">
                Shop
              </Link>
              <Link href="/contact" className="text-sm font-medium text-white hover:text-[#ABC4E6] transition-colors">
                Contact
              </Link>
              <Link href="/about" className="text-sm font-medium text-white hover:text-[#ABC4E6] transition-colors">
                About Us
              </Link>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-[#ABC4E6]">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-[#ABC4E6]">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-[#ABC4E6] relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-[#7174B9] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </Button>
              <Button size="sm" className="hidden md:flex bg-white text-[#2F3A6E] hover:bg-[#ABC4E6]">Sign In</Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section - Creative Design */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#7174B9]/20 via-[#ABC4E6]/30 to-[#C0CDEC]/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              className="space-y-6 lg:space-y-8 z-10"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-[#302F38]"
              >
                Elevate Your Style With{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#2F3A6E] via-[#7174B9] to-[#ABC4E6] bg-clip-text text-transparent">
                    Bold Fashion
                  </span>
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="absolute bottom-2 left-0 h-3 bg-[#ABC4E6]/30 -z-0"
                  />
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-[#2F3A6E]/80 max-w-lg leading-relaxed"
              >
                Discover the latest trends and timeless pieces that define your unique style.
                From casual elegance to bold statements, find your perfect look.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <Button size="lg" className="gap-2 bg-[#2F3A6E] hover:bg-[#302F38] text-white shadow-lg shadow-[#2F3A6E]/20">
                  Explore Collections
                  <ArrowRight className="h-4 w-4" />
                </Button>
                
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-6 pt-4"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7174B9] to-[#ABC4E6] border-2 border-white shadow-md"
                    />
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 }}
                    className="w-10 h-10 rounded-full bg-white border-2 border-[#ABC4E6] flex items-center justify-center shadow-md"
                  >
                    <span className="text-xs font-semibold text-[#2F3A6E]">+9K</span>
                  </motion.div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#302F38]">10,000+ Happy Customers</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-xs text-[#2F3A6E]/70 ml-1">4.9/5.0</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Creative Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[500px] lg:h-[600px]"
            >
              {/* Main Large Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute top-0 right-0 w-[60%] h-[70%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop"
                    alt="Fashion Model"
                    fill
                    sizes="(max-width: 768px) 50vw, 30vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2F3A6E]/30 to-transparent" />
                </div>
              </motion.div>

              {/* Secondary Image - Top Left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute top-12 left-0 w-[45%] h-[45%] rounded-2xl overflow-hidden shadow-xl border-4 border-white z-10"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop"
                    alt="Fashion Accessories"
                    fill
                    sizes="(max-width: 768px) 40vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[#7174B9]/10" />
                </div>
              </motion.div>

              {/* Tertiary Image - Bottom Left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-0 left-12 w-[50%] h-[40%] rounded-2xl overflow-hidden shadow-xl border-4 border-white z-30"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=400&fit=crop"
                    alt="Fashion Style"
                    fill
                    sizes="(max-width: 768px) 45vw, 28vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ABC4E6]/20 to-transparent" />
                </div>
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="absolute bottom-20 right-4 bg-white p-4 rounded-2xl shadow-lg z-40 border border-[#ABC4E6]/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#7174B9] to-[#ABC4E6] rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#302F38]">50% OFF</p>
                    <p className="text-xs text-[#2F3A6E]/70">Winter Sale</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Circle */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute -top-20 -right-20 w-64 h-64 bg-[#7174B9] rounded-full blur-3xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="py-12 md:py-16 bg-white border-y border-[#ABC4E6]/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {[
              { value: "10K+", label: "Happy Customers", color: "#7174B9", icon: Users },
              { value: "500+", label: "Products", color: "#ABC4E6", icon: Package },
              { value: "50+", label: "Brands", color: "#2F3A6E", icon: Award },
              { value: "24/7", label: "Support", color: "#C0CDEC", icon: Headphones }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
              <motion.div
                key={index}
                variants={scaleIn}
                className="text-center group"
              >
                <div
                  className="w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-6"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <IconComponent
                    className="h-7 w-7 group-hover:scale-125 transition-transform"
                    style={{ color: stat.color }}
                  />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </h3>
                <p className="text-sm text-[#2F3A6E]/70">{stat.label}</p>
              </motion.div>
            );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#302F38] via-[#2F3A6E] to-[#302F38] relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7174B9]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#ABC4E6]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Featured Collections</h2>
            <p className="text-[#ABC4E6]/90 max-w-2xl mx-auto">
              Discover our curated selection of the season's must-have pieces
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                title: "Winter Essentials",
                subtitle: "Keep it casual",
                image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&h=700&fit=crop",
                gradient: "from-[#302F38]/60 to-[#2F3A6E]/70",
                badge: "NEW",
                badgeBg: "bg-[#7174B9]",
                border: "border-[#7174B9]"
              },
              {
                title: "Bold Fashion",
                subtitle: "Layers on Layers",
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&h=700&fit=crop",
                gradient: "from-[#2F3A6E]/50 to-[#7174B9]/60",
                badge: "TRENDING",
                badgeBg: "bg-[#ABC4E6]",
                border: "border-[#ABC4E6]"
              },
              {
                title: "Spring Collection",
                subtitle: "Fresh & Vibrant",
                image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=700&fit=crop",
                gradient: "from-[#302F38]/70 to-[#ABC4E6]/50",
                badge: "HOT",
                badgeBg: "bg-gradient-to-r from-[#7174B9] to-[#ABC4E6]",
                border: "border-[#C0CDEC]"
              }
            ].map((collection, index) => (
              <motion.div key={index} variants={scaleIn}>
                <Card className={`group overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-500 border-2 ${collection.border} hover:border-[#7174B9] p-0`}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={collection.image}
                      alt={collection.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${collection.gradient} via-black/20 to-transparent`} />

                    {/* Badge */}
                    <div className={`absolute top-4 right-4 ${collection.badgeBg} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg`}>
                      {collection.badge}
                    </div>

                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      className="absolute bottom-0 left-0 right-0 p-6 text-white"
                    >
                      <p className="text-sm font-medium mb-1 text-white/90">{collection.subtitle}</p>
                      <h3 className="text-2xl font-bold mb-4">{collection.title}</h3>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="gap-2 bg-white text-[#2F3A6E] hover:bg-[#ABC4E6] hover:text-white transition-colors"
                      >
                        Explore
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        {/* Colorful Geometric Shapes */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-[#7174B9] opacity-10 rounded-3xl rotate-12" />
        <div className="absolute bottom-32 left-20 w-40 h-40 bg-[#ABC4E6] opacity-10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-[#C0CDEC] opacity-15 rounded-2xl -rotate-45" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-4"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#7174B9] to-[#ABC4E6] rounded-full" />
                <h2 className="text-3xl md:text-4xl font-bold text-[#302F38]">Trending Now</h2>
              </div>
              <p className="text-[#2F3A6E]/70">
                Shop the latest fashion trends
              </p>
            </div>
            <Button className="bg-gradient-to-r from-[#7174B9] to-[#ABC4E6] hover:from-[#2F3A6E] hover:to-[#7174B9] text-white w-fit shadow-lg">
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {[
              {
                name: "Classic White Sneakers",
                price: 8900,
                image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
                badge: "New",
                badgeColor: "bg-[#7174B9]"
              },
              {
                name: "Leather Crossbody Bag",
                price: 1290,
                image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
                badge: "Popular",
                badgeColor: "bg-[#2F3A6E]"
              },
              {
                name: "Vintage Denim Jacket",
                price: 1590,
                image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
                badge: null,
                badgeColor: ""
              },
              {
                name: "Minimalist Watch",
                price: 1909,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
                badge: "Sale",
                badgeColor: "bg-red-500"
              },
              {
                name: "Casual Summer Dress",
                price: 7900,
                image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop",
                badge: "New",
                badgeColor: "bg-[#7174B9]"
              },
              {
                name: "Designer Sunglasses",
                price: 1490,
                image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop",
                badge: null,
                badgeColor: ""
              },
              {
                name: "Leather Ankle Boots",
                price: 1890,
                image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop",
                badge: "Popular",
                badgeColor: "bg-[#2F3A6E]"
              },
              {
                name: "Wool Scarf",
                price: 4500,
                image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500&h=500&fit=crop",
                badge: "Sale",
                badgeColor: "bg-red-500"
              },
              {
                name: "Canvas Tote Bag",
                price: 3900,
                image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop",
                badge: null,
                badgeColor: ""
              },
              {
                name: "Statement Earrings",
                price: 6500,
                image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop",
                badge: "New",
                badgeColor: "bg-[#7174B9]"
              },
              {
                name: "Silk Blouse",
                price: 9500,
                image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&h=500&fit=crop",
                badge: null,
                badgeColor: ""
              },
              {
                name: "Leather Belt",
                price: 5500,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
                badge: "Popular",
                badgeColor: "bg-[#2F3A6E]"
              }
            ].map((product, index) => {
              const cardStyles = [
                { bg: 'bg-[#302F38]', text: 'text-white', border: 'border-[#7174B9]' },
                { bg: 'bg-[#2F3A6E]', text: 'text-white', border: 'border-[#ABC4E6]' },
                { bg: 'bg-white', text: 'text-[#302F38]', border: 'border-[#7174B9]' },
                { bg: 'bg-[#302F38]', text: 'text-white', border: 'border-[#C0CDEC]' },
                { bg: 'bg-[#2F3A6E]', text: 'text-white', border: 'border-[#7174B9]' },
                { bg: 'bg-white', text: 'text-[#302F38]', border: 'border-[#ABC4E6]' },
                { bg: 'bg-[#302F38]', text: 'text-white', border: 'border-[#ABC4E6]' },
                { bg: 'bg-[#2F3A6E]', text: 'text-white', border: 'border-[#C0CDEC]' },
                { bg: 'bg-white', text: 'text-[#302F38]', border: 'border-[#2F3A6E]' },
                { bg: 'bg-[#302F38]', text: 'text-white', border: 'border-[#7174B9]' },
                { bg: 'bg-[#2F3A6E]', text: 'text-white', border: 'border-[#ABC4E6]' },
                { bg: 'bg-white', text: 'text-[#302F38]', border: 'border-[#7174B9]' }
              ];
              const style = cardStyles[index];
              return (
              <motion.div key={index} variants={scaleIn}>
                <Card className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 ${style.bg} p-0`}>
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                      {product.badge && (
                        <div className={`absolute top-3 left-3 ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md`}>
                          {product.badge}
                        </div>
                      )}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-t from-[#2F3A6E]/60 via-transparent to-transparent flex items-end justify-center pb-4"
                      >
                        <Button
                          size="sm"
                          className="gap-2 bg-white text-[#2F3A6E] hover:bg-[#ABC4E6] hover:text-white shadow-lg"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          Add to Cart
                        </Button>
                      </motion.div>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-[#ABC4E6] border border-[#ABC4E6]/30"
                      >
                        <Heart className="h-4 w-4 text-[#2F3A6E]" />
                      </Button>
                  </div>
                  <div className={`p-3 md:p-4 ${style.bg}`}>
                    <h3 className={`font-semibold mb-2 ${style.text} text-sm md:text-base`}>{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className={`text-lg font-bold ${style.text}`}>₦{product.price}</span>
                      <div className="flex items-center gap-1 text-xs">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className={`font-medium ${style.text}`}>4.8</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#7174B9]/5 via-white to-[#C0CDEC]/20 relative">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-4 border-[#ABC4E6]/30 rounded-full" />
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-[#7174B9]/10 rounded-lg rotate-45" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#302F38]">What Our Customers Say</h2>
            <p className="text-[#2F3A6E]/70 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Fashion Ville
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6 md:gap-8"
          >
            {[
              {
                name: "Sarah Johnson",
                role: "Fashion Enthusiast",
                content: "Fashion Ville's styles are fresh, bold, and exactly what I needed to upgrade my wardrobe. Loved the quality and vibe!",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Professional Stylist",
                content: "The quality is outstanding and the designs are unique. I always find something special for my clients here.",
                rating: 5
              },
              {
                name: "Emma Davis",
                role: "Lifestyle Blogger",
                content: "Amazing customer service and beautiful pieces. Fashion Ville has become my go-to destination for trendy fashion.",
                rating: 5
              }
            ].map((testimonial, index) => {
              const cardStyles = [
                {
                  bg: 'bg-gradient-to-br from-[#302F38] to-[#2F3A6E]',
                  text: 'text-white',
                  subtext: 'text-[#ABC4E6]',
                  border: 'border-[#7174B9]',
                  accent: '#7174B9'
                },
                {
                  bg: 'bg-gradient-to-br from-white to-[#ABC4E6]/10',
                  text: 'text-[#302F38]',
                  subtext: 'text-[#2F3A6E]/70',
                  border: 'border-[#ABC4E6]',
                  accent: '#ABC4E6'
                },
                {
                  bg: 'bg-gradient-to-br from-[#2F3A6E] to-[#302F38]',
                  text: 'text-white',
                  subtext: 'text-[#C0CDEC]',
                  border: 'border-[#C0CDEC]',
                  accent: '#C0CDEC'
                }
              ];
              const style = cardStyles[index];
              return (
              <motion.div key={index} variants={scaleIn}>
                <Card className={`h-full hover:shadow-2xl transition-all duration-300 border-2 ${style.border} ${style.bg} relative overflow-hidden`}>
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r`} style={{ background: `linear-gradient(to right, ${style.accent}, transparent)` }} />
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className={`${style.subtext} mb-6 leading-relaxed`}>{testimonial.content}</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7174B9] to-[#ABC4E6] shadow-md" />
                      <div>
                        <p className={`font-semibold ${style.text}`}>{testimonial.name}</p>
                        <p className={`text-sm ${style.subtext}`}>{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#302F38] via-[#2F3A6E] to-[#302F38] relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 right-20 w-64 h-64 bg-[#7174B9]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-[#ABC4E6]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border-2 border-[#7174B9] shadow-2xl bg-gradient-to-br from-[#2F3A6E] to-[#302F38]">
              <CardContent className="p-8 md:p-12 text-center">
                
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Stay in the Loop</h2>
                <p className="text-[#ABC4E6]/90 mb-8 max-w-lg mx-auto">
                  Subscribe to our newsletter for exclusive offers, style tips, and new arrivals
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg border-2 border-[#7174B9] bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#ABC4E6] text-white placeholder:text-[#ABC4E6]/60"
                  />
                  <Button size="lg" className="gap-2 bg-gradient-to-r from-[#7174B9] to-[#ABC4E6] hover:from-[#ABC4E6] hover:to-[#7174B9] text-white shadow-lg border-2 border-[#ABC4E6]">
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-[#C0CDEC]/70 mt-4">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2F3A6E] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Fashion Ville</h3>
              <p className="text-white/70 text-sm">
                Elevate your style with our curated collection of bold, contemporary fashion.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/women" className="text-white/70 hover:text-white transition-colors">Women</Link></li>
                <li><Link href="/men" className="text-white/70 hover:text-white transition-colors">Men</Link></li>
                <li><Link href="/accessories" className="text-white/70 hover:text-white transition-colors">Accessories</Link></li>
                <li><Link href="/sale" className="text-white/70 hover:text-white transition-colors">Sale</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Customer Care</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/shipping" className="text-white/70 hover:text-white transition-colors">Shipping Info</Link></li>
                <li><Link href="/returns" className="text-white/70 hover:text-white transition-colors">Returns</Link></li>
                <li><Link href="/faq" className="text-white/70 hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="text-white/70 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/blog" className="text-white/70 hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/careers" className="text-white/70 hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="/press" className="text-white/70 hover:text-white transition-colors">Press</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>2025 Fashion Ville. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client"

import { useState } from 'react';
import {
    Star,
    Heart,
    Minus,
    Plus,
    Check,
    TrendingUp,
    Award,
    Package,
    ShoppingCart,
    Sparkles,
    Sprout,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ProductInfo() {
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedOption, setSelectedOption] = useState('50kg');

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const highlights = [
        { icon: Sprout, text: 'Premium Cambodian rice', khmer: 'អង្ករ​ក្ម្ពុជាដ៏ល្អ' },
        { icon: Sparkles, text: 'Aromatic ginger variety', khmer: 'ពូជខ្ញីក្លិនឈ្ងុយ' },
        { icon: Package, text: '50KG bulk packaging', khmer: 'វេចខ្ចប់ 50 គីឡូ' },
        { icon: Award, text: 'Grade A certified', khmer: 'បានទទួលវិញ្ញាបនប័ត្រ' }
    ];

    const packageOptions = [
        { size: '10kg', price: '35,000៛', popular: false },
        { size: '25kg', price: '82,000៛', popular: false },
        { size: '50kg', price: '152,900៛', popular: true }
    ];

    return (
        <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Breadcrumb */}
            <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 text-sm text-gray-500"
            >
                <a href="#" className="hover:text-emerald-700">Home</a>
                <span>/</span>
                <a href="#" className="hover:text-emerald-700">Rice</a>
                <span>/</span>
                <span className="text-gray-900 font-medium">Ginger Rice</span>
            </motion.div>

            {/* Brand & Badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-500 tracking-wider uppercase">SRE KHMER</span>
                <motion.div
                    className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200"
                    whileHover={{ scale: 1.05 }}
                >
                    <Check className="w-3 h-3" />
                    Verified Seller
                </motion.div>
            </motion.div>

            {/* Title */}
            <motion.div variants={itemVariants}>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-3">
                    Ginger Rice Premium
                </h1>
                <h2 className="text-2xl lg:text-3xl text-gray-600 font-medium leading-snug">
                    ស្រែខ្មែរ អង្ករខ្ញី ខ្នាតធំ
                </h2>
            </motion.div>

            {/* Rating */}
            <motion.div
                variants={itemVariants}
                className="flex items-center flex-wrap gap-6"
            >
                <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                            </motion.div>
                        ))}
                    </div>
                    <span className="text-lg font-bold text-gray-900">4.9</span>
                    <span className="text-gray-500">(30)</span>
                </div>
                <div className="h-6 w-px bg-gray-300"></div>
                <motion.div
                    className="flex items-center gap-2 text-sm"
                    whileHover={{ x: 4 }}
                >
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-gray-900">20+</span>
                    <span className="text-gray-600">sold today</span>
                </motion.div>
                <motion.div
                    className="flex items-center gap-2 text-sm"
                    whileHover={{ x: 4 }}
                >
                    <Award className="w-4 h-4 text-amber-500" />
                    <span className="text-amber-700 font-medium">Top Rated</span>
                </motion.div>
            </motion.div>

            {/* Price */}
            <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-6 border border-emerald-200"
                whileHover={{ scale: 1.02 }}
            >
                <div className="flex items-baseline gap-4 mb-2">
                    <motion.div
                        className="text-5xl lg:text-6xl font-bold text-emerald-700"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        152,900<span className="text-3xl">៛</span>
                    </motion.div>
                    <motion.div
                        className="text-3xl text-gray-500 font-medium"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        $37.30
                    </motion.div>
                </div>
                <motion.div
                    className="flex items-center gap-2 text-sm text-emerald-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <Check className="w-4 h-4" />
                    <span>Best price in market • មានស្តុកគ្រប់គ្រាន់</span>
                </motion.div>
            </motion.div>

            {/* Package Options */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Select Package Size:
                </label>
                <div className="grid grid-cols-3 gap-3">
                    {packageOptions.map((option) => (
                        <motion.button
                            key={option.size}
                            onClick={() => setSelectedOption(option.size)}
                            className={`relative rounded-2xl border-2 p-4 text-center transition-all ${selectedOption === option.size
                                    ? 'border-emerald-600 bg-emerald-50 shadow-lg'
                                    : 'border-gray-200 hover:border-emerald-300'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {option.popular && (
                                <motion.div
                                    className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 px-2 py-0.5 rounded-full text-xs font-bold"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                >
                                    Popular
                                </motion.div>
                            )}
                            <div className="text-2xl font-bold text-gray-900">{option.size}</div>
                            <div className="text-sm text-gray-600 mt-1">{option.price}</div>
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Quantity */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                    ចំនួន (Quantity):
                </label>
                <motion.div
                    className="inline-flex items-center bg-white border-2 border-gray-300 rounded-2xl shadow-sm overflow-hidden"
                    whileHover={{ borderColor: '#10b981' }}
                >
                    <motion.button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-6 py-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Minus className="w-5 h-5 text-gray-700" />
                    </motion.button>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-20 text-center text-xl font-bold text-gray-900 border-x-2 border-gray-300 py-4 focus:outline-none bg-gray-50 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            min="1"
                        />
                    <motion.button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-6 py-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Plus className="w-5 h-5 text-emerald-700" />
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="space-y-3">
                <motion.button
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-5 px-8 rounded-2xl transition-all shadow-xl hover:shadow-2xl text-lg flex items-center justify-center gap-3"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <ShoppingCart className="w-6 h-6" />
                    ដាក់ទំនិញ • Add to Cart
                </motion.button>

                <div className="grid grid-cols-2 gap-3">
                    <motion.button
                        className="bg-white border-2 border-gray-300 hover:border-emerald-600 text-gray-900 font-semibold py-4 px-6 rounded-2xl transition-all hover:shadow-lg"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Buy Now
                    </motion.button>
                    <motion.button
                        onClick={() => setIsFavorite(!isFavorite)}
                        className={`border-2 font-semibold py-4 px-6 rounded-2xl transition-all hover:shadow-lg flex items-center justify-center gap-2 ${isFavorite
                                ? 'border-red-500 bg-red-50 text-red-700'
                                : 'border-gray-300 text-gray-700 hover:border-red-400'
                            }`}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        animate={isFavorite ? { scale: [1, 1.2, 1] } : {}}
                    >
                        <Heart className={`w-5 h-5 transition-all ${isFavorite ? 'fill-red-500' : ''}`} />
                        Save
                    </motion.button>
                </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
                variants={itemVariants}
                className="bg-gray-50 rounded-3xl p-6 space-y-4 border border-gray-200"
            >
                <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                    Product Highlights
                </h3>
                <div className="space-y-3">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex items-start gap-3"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ x: 4 }}
                        >
                            <item.icon className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <div className="font-medium text-gray-900">{item.text}</div>
                                <div className="text-sm text-gray-600">{item.khmer}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
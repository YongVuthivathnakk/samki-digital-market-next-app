"use client"

import * as Tabs from '@radix-ui/react-tabs';
import { Star, User, CheckCircle2, BookOpen, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProductTabs() {
    const reviews = [
        {
            id: 1,
            name: 'Sok Pisey',
            nameKh: 'សុខ ពិស័យ',
            rating: 5,
            date: 'February 15, 2025',
            comment: 'អង្ករគុណភាពល្អណាស់! ក្លិនឈ្ងុយឆ្ងាញ់ ស័ក្តិសមនឹងតម្លៃ។',
            commentEn: 'Excellent quality rice! Very aromatic and worth the price.'
        },
        {
            id: 2,
            name: 'Chanthou Lim',
            nameKh: 'ចាន់ធូ លីម',
            rating: 5,
            date: 'February 10, 2025',
            comment: 'ខ្ញុំបានប្រើអង្ករនេះរាល់ថ្ងៃ វាពិតជាអង្ករល្អបំផុត។',
            commentEn: 'I use this rice daily, it\'s truly the best rice available.'
        },
        {
            id: 3,
            name: 'Vicheka Oum',
            nameKh: 'វិជេកា អ៊ុំ',
            rating: 5,
            date: 'February 5, 2025',
            comment: 'ការដឹកជញ្ជូនរហ័ស ផលិតផលពិតប្រាកដ។ សូមអរគុណ Samki!',
            commentEn: 'Fast delivery, authentic product. Thank you Samki!'
        }
    ];

    const tabTriggers = [
        { value: 'description', icon: BookOpen, label: 'Description' },
        { value: 'specifications', icon: CheckCircle2, label: 'Specifications' },
        { value: 'reviews', icon: MessageSquare, label: 'Reviews (30)' }
    ];

    return (
        <Tabs.Root defaultValue="description" className="w-full">
            <Tabs.List className="flex gap-2 border-b-2 border-gray-200 mb-10 overflow-x-auto">
                {tabTriggers.map((trigger) => (
                    <Tabs.Trigger
                        key={trigger.value}
                        value={trigger.value}
                        className="px-4 py-4 font-semibold text-gray-600 border-b-4 border-transparent -mb-0.5 hover:text-emerald-700 transition-colors data-[state=active]:text-emerald-700 data-[state=active]:border-emerald-700 whitespace-nowrap"
                    >
                        <motion.div
                            className="flex items-center gap-2"
                            whileHover={{ x: 2 }}
                        >
                            <trigger.icon className="w-5 h-5" />
                            <span>{trigger.label}</span>
                        </motion.div>
                    </Tabs.Trigger>
                ))}
            </Tabs.List>

            {/* Description Tab */}
            <Tabs.Content value="description" className="focus:outline-none">
                <motion.div
                    className="grid lg:grid-cols-2 gap-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                                Premium Cambodian Ginger Rice
                            </h3>
                            <p className="text-gray-700 leading-relaxed text-lg mb-4">
                                <span className="font-medium text-gray-900">SRE Khmer Ginger Rice</span> is a premium quality, aromatic rice variety sourced from the finest rice paddies in Cambodia. Known for its distinctive ginger-like aroma and superior taste, this rice is perfect for everyday meals and special occasions.
                            </p>
                            <p className="text-gray-700 leading-relaxed text-lg">
                                អង្ករខ្ញី "ស្រែខ្មែរ" គឺជាអង្ករពូជឆ្នើមដែលមានគុណភាពខ្ពស់ ដែលត្រូវបានប្រមូលផ្តុំពីវាលស្រែដ៏ល្អបំផុតនៅកម្ពុជា។
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 border border-amber-200"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            whileHover={{ y: -4 }}
                        >
                            <h4 className="text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                Why Choose This Rice?
                            </h4>
                            <ul className="space-y-2 text-gray-800">
                                { [
                                    'Certified premium grade A quality with authentic Cambodian origin',
                                    'Natural aromatic fragrance without any artificial additives',
                                    'Carefully selected grains for consistent quality and taste',
                                    'Perfect texture when cooked - fluffy and non-sticky'
                                ].map((item, index) => (
                                    <motion.li
                                        key={index}
                                        className="flex items-start gap-3"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + index * 0.05 }}
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 shadow-lg">
                            <h4 className="text-xl font-bold text-gray-900 mb-6">Nutritional Benefits</h4>
                            <div className="space-y-4">
                                {[
                                    { label: 'Energy', value: 'High carbohydrate content for sustained energy' },
                                    { label: 'Protein', value: 'Contains essential amino acids' },
                                    { label: 'Fiber', value: 'Good source of dietary fiber' },
                                    { label: 'Vitamins', value: 'Rich in B vitamins and minerals' }
                                ].map((item, index) => (
                                    <div key={index} className="pb-4 border-b border-gray-100 last:border-0">
                                        <div className="font-semibold text-emerald-700 mb-1">{item.label}</div>
                                        <div className="text-gray-700">{item.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Tabs.Content>

            {/* Specifications Tab */}
            <Tabs.Content value="specifications" className="focus:outline-none">
                <motion.div
                    className="max-w-4xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                        Technical Specifications
                    </h3>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { label: 'Product Name', value: 'SRE Khmer Ginger Rice', valueKh: 'ស្រីខ្មែរ អង្ករខ្ញី' },
                            { label: 'Brand', value: 'Sre Khmer', valueKh: 'ស្រីខ្មែរ' },
                            { label: 'Origin', value: 'Cambodia', valueKh: 'កម្ពុជា' },
                            { label: 'Rice Type', value: 'White Rice - Ginger Variety', valueKh: 'អង្ករសពូជខ្ញី' },
                            { label: 'Quality Grade', value: 'Premium Grade A', valueKh: 'គុណភាព A' },
                            { label: 'Net Weight', value: '50 Kilograms', valueKh: '៥០ គីឡូក្រាម' },
                            { label: 'Packaging', value: 'PP Woven Bag', valueKh: 'ថង់ PP' },
                            { label: 'Grain Length', value: 'Long Grain (6-7mm)', valueKh: 'គ្រាប់វែង' },
                            { label: 'Moisture Content', value: '≤14%', valueKh: '≤១៤%' },
                            { label: 'Broken Rice', value: '≤5%', valueKh: '≤៥%' },
                            { label: 'Shelf Life', value: '12 Months', valueKh: '១២ ខែ' },
                            { label: 'Certification', value: 'Food Safety Certified', valueKh: 'បានទទួលវិញ្ញាបនប័ត្រ' }
                        ].map((spec, index) => (
                            <motion.div
                                key={index}
                                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ y: -4 }}
                            >
                                <div className="text-sm font-semibold text-emerald-700 mb-2">{spec.label}</div>
                                <div className="text-lg font-bold text-gray-900">{spec.value}</div>
                                <div className="text-sm text-gray-600 mt-1">{spec.valueKh}</div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className="mt-10 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        whileHover={{ y: -4 }}
                    >
                        <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                            Quality Assurance
                        </h4>
                        <div className="grid md:grid-cols-3 gap-6">
                            { [
                                { icon: '🏆', label: 'Premium Quality', desc: 'Certified Grade A' },
                                { icon: '🔬', label: 'Lab Tested', desc: 'Quality Verified' },
                                { icon: '🌾', label: '100% Natural', desc: 'No Additives' }
                            ].map((badge, index) => (
                                <motion.div
                                    key={index}
                                    className="text-center"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.7 + index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="text-4xl mb-3">{badge.icon}</div>
                                    <div className="font-bold text-gray-900">{badge.label}</div>
                                    <div className="text-sm text-gray-600 mt-1">{badge.desc}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </Tabs.Content>

            {/* Reviews Tab */}
            <Tabs.Content value="reviews" className="focus:outline-none">
                <motion.div
                    className="max-w-4xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {/* Review Summary */}
                    <motion.div
                        className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 border border-amber-200 mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        whileHover={{ y: -4 }}
                    >
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="text-center">
                                <motion.div
                                    className="text-6xl font-bold text-gray-900 mb-2"
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                >
                                    4.9
                                </motion.div>
                                <div className="flex items-center justify-center gap-1 mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3 + i * 0.05 }}
                                        >
                                            <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="text-gray-700">Based on 30 reviews</div>
                            </div>
                            <div className="space-y-2">
                                {[5, 4, 3, 2, 1].map((stars) => (
                                    <motion.div
                                        key={stars}
                                        className="flex items-center gap-3"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + (5 - stars) * 0.05 }}
                                    >
                                        <span className="text-sm font-medium text-gray-700 w-8">{stars}★</span>
                                        <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                                            <motion.div
                                                className="bg-amber-400 h-2 rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${stars === 5 ? 90 : stars === 4 ? 10 : 0}%` }}
                                                transition={{ delay: 0.5 + (5 - stars) * 0.05, duration: 0.5 }}
                                            ></motion.div>
                                        </div>
                                        <span className="text-sm text-gray-600 w-12">{stars === 5 ? 27 : stars === 4 ? 3 : 0}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Reviews */}
                    <div className="space-y-6">
                        {reviews.map((review, index) => (
                            <motion.div
                                key={review.id}
                                className="bg-white rounded-3xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                                whileHover={{ y: -4 }}
                            >
                                <div className="flex items-start gap-4">
                                    <motion.div
                                        className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <User className="w-6 h-6" />
                                    </motion.div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <div className="font-bold text-gray-900">{review.name}</div>
                                                <div className="text-sm text-gray-500">{review.nameKh}</div>
                                            </div>
                                            <div className="text-sm text-gray-500">{review.date}</div>
                                        </div>
                                        <div className="flex items-center gap-1 mb-3">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                        <p className="text-gray-700 mb-2">{review.comment}</p>
                                        <p className="text-gray-600 text-sm italic">{review.commentEn}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className="mt-8 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                    >
                        <motion.button
                            className="bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 px-8 rounded-2xl transition-all flex items-center gap-2 mx-auto"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Load More Reviews
                        </motion.button>
                    </motion.div>
                </motion.div>
            </Tabs.Content>
        </Tabs.Root>
    );
}

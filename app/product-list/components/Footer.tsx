"use client";

import Image from 'next/image';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
    const footerLinks = {
        quickLinks: [
            { label: 'About Us', href: '#' },
            { label: 'Products', href: '#' },
            { label: 'Contact', href: '#' },
            { label: 'Blog', href: '#' },
            { label: 'Careers', href: '#' }
        ],
        support: [
            { label: 'Help Center', href: '#' },
            { label: 'Track Order', href: '#' },
            { label: 'Returns', href: '#' },
            { label: 'Shipping Info', href: '#' },
            { label: 'FAQs', href: '#' }
        ]
    };

    const socials = [
        { icon: Facebook, label: 'Facebook' },
        { icon: Instagram, label: 'Instagram' },
        { icon: Twitter, label: 'Twitter' }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white mt-24">
            <div className="max-w-[1600px] mx-auto px-4 lg:px-12">
                {/* Main Footer */}
                <motion.div
                    className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* Brand Section */}
                    <motion.div variants={itemVariants} className="lg:col-span-1">
                        <motion.div
                            className="flex items-center gap-3 mb-6"
                            whileHover={{ scale: 1.05 }}
                        >
                            <Image 
                                src="/Group5.svg" 
                                alt="Samki Logo" 
                                width={120} 
                                height={120}
                                className="w-24 h-24 md:w-28 md:h-28"
                                sizes="(max-width: 768px) 96px, 112px"
                                priority
                            />
                        </motion.div>
                        <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                            ផ្សារទំនើបតាមអ៊ីនធឺណិតរបស់កម្ពុជា សម្រាប់គ្រឿងអាហារ និងផលិតផលគុណភាពខ្ពស់។
                        </p>
                        <div className="flex gap-3">
                            {socials.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href="#"
                                    className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-emerald-600 rounded-lg transition-colors"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div variants={itemVariants}>
                        <h3 className="font-bold text-lg mb-6 text-white">Quick Links</h3>
                        <ul className="space-y-3">
                            {footerLinks.quickLinks.map((link) => (
                                <motion.li
                                    key={link.label}
                                    whileHover={{ x: 4 }}
                                >
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-emerald-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Customer Service */}
                    <motion.div variants={itemVariants}>
                        <h3 className="font-bold text-lg mb-6 text-white">Support</h3>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <motion.li
                                    key={link.label}
                                    whileHover={{ x: 4 }}
                                >
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-emerald-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div variants={itemVariants}>
                        <h3 className="font-bold text-lg mb-6 text-white">Get in Touch</h3>
                        <div className="space-y-4">
                            <motion.div
                                className="flex items-start gap-3 text-gray-400 hover:text-emerald-400 transition-colors cursor-pointer"
                                whileHover={{ x: 4 }}
                            >
                                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                <span>+855 12 345 678</span>
                            </motion.div>
                            <motion.div
                                className="flex items-start gap-3 text-gray-400 hover:text-emerald-400 transition-colors cursor-pointer"
                                whileHover={{ x: 4 }}
                            >
                                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                <span>info@samki.com</span>
                            </motion.div>
                            <motion.div
                                className="flex items-start gap-3 text-gray-400 hover:text-emerald-400 transition-colors cursor-pointer"
                                whileHover={{ x: 4 }}
                            >
                                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                <span>Phnom Penh, Cambodia</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Newsletter */}
                    <motion.div variants={itemVariants}>
                        <h3 className="font-bold text-lg mb-6 text-white">Newsletter</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to get special offers and updates</p>
                        <motion.div className="flex gap-2" whileHover={{ scale: 1.02 }}>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 text-sm"
                            />
                            <motion.button
                                className="bg-emerald-600 hover:bg-emerald-700 p-2.5 rounded-lg transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Send className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    className="border-t border-white/10 py-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                        <div className="text-center md:text-left">
                            <p>© 2025 Samki Premium Store. All rights reserved.</p>
                            <p className="text-xs mt-1">រក្សាសិទ្ធិគ្រប់យ៉ាង • Made with passion in Cambodia</p>
                        </div>
                        <div className="flex gap-6 text-xs">
                            <motion.a
                                href="#"
                                className="hover:text-emerald-400 transition-colors"
                                whileHover={{ x: 2 }}
                            >
                                Privacy Policy
                            </motion.a>
                            <motion.a
                                href="#"
                                className="hover:text-emerald-400 transition-colors"
                                whileHover={{ x: 2 }}
                            >
                                Terms of Service
                            </motion.a>
                            <motion.a
                                href="#"
                                className="hover:text-emerald-400 transition-colors"
                                whileHover={{ x: 2 }}
                            >
                                Cookies
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}

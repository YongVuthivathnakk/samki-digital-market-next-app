"use client";

import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Image from "next/image";

const footerLinks = {
  "ទិញទំនិញ": ["អាហារសម្រួស៌", "បាយថ្ម", "សម្រួក្បែកតំ", "បុគ្គខិនទាល"],
  "សេវាកម្ម": ["សាកសមក្បាន្ន", "សក្កិតវត្រិយ្រ", "សក្ម្ម្រើកមួយ"],
  "ក្រុមហ៊ុន": ["អំពីឫពត្ រ៍", "កាយល្វ", "និវេទីករណ", "ផ្នត្រិនសេសាកម្ម"],
};

export function CartFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.7 }}
      className="bg-white dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 mt-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Image
                src="/SamkiLogo.svg"
                alt="Samki"
                width={130}
                height={40}
                className="h-9 w-auto mb-4"
              />
              <p className="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed max-w-xs">
                ស្វែងរកការលក់ផលិតផលដែលមានដោយគុណភាព និង មានថាគុណភាពធរ។
              </p>
              <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                ចង្កា​រ​គ្នាទៅ​ៗ​រកំ​ដី​រ​បើក​នល់​និង​កា​រ​ផា​ក​ក្អួន​ដើ​រ​សេ​រ​ឡ​។
              </p>

              {/* Newsletter */}
              <div className="mt-5">
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="បំពេញ Email សម្រប្ពេល"
                    className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg 
                               bg-gray-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 
                               focus:border-emerald-600/40 transition-all placeholder:text-gray-400"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    className="px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors
                               focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50"
                  >
                    <Send size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links], colIndex) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 + colIndex * 0.1 }}
            >
              <h4 className="font-semibold text-gray-900 dark:text-zinc-100 text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 3 }}
                      className="text-sm text-gray-500 dark:text-zinc-500 hover:text-emerald-600 transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-gray-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © 2025 Samki. អក្នៃលិទ្ធស្រែប៉ារដា។
          </p>
          <div className="flex items-center gap-3">
            {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-gray-400 hover:text-emerald-600 rounded-lg hover:bg-emerald-700/5 
                           transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

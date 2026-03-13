"use client"

import { useState, useRef, useCallback } from 'react';
import { RotateCw, Check, Truck, Sprout, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const imgMainProduct = "/Product.svg";

const productImages = [
    { id: 1, src: imgMainProduct, alt: 'Main View', label: 'Front' },
    { id: 2, src: 'https://images.unsplash.com/photo-1613758235256-43a7bdc21d82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZ3JhaW5zJTIwY2xvc2UlMjB1cCUyMHdoaXRlfGVufDF8fHx8MTc3MTg5NzkzNXww&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Detail', label: 'Detail' },
    { id: 3, src: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwcGFja2FnaW5nJTIwbGFiZWwlMjBjbG9zZXVwfGVufDF8fHx8MTc3MTg5NzkzNHww&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Label', label: 'Label' },
    { id: 4, src: 'https://images.unsplash.com/photo-1707235163363-decebf256eb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZmllbGQlMjBjYW1ib2RpYSUyMGZhcm18ZW58MXx8fHwxNzcxODk3OTM1fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Source', label: 'Source' }
];

const ZOOM_LEVEL = 2;
const LENS_SIZE = 100;
const ZOOM_PANEL_SIZE = 330;

export function ProductHero() {
    const [selectedImage, setSelectedImage] = useState(productImages[0]);
    const [isHovering, setIsHovering] = useState(false);
    const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
    const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });
    const [bgPos, setBgPos] = useState({ x: 0, y: 0 });

    const containerRef = useRef<HTMLDivElement>(null);
    const currentIndex = productImages.findIndex(img => img.id === selectedImage.id);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = containerRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Clamp so lens stays inside container
        const lensX = Math.max(LENS_SIZE / 2, Math.min(x, rect.width - LENS_SIZE / 2));
        const lensY = Math.max(LENS_SIZE / 2, Math.min(y, rect.height - LENS_SIZE / 2));

        // Percentage position for zoomed background
        const pctX = ((lensX - LENS_SIZE / 2) / (rect.width - LENS_SIZE)) * 100;
        const pctY = ((lensY - LENS_SIZE / 2) / (rect.height - LENS_SIZE)) * 100;

        setLensPos({ x: lensX - LENS_SIZE / 2, y: lensY - LENS_SIZE / 2 });
        setBgPos({ x: Math.max(0, Math.min(100, pctX)), y: Math.max(0, Math.min(100, pctY)) });
        setPanelPos({ top: rect.top, left: rect.right + 16 });
    }, []);

    const handleNext = () => setSelectedImage(productImages[(currentIndex + 1) % productImages.length]);
    const handlePrev = () => setSelectedImage(productImages[(currentIndex - 1 + productImages.length) % productImages.length]);

    const badges = [
        { icon: Check, label: '100% Authentic', color: 'from-green-50 to-emerald-50', borderColor: 'border-green-100', textColor: 'text-green-800', accentColor: 'text-green-600' },
        { icon: Truck, label: 'Free Shipping', color: 'from-blue-50 to-sky-50', borderColor: 'border-blue-100', textColor: 'text-blue-800', accentColor: 'text-blue-600' },
        { icon: Sprout, label: 'Farm Fresh', color: 'from-purple-50 to-violet-50', borderColor: 'border-purple-100', textColor: 'text-purple-800', accentColor: 'text-purple-600' }
    ];

    return (
        <div className="space-y-4">
            {/* Main Image Container */}
            <motion.div
                ref={containerRef}
                className="relative w-full aspect-[4/3] bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-200 cursor-crosshair select-none"
                style={{ overflow: 'visible' }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onMouseMove={handleMouseMove}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Clipped inner layer */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={selectedImage.id}
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="w-full h-full object-contain pointer-events-none"
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.25 }}
                        />
                    </AnimatePresence>

                    <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition z-20">
                        <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition z-20">
                        <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>
                </div>

                {/* Lens circle — outside clip so it renders on top */}
                {isHovering && (
                    <div
                        className="absolute pointer-events-none rounded-full"
                        style={{
                            width: LENS_SIZE,
                            height: LENS_SIZE,
                            left: lensPos.x,
                            top: lensPos.y,
                            border: '3px solid #059669',
                            boxShadow: '0 0 0 2px white, 0 8px 32px rgba(0,0,0,0.2)',
                            background: 'rgba(255,255,255,0.08)',
                            zIndex: 50,
                        }}
                    />
                )}
            </motion.div>

            {/* Zoom Panel — fixed to viewport so it's never clipped */}
            <AnimatePresence>
                {isHovering && (
                    <motion.div
                        className="fixed rounded-3xl border border-gray-200 bg-white shadow-2xl overflow-hidden pointer-events-none"
                        style={{
                            top: panelPos.top,
                            left: panelPos.left,
                            width: ZOOM_PANEL_SIZE,
                            height: ZOOM_PANEL_SIZE,
                            zIndex: 9999,
                            backgroundImage: `url(${selectedImage.src})`,
                            backgroundSize: `${ZOOM_LEVEL * 100}%`,
                            backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
                            backgroundRepeat: 'no-repeat',
                        }}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                    />
                )}
            </AnimatePresence>

            {/* Thumbnails */}
            <motion.div className="flex gap-3 overflow-x-auto pb-1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                {productImages.map((image) => (
                    <motion.button
                        key={image.id}
                        onClick={() => setSelectedImage(image)}
                        className={`relative flex-shrink-0 w-20 h-20 rounded-2xl border-2 overflow-hidden transition-all ${selectedImage.id === image.id
                                ? 'border-emerald-600 ring-4 ring-emerald-100 shadow-md'
                                : 'border-gray-200 hover:border-emerald-300'
                            }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent py-1">
                            <p className="text-white text-[10px] text-center font-medium">{image.label}</p>
                        </div>
                    </motion.button>
                ))}
            </motion.div>

            {/* Trust Badges */}
            <motion.div className="grid grid-cols-3 gap-3 pt-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                {badges.map((badge, index) => (
                    <motion.div
                        key={index}
                        className={`bg-gradient-to-br ${badge.color} rounded-2xl p-4 border ${badge.borderColor} text-center hover:shadow-md transition-shadow cursor-pointer`}
                        whileHover={{ scale: 1.04, y: -3 }}
                    >
                        <badge.icon className={`w-5 h-5 mx-auto mb-1.5 ${badge.accentColor}`} />
                        <div className={`text-xs font-semibold ${badge.textColor}`}>{badge.label}</div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
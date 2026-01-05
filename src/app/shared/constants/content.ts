import { PhoneCall, Clock, ShieldCheck, CheckCircle, Database, Smartphone, Cpu, Laptop, Monitor, Tablet, Headphones, MapPin, Phone, ArrowRight, Send, ChevronDown, UserCheck, Zap, BadgeIndianRupee, CheckCircle2, Star, Wrench, Mail, Facebook, Instagram, MessageCircle, CreditCard, CalendarCheck, Home, Battery, Layers, Camera, Search } from 'lucide-angular';

export const ICONS = {
    PhoneCall, Clock, ShieldCheck, CheckCircle, Database, Smartphone, Cpu, Laptop,
    Monitor, Tablet, Headphones, MapPin, Phone, ArrowRight, Send, ChevronDown,
    UserCheck, Zap, BadgeIndianRupee, CheckCircle2, Star, Wrench, Mail, Facebook,
    Instagram, MessageCircle, CreditCard, CalendarCheck, Home, Battery, Layers, Camera, Search
};

export interface DeviceData {
    [key: string]: string[];
}

export const DEVICE_DATA: DeviceData = {
    Apple: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13", "iPhone 12 Series", "iPhone 11 Series", "iPhone X/XS/XR", "iPhone 7/8/SE", "iPad (All Models)", "MacBook (All Models)"],
    Samsung: ["Galaxy S24 Ultra", "Galaxy S23 Ultra", "Galaxy S Series", "Galaxy Note Series", "Galaxy Z Fold/Flip", "Galaxy A Series", "Galaxy M Series", "Galaxy F Series"],
    OnePlus: ["OnePlus 12", "OnePlus 11", "OnePlus 10 Series", "OnePlus 9 Series", "OnePlus Nord Series", "OnePlus R Series"],
    Vivo: ["X Series", "V Series", "Y Series", "T Series", "iQOO Series"],
    Oppo: ["Find X Series", "Reno Series", "F Series", "A Series", "K Series"],
    Xiaomi: ["Xiaomi 14/13 Series", "Redmi Note Series", "Redmi K Series", "Redmi A/C Series", "Poco Series"],
    Realme: ["GT Series", "Number Series (12, 11, etc.)", "Narzo Series", "C Series"],
    Google: ["Pixel 8 Pro", "Pixel 8", "Pixel 7 Pro", "Pixel 7", "Pixel 6 Series", "Pixel A Series"],
    Other: ["Laptop (Windows)", "Smartwatch", "Other Mobile Brand"]
};

export const SERVICE_DETAILS: { [key: string]: any } = {
    iphone: {
        title: 'iPhone 17 & 16 Repair Specialists',
        subtitle: 'Premium iPhone Care',
        description: 'Expert repair for the latest iPhone 17 series down to classic models. Genuine Titanium-grade parts, ProMotion display calibration, and 90-day warranty.',
        heroIcon: 'Smartphone',
        accentColor: 'blue',
        tabs: [
            {
                id: 'screen', title: 'Screen Repair', icon: 'Smartphone', color: 'blue', subtitle: 'Display & Touch', description: 'Cracked glass? Green lines? We replace your screen with OEM grade OLED displays that maintain True Tone, 120Hz ProMotion, and Dynamic Island functionality.', features: ['True Tone Programming', 'Water Seal Replacement', '90-Day Warranty'], pricing: [
                    { model: 'iPhone 12/13', price: '₹3,500+' },
                    { model: 'iPhone 14/15', price: '₹5,500+' },
                    { model: 'iPhone 16 Series', price: '₹8,500+' },
                    { model: 'iPhone 17 Pro/Max', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800'
            },
            {
                id: 'battery', title: 'Battery Swap', icon: 'Battery', color: 'green', subtitle: 'Battery Health', description: 'Battery health below 80%? Phone heating up? We install high-capacity batteries to restore your iPhone\'s peak performance and all-day life.', features: ['100% Battery Health Show', 'No "Unknown Part" Message', 'Safe & Tested Cells'], pricing: [
                    { model: 'iPhone 7/8/SE', price: '₹1,200+' },
                    { model: 'iPhone X/11/12', price: '₹1,800+' },
                    { model: 'iPhone 13/14/15', price: '₹2,500+' },
                    { model: '16/17 Series', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1599950755346-a3e58f84ca63?q=80&w=800'
            },
            {
                id: 'backglass', title: 'Back Glass', icon: 'Layers', color: 'purple', subtitle: 'Cosmetic Repair', description: 'Cracked back glass ruins the look and feel of your iPhone. We use advanced laser technology to remove the old glass safely without opening the phone.', features: ['Precision Laser Machine', 'Factory Finish Look', 'Wireless Charging Safe'], pricing: [
                    { model: 'iPhone 8/X/XR', price: '₹1,500+' },
                    { model: 'iPhone 11/12/13', price: '₹2,000+' },
                    { model: 'iPhone 14/15', price: '₹2,500+' },
                    { model: '16/17 Models', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1592434134753-a70baf7979d5?q=80&w=800'
            }
        ],
        supportedModels: ['iPhone 17', 'iPhone 16', 'iPhone 15', 'iPhone 14', 'iPhone 13', 'iPhone 12', 'iPhone 11', 'iPhone XS/X']
    },
    android: {
        title: 'Android Phone Repair Experts',
        subtitle: 'All Brands Supported',
        description: 'Samsung, OnePlus, Vivo, Oppo, Xiaomi, Realme & more. Screen, battery, charging port repair with 90-day warranty.',
        heroIcon: 'Cpu',
        accentColor: 'green',
        tabs: [
            {
                id: 'screen', title: 'Screen Repair', icon: 'Smartphone', color: 'green', subtitle: 'Display & Touch', description: 'Shattered display or touch issues? We offer high-quality AMOLED and LCD replacements for all major Android brands.', features: ['Original Quality AMOLED', 'Precise Fitting', '90-Day Warranty'], pricing: [
                    { model: 'Samsung M/A Series', price: '₹1,800+' },
                    { model: 'OnePlus / Pixel', price: '₹3,500+' },
                    { model: 'Samsung S Series', price: '₹6,500+' },
                    { model: 'Gaming Phones', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1580910051074-3eb6948865c5?q=80&w=800'
            },
            {
                id: 'battery', title: 'Battery Swap', icon: 'Battery', color: 'green', subtitle: 'Power Fix', description: 'Fast draining or bulging battery? We use certified high-capacity cells for long-lasting performance.', features: ['Certified Battery Cells', 'Quick Turnaround', 'Safe Installation'], pricing: [
                    { model: 'Redmi / Realme', price: '₹800+' },
                    { model: 'Samsung / Vivo', price: '₹1,200+' },
                    { model: 'OnePlus / Oppo', price: '₹1,500+' },
                    { model: 'Flagship Models', price: '₹1,800+' }
                ], image: 'https://images.unsplash.com/photo-1625842268584-8f3bf9ff16a0?q=80&w=800'
            }
        ],
        supportedModels: ['Samsung', 'OnePlus', 'Vivo', 'Oppo', 'Xiaomi', 'Realme', 'Google Pixel', 'Motorola']
    },
    macbook: {
        title: 'MacBook Repair Specialists',
        subtitle: 'Apple Certified Care',
        description: 'MacBook Air, MacBook Pro (M1/M2/M3). Screen, keyboard, battery & logic board repair with precision tools.',
        heroIcon: 'Monitor',
        accentColor: 'slate',
        tabs: [
            {
                id: 'screen', title: 'Screen Repair', icon: 'Laptop', color: 'slate', subtitle: 'Display Fix', description: 'Cracked Retina display? Vertical lines? We provide factory-original display assemblies for all MacBook models.', features: ['Original Retina Quality', 'Assembly Replacement', 'Perfect Color Match'], pricing: [
                    { model: 'MacBook Air 13"', price: '₹8,500+' },
                    { model: 'MacBook Pro 13"', price: '₹12,500+' },
                    { model: 'MacBook Pro 14/16"', price: '₹25,000+' },
                    { model: 'Latest M3 Models', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800'
            },
            {
                id: 'board', title: 'Logic Board', icon: 'Cpu', color: 'blue', subtitle: 'Motherboard', description: 'Water damage or not turning on? Our experts specialize in chip-level logic board repair for M1/M2/M3 chips.', features: ['Micro-soldering', 'IC Replacement', 'Data Recovery Info'], pricing: [
                    { model: 'Liquid Damage', price: '₹3,500+' },
                    { model: 'Charging Issue', price: '₹2,500+' },
                    { model: 'No Power Fix', price: '₹4,500+' },
                    { model: 'Complex Shorts', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800'
            }
        ],
        supportedModels: ['MacBook Air M1/M2/M3', 'MacBook Pro 14/16"', 'MacBook Pro 13"', 'Old MacBook Pro/Air']
    },
    windows: {
        title: 'Windows Laptop Repair Services',
        subtitle: 'All Brands Supported',
        description: 'HP, Dell, Lenovo, Asus, Acer & more. OS installation, SSD upgrade, screen & keyboard repair.',
        heroIcon: 'Laptop',
        accentColor: 'indigo',
        tabs: [
            {
                id: 'general', title: 'General Repair', icon: 'Wrench', color: 'indigo', subtitle: 'Hardware & Software', description: 'From slow performance to broken hardware, we fix all Windows laptop issues.', features: ['SSD High-Speed Upgrade', 'OS Installation', 'Hinge & Body Repair'], pricing: [
                    { model: 'OS / Software Fix', price: '₹500+' },
                    { model: 'SSD 256GB Upgrade', price: '₹1,500+' },
                    { model: 'Screen / Keyboard', price: '₹2,500+' },
                    { model: 'Motherboard Fix', price: '₹3,500+' }
                ], image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800'
            }
        ],
        supportedModels: ['HP', 'Dell', 'Lenovo', 'Asus', 'Acer', 'MSI', 'Samsung', 'Toshiba']
    },
    ipad: {
        title: 'iPad Repair Services',
        subtitle: 'All iPad Models',
        description: 'iPad Pro, iPad Air, iPad Mini & iPad. Screen, battery, charging port & home button repair.',
        heroIcon: 'Tablet',
        accentColor: 'pink',
        tabs: [
            {
                id: 'screen', title: 'Screen Repair', icon: 'Tablet', color: 'pink', subtitle: 'Display Fix', description: 'Broken glass or LCD? We replace iPad screens with precision and proper adhesive for a factory finish.', features: ['Original Quality LCD', 'Digitizer Replacement', 'Pencil Compatibility'], pricing: [
                    { model: 'iPad 7th/8th/9th', price: '₹3,500+' },
                    { model: 'iPad Air 4/5', price: '₹6,500+' },
                    { model: 'iPad Pro 11"', price: '₹8,500+' },
                    { model: 'iPad Pro 12.9"', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800'
            }
        ],
        supportedModels: ['iPad Pro', 'iPad Air', 'iPad Mini', 'iPad (Standard)']
    },
    accessories: {
        title: 'Accessories & Gadget Repair',
        subtitle: 'Gadgets & Wearables',
        description: 'Smartwatches, Earbuds, Neckbands, Power Banks & more. All brands supported.',
        heroIcon: 'Headphones',
        accentColor: 'orange',
        tabs: [
            {
                id: 'wearables', title: 'Smartwatches', icon: 'Clock', color: 'orange', subtitle: 'Wearable Tech', description: 'Broken screen or battery issues in your smartwatch? We fix Apple Watch and other major brands.', features: ['Apple Watch Screen', 'Battery Replacement', 'Sensor Cleaning'], pricing: [
                    { model: 'Apple Watch S4/5/6', price: '₹3,500+' },
                    { model: 'Apple Watch SE', price: '₹2,500+' },
                    { model: 'Galaxy Watch', price: '₹2,000+' },
                    { model: 'Budget Watches', price: '₹800+' }
                ], image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800'
            },
            {
                id: 'audio', title: 'Audio Repair', icon: 'Headphones', color: 'blue', subtitle: 'Earbuds & More', description: 'One side not working? Battery draining? We fix AirPods, Buds, and Neckbands.', features: ['AirPods Battery', 'Mesh Cleaning', 'Soldering Fixes'], pricing: [
                    { model: 'AirPods Fix', price: '₹1,200+' },
                    { model: 'Earbuds Repair', price: '₹500+' },
                    { model: 'Neckband Fix', price: '₹300+' },
                    { model: 'High-end Audio', price: 'Call for Price' }
                ], image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800'
            }
        ],
        supportedModels: ['Apple Watch', 'AirPods', 'Samsung Buds', 'Sony Headphones', 'Boat / Noise Accessories']
    }
};

export const SERVICES = [
    { title: 'iPhone Repair', subtitle: 'Screen, Battery, FaceID, Logic Board', icon: Smartphone, color: 'blue', route: '/iphone' },
    { title: 'Android Repair', subtitle: 'Samsung, OnePlus, Vivo, Oppo, Xiaomi', icon: Cpu, color: 'green', route: '/android' },
    { title: 'Windows Laptop', subtitle: 'OS Install, SSD Upgrade, Hinge Fix', icon: Laptop, color: 'indigo', route: '/windows' },
    { title: 'MacBook Repair', subtitle: 'Screen, Keyboard, Battery, M1/M2', icon: Monitor, color: 'slate', route: '/macbook' },
    { title: 'iPad Repair', subtitle: 'Touch Glass, LCD, Charging Port', icon: Tablet, color: 'pink', route: '/ipad' },
    { title: 'Accessories', subtitle: 'Smartwatch, Earbuds, Neckbands', icon: Headphones, color: 'orange', route: '/accessories' }
];

export const FAQS = [
    { question: 'How long does a screen replacement take?', answer: 'Most screen replacements for iPhones and Android models are completed within 30 to 45 minutes. For complex models or iPads, it might take 2-4 hours.' },
    { question: 'Will my data be safe?', answer: 'Yes, absolutely. We have a strict "No Data Snooping" policy. Your data remains 100% secure. However, for motherboard issues, we always recommend a backup if possible.' },
    { question: 'Do you provide a warranty?', answer: 'Yes, we provide a 90-day warranty on screens and batteries. This covers any manufacturing defects. Physical damage or water damage after repair is not covered.' }
];

export const TESTIMONIALS = [
    { review: '"Best shop in Gunjan! My iPhone 11 screen was shattered. They fixed it in 20 mins and applied a free tempered glass too."', name: 'Rahul Sharma', title: 'Local Guide', initials: 'RS', color: 'blue' },
    { review: '"Very professional behavior. They clearly explained the problem with my laptop motherboard and fixed it at a reasonable price."', name: 'Vikas Patel', title: 'Verified Customer', initials: 'VP', color: 'green' },
    { review: '"Genuine parts use karte hain. Charging port issue tha, clean karke de diya bina charge kiye. Honest people."', name: 'Amit Kumar', title: 'Local Guide', initials: 'AK', color: 'orange' }
];

export const BRANDS = [
    { value: 'Apple', label: 'Apple (iPhone/iPad)' },
    { value: 'Samsung', label: 'Samsung' },
    { value: 'OnePlus', label: 'OnePlus' },
    { value: 'Vivo', label: 'Vivo' },
    { value: 'Oppo', label: 'Oppo' },
    { value: 'Xiaomi', label: 'Xiaomi / Redmi' },
    { value: 'Realme', label: 'Realme' },
    { value: 'Google', label: 'Google Pixel' },
    { value: 'Other', label: 'Other / Laptop' }
];

export const ISSUES = [
    { value: 'Screen Damage', label: 'Broken Screen / Display' },
    { value: 'Battery Issue', label: 'Battery Draining / Replacement' },
    { value: 'Charging Port', label: 'Charging Port Issue' },
    { value: 'Water Damage', label: 'Water / Liquid Damage' },
    { value: 'Camera', label: 'Camera Lens / Blurry' },
    { value: 'Speaker/Mic', label: 'Speaker / Microphone Issue' },
    { value: 'Back Glass', label: 'Back Glass Broken' },
    { value: 'Software', label: 'Software / Unlock' },
    { value: 'Dead Phone', label: 'Phone Not Turning On' },
    { value: 'Other', label: 'Other Issue' }
];

export const REPAIR_PROCESS = [
    {
        step: 1,
        title: 'Walk-in / Call',
        description: 'Visit our store in Gunjan or call/WhatsApp to describe your issue.',
        icon: MessageCircle,
        color: 'blue'
    },
    {
        step: 2,
        title: 'Free Diagnosis',
        description: 'Our experts will check your device and identify the root cause for free.',
        icon: Search,
        color: 'indigo'
    },
    {
        step: 3,
        title: 'Quote Approval',
        description: 'We provide a transparent quote. We only proceed after your approval.',
        icon: BadgeIndianRupee,
        color: 'green'
    },
    {
        step: 4,
        title: 'Fast Repair',
        description: 'Most repairs are done in 30–60 mins while you wait comfortably.',
        icon: Zap,
        color: 'amber'
    },
    {
        step: 5,
        title: 'Warranty Card',
        description: 'Collect your device with a 90-day warranty card for peace of mind.',
        icon: ShieldCheck,
        color: 'purple'
    }
];

import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
        data: { title: 'Home', description: 'Deep Mobile Repairing Center - Best mobile and laptop repair shop in Gunjan, Vapi.' }
    },
    {
        path: 'iphone',
        loadComponent: () => import('./pages/iphone/iphone.component').then(m => m.IphoneComponent),
        data: { title: 'iPhone Repair', description: 'Professional iPhone repair services including screen, battery, and motherboard fixes.' }
    },
    {
        path: 'android',
        loadComponent: () => import('./pages/android/android.component').then(m => m.AndroidComponent),
        data: { title: 'Android Repair', description: 'Expert repairs for Samsung, OnePlus, Vivo, Oppo, Xiaomi, and other Android brands.' }
    },
    {
        path: 'windows',
        loadComponent: () => import('./pages/windows/windows.component').then(m => m.WindowsComponent),
        data: { title: 'Windows Laptop Repair', description: 'Windows laptop repair, SSD upgrades, OS installation, and hardware fixes.' }
    },
    {
        path: 'macbook',
        loadComponent: () => import('./pages/macbook/macbook.component').then(m => m.MacbookComponent),
        data: { title: 'MacBook Repair', description: 'MacBook screen replacement, keyboard fix, and logic board repairs for M1/M2 models.' }
    },
    {
        path: 'ipad',
        loadComponent: () => import('./pages/ipad/ipad.component').then(m => m.IpadComponent),
        data: { title: 'iPad Repair', description: 'iPad touch glass, LCD, and charging port repair services.' }
    },
    {
        path: 'accessories',
        loadComponent: () => import('./pages/accessories/accessories.component').then(m => m.AccessoriesComponent),
        data: { title: 'Accessories', description: 'Quality accessories for mobiles, smartwatches, and earbuds.' }
    },
    {
        path: 'booking',
        loadComponent: () => import('./pages/booking/booking.component').then(m => m.BookingComponent),
        data: { title: 'Book a Repair', description: 'Schedule your device repair appointment online at Deep Mobile Repairing Center.' }
    },
    {
        path: 'warranty',
        loadComponent: () => import('./pages/warranty/warranty.component').then(m => m.WarrantyComponent),
        data: { title: 'Warranty Policy', description: 'Learn about our 90-day warranty coverage for mobile and laptop repairs.' }
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
        data: { title: 'Check Status', description: 'Login to check the real-time status of your device repair.' }
    },
    {
        path: 'admin/bookings',
        loadComponent: () => import('./pages/admin-bookings/admin-bookings.component').then(m => m.AdminBookingsComponent),
        data: { title: 'Admin - Bookings', description: 'Manage repair bookings and appointments.' }
    },
    {
        path: '**',
        redirectTo: ''
    }
];

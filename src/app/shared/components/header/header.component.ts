import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Menu, X, Wrench, MessageCircle, ChevronDown, Phone, Home, Smartphone, CalendarCheck, User, ClipboardList, MapPin, Info } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <!-- Header -->
    <header [class]="'w-full sticky top-0 z-50 transition-all duration-300 ' + (isScrolled() ? 'bg-white/80 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4')">
      <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
        
        <!-- Logo Area -->
        <div class="flex items-center gap-3">
          <a routerLink="/" class="flex-shrink-0 group">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
              <lucide-icon [img]="WrenchIcon" class="w-5 h-5"></lucide-icon>
            </div>
          </a>
          <a routerLink="/" class="font-bold text-lg tracking-tight leading-tight text-slate-800">
            Deep Mobile<br><span class="text-xs text-blue-600 font-medium">Repairing Center</span>
          </a>
        </div>
        
        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
          <a routerLink="/" routerLinkActive="text-blue-600 font-bold" [routerLinkActiveOptions]="{exact: true}" class="hover:text-blue-600 transition-colors relative group">
            Home
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
          </a>
          
          <!-- Services Dropdown-like for Desktop -->
          <div class="relative group">
            <button class="flex items-center gap-1 hover:text-blue-600 focus:outline-none py-2 transition-colors">
              Services <lucide-icon [img]="ChevronDownIcon" class="w-3 h-3 mt-0.5 transition-transform group-hover:rotate-180"></lucide-icon>
            </button>
            <div class="absolute top-full left-1/2 -translate-x-1/2 mt-0 pt-2 w-64 hidden group-hover:block transition-all animate-in fade-in slide-in-from-top-2">
                <div class="bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 grid grid-cols-1 gap-1">
                    <a routerLink="/iphone" (click)="closeMobileNav()" class="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 rounded-xl transition-colors group/item">
                        <div class="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                            <lucide-icon [img]="SmartphoneIcon" class="w-4 h-4"></lucide-icon>
                        </div>
                        <div>
                            <p class="text-slate-900 font-bold text-xs">iPhone Repair</p>
                            <p class="text-[10px] text-slate-500">Screen, Battery, Board</p>
                        </div>
                    </a>
                    <a routerLink="/android" (click)="closeMobileNav()" class="flex items-center gap-3 px-4 py-3 hover:bg-green-50 rounded-xl transition-colors group/item">
                        <div class="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600 group-hover/item:bg-green-600 group-hover/item:text-white transition-colors">
                            <lucide-icon [img]="SmartphoneIcon" class="w-4 h-4"></lucide-icon>
                        </div>
                        <div>
                            <p class="text-slate-900 font-bold text-xs">Android Repair</p>
                            <p class="text-[10px] text-slate-500">Samsung, Vivo, OnePlus</p>
                        </div>
                    </a>
                    <a routerLink="/macbook" (click)="closeMobileNav()" class="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-xl transition-colors group/item">
                        <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover/item:bg-slate-600 group-hover/item:text-white transition-colors">
                            <lucide-icon [img]="ClipboardListIcon" class="w-4 h-4"></lucide-icon>
                        </div>
                        <div>
                            <p class="text-slate-900 font-bold text-xs">MacBook & Laptop</p>
                            <p class="text-[10px] text-slate-500">M1/M2/M3 Specialists</p>
                        </div>
                    </a>
                </div>
            </div>
          </div>

          <a routerLink="/warranty" routerLinkActive="text-blue-600 font-bold" class="hover:text-blue-600 transition-colors">Warranty</a>
          <a routerLink="/booking" routerLinkActive="bg-blue-600 text-white" class="py-2 px-5 bg-blue-50 text-blue-700 font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">Book Repair</a>
          
          <a href="https://wa.me/917405433726" target="_blank"
             class="inline-flex items-center gap-2 rounded-xl bg-green-500 text-white px-5 py-2.5 hover:bg-green-600 shadow-lg shadow-green-100 transition-all hover:-translate-y-0.5 font-bold">
             <lucide-icon [img]="MessageCircleIcon" class="w-4 h-4"></lucide-icon> WhatsApp
          </a>
        </nav>
        
        <!-- Mobile Right Actions -->
        <div class="flex items-center gap-3 md:hidden">
            <a href="https://wa.me/917405433726" target="_blank" class="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg">
                <lucide-icon [img]="MessageCircleIcon" class="w-5 h-5"></lucide-icon>
            </a>
            <button (click)="toggleMobileNav()" aria-label="Toggle Menu" class="inline-flex items-center justify-center p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors">
                <lucide-icon [img]="mobileNavOpen() ? XIcon : MenuIcon" class="w-6 h-6"></lucide-icon>
            </button>
        </div>
      </div>

      <!-- Mobile Navigation Overlay -->
      <div *ngIf="mobileNavOpen()" class="md:hidden fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm transition-opacity" (click)="closeMobileNav()"></div>

      <div [class]="'md:hidden fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-[70] shadow-2xl transition-transform duration-300 ease-in-out py-8 px-6 transform ' + (mobileNavOpen() ? 'translate-x-0' : 'translate-x-full')">
        <div class="flex items-center justify-between mb-10">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                    <lucide-icon [img]="WrenchIcon" class="w-5 h-5"></lucide-icon>
                </div>
                <span class="font-bold text-lg">Menu</span>
            </div>
            <button (click)="closeMobileNav()" class="p-2 rounded-full bg-slate-100 text-slate-500">
                <lucide-icon [img]="XIcon" class="w-5 h-5"></lucide-icon>
            </button>
        </div>

        <nav class="flex flex-col gap-2">
          <a routerLink="/" (click)="closeMobileNav()" routerLinkActive="bg-blue-50 text-blue-600 font-bold" [routerLinkActiveOptions]="{exact: true}" class="p-4 rounded-2xl flex items-center gap-4 transition-colors">
            <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 active-icon:bg-blue-600 active-icon:text-white">
                <lucide-icon [img]="HomeIcon" class="w-5 h-5"></lucide-icon>
            </div>
            Home
          </a>
          <div class="h-px bg-slate-100 my-2"></div>
          <p class="text-[10px] font-bold text-slate-400 px-4 uppercase tracking-widest mb-1">Our Services</p>
          <a routerLink="/iphone" (click)="closeMobileNav()" routerLinkActive="bg-blue-50 text-blue-600 font-bold" class="p-4 rounded-2xl flex items-center gap-4 transition-colors">
            <div class="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                <lucide-icon [img]="SmartphoneIcon" class="w-5 h-5"></lucide-icon>
            </div>
            iPhone Repair
          </a>
          <a routerLink="/android" (click)="closeMobileNav()" routerLinkActive="bg-green-50 text-green-600 font-bold" class="p-4 rounded-2xl flex items-center gap-4 transition-colors">
            <div class="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-500">
                <lucide-icon [img]="SmartphoneIcon" class="w-5 h-5"></lucide-icon>
            </div>
            Android Repair
          </a>
          <a routerLink="/macbook" (click)="closeMobileNav()" routerLinkActive="bg-slate-50 text-slate-900 font-bold" class="p-4 rounded-2xl flex items-center gap-4 transition-colors">
            <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                <lucide-icon [img]="ClipboardListIcon" class="w-5 h-5"></lucide-icon>
            </div>
            MacBook & Laptop
          </a>

          <div class="h-px bg-slate-100 my-4"></div>
          
          <a routerLink="/warranty" (click)="closeMobileNav()" routerLinkActive="text-blue-600 font-bold" class="p-4 flex items-center gap-4 text-slate-600">
            <lucide-icon [img]="InfoIcon" class="w-5 h-5"></lucide-icon> Warranty Policy
          </a>
          <a routerLink="/login" (click)="closeMobileNav()" routerLinkActive="text-blue-600 font-bold" class="p-4 flex items-center gap-4 text-slate-600">
            <lucide-icon [img]="UserIcon" class="w-5 h-5"></lucide-icon> Repair Status
          </a>

          <div class="mt-8">
            <a routerLink="/booking" (click)="closeMobileNav()" class="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-blue-600 text-white font-bold shadow-xl shadow-blue-200">
                <lucide-icon [img]="CalendarCheckIcon" class="w-5 h-5"></lucide-icon> Book Repair Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .glass {
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
  `]
})
export class HeaderComponent {
  mobileNavOpen = signal(false);
  isScrolled = signal(false);

  // Icons
  readonly MenuIcon = Menu;
  readonly XIcon = X;
  readonly WrenchIcon = Wrench;
  readonly MessageCircleIcon = MessageCircle;
  readonly ChevronDownIcon = ChevronDown;
  readonly PhoneIcon = Phone;
  readonly HeaderHomeIcon = Home; // Renamed to avoid confusion if needed, though signal-based active states are better
  readonly HomeIcon = Home;
  readonly SmartphoneIcon = Smartphone;
  readonly CalendarCheckIcon = CalendarCheck;
  readonly UserIcon = User;
  readonly ClipboardListIcon = ClipboardList;
  readonly MapPinIcon = MapPin;
  readonly InfoIcon = Info;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMobileNav(): void {
    this.mobileNavOpen.update(v => !v);
  }

  closeMobileNav(): void {
    this.mobileNavOpen.set(false);
  }
}

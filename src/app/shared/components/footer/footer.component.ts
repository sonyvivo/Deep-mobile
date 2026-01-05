import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Wrench, MapPin, Phone, Mail, Send, ShieldCheck, CreditCard, Smartphone, Facebook, Instagram, MessageCircle } from 'lucide-angular';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule],
    template: `
    <!-- Footer -->
    <footer class="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
      <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <!-- Brand & About -->
          <div class="space-y-6">
              <div class="flex items-center gap-2 group cursor-pointer" routerLink="/">
                  <div class="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                      <lucide-icon [img]="WrenchIcon" class="w-6 h-6"></lucide-icon>
                  </div>
                  <div class="leading-tight">
                      <span class="block font-bold text-xl text-white">Deep Mobile</span>
                      <span class="text-xs text-slate-400 uppercase tracking-wider">Repairing Center</span>
                  </div>
              </div>
              <p class="text-slate-400 text-sm leading-relaxed">
                  Vapi's most trusted electronics repair lab. We bring dead devices back to life with original parts and expert care.
              </p>
              <div class="flex gap-3">
                  <a href="#" class="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all hover:-translate-y-1">
                      <lucide-icon [img]="FacebookIcon" class="w-5 h-5"></lucide-icon>
                  </a>
                  <a href="#" class="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all hover:-translate-y-1">
                      <lucide-icon [img]="InstagramIcon" class="w-5 h-5"></lucide-icon>
                  </a>
                  <a href="https://wa.me/917405433726" class="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all hover:-translate-y-1">
                      <lucide-icon [img]="MessageCircleIcon" class="w-5 h-5"></lucide-icon>
                  </a>
              </div>
          </div>

          <!-- Services -->
          <div>
              <h3 class="font-bold text-white text-lg mb-6 flex items-center gap-2">
                <span class="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                Our Services
              </h3>
              <ul class="space-y-3 text-sm">
                  <li><a routerLink="/iphone" class="hover:text-blue-400 transition-colors flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors"></span> iPhone Repair</a></li>
                  <li><a routerLink="/android" class="hover:text-blue-400 transition-colors flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors"></span> Android Repair</a></li>
                  <li><a routerLink="/windows" class="hover:text-blue-400 transition-colors flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors"></span> Windows Laptop</a></li>
                  <li><a routerLink="/macbook" class="hover:text-blue-400 transition-colors flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors"></span> MacBook Repair</a></li>
                  <li><a routerLink="/ipad" class="hover:text-blue-400 transition-colors flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors"></span> iPad Repair</a></li>
                  <li><a routerLink="/accessories" class="hover:text-blue-400 transition-colors flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-blue-400 transition-colors"></span> Accessories & Gadgets</a></li>
              </ul>
          </div>

          <!-- Quick Links -->
          <div>
              <h3 class="font-bold text-white text-lg mb-6 flex items-center gap-2">
                <span class="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                Support
              </h3>
              <ul class="space-y-3 text-sm">
                  <li><a routerLink="/warranty" class="hover:text-blue-400 transition-colors">Warranty Policy</a></li>
                  <li><a routerLink="/login" class="hover:text-blue-400 transition-colors">Track Repair Status</a></li>
                  <li><a routerLink="/faq" class="hover:text-blue-400 transition-colors">Frequently Asked Questions</a></li>
                  <li><a routerLink="/" fragment="contact" class="hover:text-blue-400 transition-colors">Contact Support</a></li>
                  <li><a routerLink="/privacy" class="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              </ul>
          </div>

          <!-- Contact & Newsletter -->
          <div>
              <h3 class="font-bold text-white text-lg mb-6 flex items-center gap-2">
                <span class="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                Visit Shop
              </h3>
              <ul class="space-y-4 text-sm mb-6">
                  <li class="flex items-start gap-3 text-slate-400 group">
                      <lucide-icon [img]="MapPinIcon" class="w-5 h-5 text-blue-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform"></lucide-icon>
                      <span class="group-hover:text-slate-200 transition-colors">Shop 27, Nagarseth Chamber, Gunjan, Vapi-396191</span>
                  </li>
                  <li class="flex items-center gap-3 text-slate-400 group">
                      <lucide-icon [img]="PhoneIcon" class="w-5 h-5 text-blue-500 shrink-0 group-hover:scale-110 transition-transform"></lucide-icon>
                      <a href="tel:+917405433726" class="hover:text-white transition-colors">+91 7405433726</a>
                  </li>
                  <li class="flex items-center gap-3 text-slate-400 group">
                      <lucide-icon [img]="MailIcon" class="w-5 h-5 text-blue-500 shrink-0 group-hover:scale-110 transition-transform"></lucide-icon>
                      <a href="mailto:info@deepmobilerepairing.com" class="hover:text-white transition-colors text-xs">info&#64;deepmobile.com</a>
                  </li>
              </ul>
              <!-- Mini Newsletter -->
              <div class="bg-white/5 p-1 rounded-xl border border-white/10 flex focus-within:border-blue-500 focus-within:bg-white/10 transition-all">
                  <input type="email" placeholder="Updates via email" class="bg-transparent text-sm px-4 py-2.5 outline-none w-full text-white placeholder-slate-600">
                  <button class="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2.5 transition-all shadow-lg active:scale-95">
                      <lucide-icon [img]="SendIcon" class="w-4 h-4"></lucide-icon>
                  </button>
              </div>
          </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/5 pt-8">
          <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
              <p class="text-sm text-slate-500">© 2026 Deep Mobile Repairing. Crafted with ❤️ in Vapi.</p>
              
              <!-- Trust/Payment Icons -->
              <div class="flex items-center gap-4">
                  <span class="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">Verified Secure Lab</span>
                  <div class="flex gap-3 opacity-50 hover:opacity-100 transition-opacity">
                      <lucide-icon [img]="ShieldCheckIcon" class="w-5 h-5 text-green-500"></lucide-icon>
                      <lucide-icon [img]="CreditCardIcon" class="w-5 h-5 text-blue-400"></lucide-icon>
                      <lucide-icon [img]="SmartphoneIcon" class="w-5 h-5 text-purple-400"></lucide-icon>
                  </div>
              </div>
          </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
    readonly WrenchIcon = Wrench;
    readonly MapPinIcon = MapPin;
    readonly PhoneIcon = Phone;
    readonly MailIcon = Mail;
    readonly SendIcon = Send;
    readonly ShieldCheckIcon = ShieldCheck;
    readonly CreditCardIcon = CreditCard;
    readonly SmartphoneIcon = Smartphone;
    readonly FacebookIcon = Facebook;
    readonly InstagramIcon = Instagram;
    readonly MessageCircleIcon = MessageCircle;
}

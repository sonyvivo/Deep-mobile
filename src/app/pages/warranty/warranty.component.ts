import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ShieldCheck, CheckCircle2, XCircle, AlertTriangle } from 'lucide-angular';

@Component({
    selector: 'app-warranty',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule],
    template: `
    <section class="relative bg-green-900 text-white pt-16 pb-24 overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
      <div class="max-w-6xl mx-auto px-4 relative z-10 text-center">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-800 border border-green-700 text-green-300 text-sm font-medium mb-6">
              <lucide-icon [img]="ShieldCheckIcon" class="w-4 h-4"></lucide-icon> Warranty Policy
          </div>
          <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              90-Day <span class="text-green-400">Warranty</span>
          </h1>
          <p class="text-lg md:text-xl text-green-200 max-w-2xl mx-auto">
              We stand behind our repairs. All screen and battery replacements come with a 90-day warranty.
          </p>
      </div>
    </section>

    <section class="py-16">
      <div class="max-w-4xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div class="flex items-center gap-3 mb-4">
              <lucide-icon [img]="CheckCircle2Icon" class="w-8 h-8 text-green-500"></lucide-icon>
              <h3 class="text-xl font-bold text-slate-900">What's Covered</h3>
            </div>
            <ul class="space-y-3 text-slate-600">
              <li class="flex items-start gap-2">
                <lucide-icon [img]="CheckCircle2Icon" class="w-5 h-5 text-green-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Manufacturing defects in replacement parts</span>
              </li>
              <li class="flex items-start gap-2">
                <lucide-icon [img]="CheckCircle2Icon" class="w-5 h-5 text-green-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Screen display issues (dead pixels, touch problems)</span>
              </li>
              <li class="flex items-start gap-2">
                <lucide-icon [img]="CheckCircle2Icon" class="w-5 h-5 text-green-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Battery performance issues</span>
              </li>
              <li class="flex items-start gap-2">
                <lucide-icon [img]="CheckCircle2Icon" class="w-5 h-5 text-green-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Workmanship defects</span>
              </li>
            </ul>
          </div>
          
          <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div class="flex items-center gap-3 mb-4">
              <lucide-icon [img]="XCircleIcon" class="w-8 h-8 text-red-500"></lucide-icon>
              <h3 class="text-xl font-bold text-slate-900">Not Covered</h3>
            </div>
            <ul class="space-y-3 text-slate-600">
              <li class="flex items-start gap-2">
                <lucide-icon [img]="XCircleIcon" class="w-5 h-5 text-red-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Physical damage after repair (drops, cracks)</span>
              </li>
              <li class="flex items-start gap-2">
                <lucide-icon [img]="XCircleIcon" class="w-5 h-5 text-red-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Water or liquid damage after repair</span>
              </li>
              <li class="flex items-start gap-2">
                <lucide-icon [img]="XCircleIcon" class="w-5 h-5 text-red-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Unauthorized repairs or modifications</span>
              </li>
              <li class="flex items-start gap-2">
                <lucide-icon [img]="XCircleIcon" class="w-5 h-5 text-red-500 shrink-0 mt-0.5"></lucide-icon>
                <span>Software issues unrelated to repair</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div class="mt-8 bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
          <div class="flex items-start gap-3">
            <lucide-icon [img]="AlertTriangleIcon" class="w-6 h-6 text-yellow-600 shrink-0 mt-1"></lucide-icon>
            <div>
              <h3 class="font-bold text-yellow-800 mb-2">Important Note</h3>
              <p class="text-yellow-700 text-sm">Keep your repair receipt safe. You will need to present it to claim warranty. Warranty is valid for 90 days from the date of repair.</p>
            </div>
          </div>
        </div>
        
        <div class="mt-8 text-center">
          <a routerLink="/" fragment="contact" class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </section>
  `
})
export class WarrantyComponent {
    readonly ShieldCheckIcon = ShieldCheck;
    readonly CheckCircle2Icon = CheckCircle2;
    readonly XCircleIcon = XCircle;
    readonly AlertTriangleIcon = AlertTriangle;
}

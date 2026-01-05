import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, User, Phone, Search, ClipboardList, ArrowRight } from 'lucide-angular';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule, LucideAngularModule],
    template: `
    <section class="min-h-[80vh] flex items-center justify-center py-16 bg-slate-50">
      <div class="max-w-md mx-auto px-4 w-full">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <lucide-icon [img]="ClipboardListIcon" class="w-8 h-8 text-white"></lucide-icon>
          </div>
          <h1 class="text-3xl font-bold text-slate-900 mb-2">Track Your Repair</h1>
          <p class="text-slate-500">Enter your phone number to check repair status</p>
        </div>
        
        <div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-xl">
          <form class="space-y-6">
            <div>
              <label class="block mb-2 text-sm font-bold text-slate-700">Phone Number</label>
              <div class="relative">
                <lucide-icon [img]="PhoneIcon" class="absolute left-4 top-4 w-5 h-5 text-slate-400"></lucide-icon>
                <input type="tel" 
                       class="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                       placeholder="+91 98765 43210" 
                       required>
              </div>
            </div>
            
            <div>
              <label class="block mb-2 text-sm font-bold text-slate-700">Job Sheet ID (Optional)</label>
              <div class="relative">
                <lucide-icon [img]="SearchIcon" class="absolute left-4 top-4 w-5 h-5 text-slate-400"></lucide-icon>
                <input type="text" 
                       class="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                       placeholder="e.g. JS-2024-001">
              </div>
            </div>
            
            <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              <lucide-icon [img]="SearchIcon" class="w-5 h-5"></lucide-icon>
              Track Status
            </button>
          </form>
          
          <div class="mt-6 pt-6 border-t border-slate-100 text-center">
            <p class="text-sm text-slate-500 mb-4">Don't have a job sheet?</p>
            <a routerLink="/booking" class="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700">
              Book a Repair <lucide-icon [img]="ArrowRightIcon" class="w-4 h-4"></lucide-icon>
            </a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class LoginComponent {
    readonly UserIcon = User;
    readonly PhoneIcon = Phone;
    readonly SearchIcon = Search;
    readonly ClipboardListIcon = ClipboardList;
    readonly ArrowRightIcon = ArrowRight;
}

import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  CalendarCheck,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  ChevronLeft,
  Send,
  CheckCircle2,
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  ShieldCheck,
  Star,
  User,
  MessageCircle
} from 'lucide-angular';
import { BookingService } from '../../shared/services/booking.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  template: `
    <section class="relative bg-slate-900 text-white pt-20 pb-24 overflow-hidden">
      <!-- Premium Background Decor -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent)] pointer-events-none"></div>
      <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      
      <div class="max-w-6xl mx-auto px-4 relative z-10 text-center">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 animate-in fade-in slide-in-from-bottom-2">
              <lucide-icon [img]="ShieldCheckIcon" class="w-4 h-4"></lucide-icon> Certified Repair Center
          </div>
          <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-6 animate-in fade-in slide-in-from-bottom-4">
              Book Your <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Expert Repair</span>
          </h1>
          <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-6 italic">
            "Vapi's most trusted repair lab for premium electronics."
          </p>
      </div>
    </section>

    <section class="py-16 bg-slate-50 relative -mt-12 rounded-t-[3rem] z-20 page-entrance">
      <div class="max-w-4xl mx-auto px-4">
        
        <!-- Step Progress Indicator -->
        <div class="flex items-center justify-between mb-12 max-w-md mx-auto relative px-4">
            <div class="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-slate-200"></div>
            <div [class]="'absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-blue-600 transition-all duration-700 ease-out ' + getStepProgressClass()"></div>
            
            <div *ngFor="let s of [1, 2, 3]; let i = index" class="relative z-10">
                <div [class]="'w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ' + (currentStep() >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110' : 'bg-white text-slate-400 border border-slate-200')">
                    <lucide-icon *ngIf="currentStep() > s" [img]="CheckCircle2Icon" class="w-5 h-5"></lucide-icon>
                    <span *ngIf="currentStep() <= s">{{s}}</span>
                </div>
                <span class="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-slate-400 w-max" 
                      [class.text-blue-600]="currentStep() >= s">
                  {{['Device', 'Details', 'Schedule'][i]}}
                </span>
            </div>
        </div>

        <div class="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-slate-200/60 border border-slate-100 mt-8">
          
          <!-- Step 1: Device Selection -->
          <div *ngIf="currentStep() === 1" class="animate-in fade-in slide-in-from-right-4 duration-500">
              <div class="mb-10">
                <h2 class="text-2xl font-black text-slate-900 mb-2">What are we fixing today?</h2>
                <p class="text-slate-500">Pick the device that needs some love.</p>
              </div>
              
              <div class="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  <button *ngFor="let device of devices" 
                          (click)="selectDevice(device.name)"
                          [class]="'group p-8 rounded-[2rem] border-2 transition-all text-center relative overflow-hidden ' + (deviceType() === device.name ? 'border-blue-600 bg-blue-50/50 ring-4 ring-blue-500/10' : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50 shadow-sm')">
                      <div [class]="'w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-all duration-500 ' + (deviceType() === device.name ? 'bg-blue-600 text-white rotate-6 scale-110' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 group-hover:-rotate-3')">
                          <lucide-icon [img]="device.icon" class="w-8 h-8"></lucide-icon>
                      </div>
                      <span [class]="'font-black text-sm uppercase tracking-wider block ' + (deviceType() === device.name ? 'text-blue-700' : 'text-slate-600')">{{device.name}}</span>
                      
                      <!-- Selection Badge -->
                      <div *ngIf="deviceType() === device.name" class="absolute top-4 right-4 text-blue-600">
                        <lucide-icon [img]="CheckCircle2Icon" class="w-6 h-6"></lucide-icon>
                      </div>
                  </button>
              </div>

              <div class="mt-12 flex justify-end">
                  <button (click)="nextStep()" [disabled]="!deviceType()" class="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-xl shadow-blue-200 disabled:opacity-50 disabled:shadow-none hover:-translate-y-1">
                      Next Step <lucide-icon [img]="ChevronRightIcon" class="w-5 h-5"></lucide-icon>
                  </button>
              </div>
          </div>

          <!-- Step 2: Details -->
          <div *ngIf="currentStep() === 2" class="animate-in fade-in slide-in-from-right-4 duration-500">
              <div class="mb-10">
                <h2 class="text-2xl font-black text-slate-900 mb-2">Tell us about the issue</h2>
                <p class="text-slate-500">Your information is safe with us.</p>
              </div>
              
              <div class="grid md:grid-cols-2 gap-8 mb-10">
                  <div class="space-y-3">
                      <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Full Name</label>
                      <div class="relative group">
                          <lucide-icon [img]="UserIcon" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors"></lucide-icon>
                          <input type="text" [(ngModel)]="bookingData.fullName" class="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-700 placeholder-slate-300 shadow-inner" placeholder="Deep Gupta">
                      </div>
                  </div>
                  <div class="space-y-3">
                      <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">WhatsApp Number</label>
                      <div class="relative group">
                          <lucide-icon [img]="PhoneIcon" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors"></lucide-icon>
                          <input type="tel" [(ngModel)]="bookingData.phoneNumber" class="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-700 placeholder-slate-300 shadow-inner" placeholder="+91 74054 33726">
                      </div>
                  </div>
              </div>

              <div class="space-y-3 mb-10">
                  <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">What's the problem?</label>
                  <textarea [(ngModel)]="bookingData.issue" class="w-full p-6 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all h-40 font-medium text-slate-700 placeholder-slate-300 shadow-inner resize-none" placeholder="Explain what's wrong (e.g., iPhone 13 Pro display is flickering, need battery replacement for Samsung S21...)"></textarea>
              </div>

              <div class="flex items-center justify-between mt-12">
                  <button (click)="prevStep()" class="flex items-center gap-3 text-slate-400 hover:text-blue-600 font-black transition-all group">
                      <lucide-icon [img]="ChevronLeftIcon" class="w-5 h-5 group-hover:-translate-x-1 transition-transform"></lucide-icon> Back
                  </button>
                  <button (click)="nextStep()" [disabled]="!bookingData.fullName || !bookingData.phoneNumber" class="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-[1.5rem] font-black transition-all shadow-xl shadow-blue-200 disabled:opacity-50 disabled:shadow-none hover:-translate-y-1">
                      Final Step <lucide-icon [img]="ChevronRightIcon" class="w-5 h-5"></lucide-icon>
                  </button>
              </div>
          </div>

          <!-- Step 3: Schedule -->
          <div *ngIf="currentStep() === 3" class="animate-in fade-in slide-in-from-right-4 duration-500">
              <div class="mb-10 text-center md:text-left">
                <h2 class="text-2xl font-black text-slate-900 mb-2">When should we expect you?</h2>
                <p class="text-slate-500">Appointments skip the queue.</p>
              </div>
              
              <div class="max-w-md mx-auto mb-10">
                  <div class="space-y-3">
                      <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Visit Date</label>
                      <div class="relative group">
                          <lucide-icon [img]="CalendarIcon" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors"></lucide-icon>
                          <input type="date" [(ngModel)]="bookingData.date" class="w-full pl-14 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all cursor-pointer font-bold text-slate-700">
                      </div>
                  </div>
              </div>

              <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[2rem] p-8 mb-10 border border-blue-100 flex flex-col md:flex-row items-center gap-6">
                  <div class="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-blue-600 shrink-0 shadow-lg border border-blue-50/50">
                      <lucide-icon [img]="ShieldCheckIcon" class="w-8 h-8"></lucide-icon>
                  </div>
                  <div class="text-center md:text-left">
                      <p class="text-slate-900 font-black mb-1 uppercase tracking-wider text-xs">Deep Mobile Protection</p>
                      <p class="text-slate-600 text-sm leading-relaxed font-medium">No hidden charges. 100% genuine parts with a 90-day money-back guarantee if you're not satisfied.</p>
                  </div>
              </div>

              <div class="flex items-center justify-between mt-12">
                  <button (click)="prevStep()" class="flex items-center gap-4 text-slate-400 hover:text-blue-600 font-black transition-all group">
                      <lucide-icon [img]="ChevronLeftIcon" class="w-5 h-5 group-hover:-translate-x-1 transition-transform"></lucide-icon> Back
                  </button>
                  <button (click)="onFinalSubmit()" [disabled]="!bookingData.date" class="flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white px-12 py-6 rounded-[2rem] font-black transition-all shadow-2xl shadow-green-200 group hover:-translate-y-1 active:scale-95">
                      <lucide-icon [img]="WhatsAppIcon" class="w-6 h-6 group-hover:rotate-12 transition-transform"></lucide-icon>
                      Confirm Booking
                  </button>
              </div>
          </div>
        </div>
        
        <!-- Trust Markers -->
        <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div class="flex items-center gap-5 group">
            <div class="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 transition-all shadow-xl shadow-slate-200/50 border border-white">
                <lucide-icon [img]="MapPinIcon" class="w-7 h-7"></lucide-icon>
            </div>
            <div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Our Location</p>
                <p class="text-slate-800 font-black text-sm">Gunjan, Vapi</p>
            </div>
          </div>
          <div class="flex items-center gap-5 group">
            <div class="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:bg-green-500 group-hover:text-white group-hover:rotate-6 transition-all shadow-xl shadow-slate-200/50 border border-white">
                <lucide-icon [img]="PhoneIcon" class="w-7 h-7"></lucide-icon>
            </div>
            <div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Direct Help</p>
                <p class="text-slate-800 font-black text-sm">+91 74054 33726</p>
            </div>
          </div>
          <div class="flex items-center gap-5 group">
            <div class="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:bg-amber-500 group-hover:text-white group-hover:rotate-6 transition-all shadow-xl shadow-slate-200/50 border border-white">
                <lucide-icon [img]="StarIcon" class="w-7 h-7"></lucide-icon>
            </div>
            <div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Trust Score</p>
                <p class="text-slate-800 font-black text-sm">4.9/5 Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    `
})
export class BookingComponent {
  private bookingService = inject(BookingService);

  // UI State
  currentStep = signal(1);
  deviceType = signal('');

  bookingData = {
    fullName: '',
    phoneNumber: '',
    issue: '',
    date: ''
  };

  // Icons
  readonly CalendarCheckIcon = CalendarCheck;
  readonly CalendarIcon = CalendarCheck;
  readonly PhoneIcon = Phone;
  readonly MapPinIcon = MapPin;
  readonly ClockIcon = Clock;
  readonly ChevronRightIcon = ChevronRight;
  readonly ChevronLeftIcon = ChevronLeft;
  readonly SendIcon = Send;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly SmartphoneIcon = Smartphone;
  readonly LaptopIcon = Laptop;
  readonly TabletIcon = Tablet;
  readonly HeadphonesIcon = Headphones;
  readonly ShieldCheckIcon = ShieldCheck;
  readonly WhatsAppIcon = MessageCircle;
  readonly UserIcon = User;
  readonly StarIcon = Star;

  devices = [
    { name: 'iPhone', icon: Smartphone },
    { name: 'Android', icon: Smartphone },
    { name: 'MacBook', icon: Laptop },
    { name: 'Windows', icon: Laptop },
    { name: 'iPad', icon: Tablet },
    { name: 'Other', icon: Headphones }
  ];

  getStepProgressClass(): string {
    if (this.currentStep() === 1) return 'w-0';
    if (this.currentStep() === 2) return 'w-1/2';
    return 'w-full';
  }

  selectDevice(name: string): void {
    this.deviceType.set(name);
  }

  nextStep(): void {
    if (this.currentStep() < 3) {
      this.currentStep.update(s => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  prevStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async onFinalSubmit(): Promise<void> {
    if (!this.bookingData.phoneNumber || this.bookingData.phoneNumber.length < 10) {
      alert('Please enter a valid 10-digit WhatsApp number.');
      return;
    }

    // Save to database
    await this.bookingService.createBooking({
      fullName: this.bookingData.fullName,
      phoneNumber: this.bookingData.phoneNumber,
      deviceType: this.deviceType(),
      issue: this.bookingData.issue,
      date: this.bookingData.date
    });

    const message = `*Expert Repair Booking*%0A%0A` +
      `*Customer:* ${this.bookingData.fullName}%0A` +
      `*Phone:* ${this.bookingData.phoneNumber}%0A` +
      `*Device:* ${this.deviceType()}%0A` +
      `*Issue:* ${this.bookingData.issue}%0A` +
      `*Preferred Date:* ${this.bookingData.date}%0A%0A` +
      `Sent via Deep Mobile Web Booking`;

    window.open(`https://wa.me/917405433726?text=${message}`, '_blank');
  }
}

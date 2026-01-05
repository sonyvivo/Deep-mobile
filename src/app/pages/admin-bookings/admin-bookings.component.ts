import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../shared/services/booking.service';
import { Booking } from '../../core/models/booking.model';
import {
    LucideAngularModule,
    Search,
    Filter,
    MoreVertical,
    CheckCircle,
    Clock,
    XCircle,
    Wrench,
    Smartphone,
    Laptop,
    Tablet,
    Headphones,
    Calendar,
    Phone,
    User,
    ExternalLink,
    ChevronDown
} from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-admin-bookings',
    standalone: true,
    imports: [CommonModule, LucideAngularModule, FormsModule],
    template: `
    <div class="min-h-screen bg-slate-50 pt-24 pb-12 px-4 md:px-8">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 class="text-3xl font-black text-slate-900 tracking-tight">Booking Dashboard</h1>
            <p class="text-slate-500 font-medium">Manage and track your expert repair requests.</p>
          </div>
          
          <div class="flex items-center gap-3">
            <div class="relative group">
              <lucide-icon [img]="SearchIcon" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors"></lucide-icon>
              <input type="text" 
                     [(ngModel)]="searchTerm"
                     placeholder="Search by name, phone, or ID..." 
                     class="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all w-full md:w-80 shadow-sm font-medium">
            </div>
            
            <button class="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm text-slate-600 font-bold">
              <lucide-icon [img]="FilterIcon" class="w-4 h-4"></lucide-icon>
              <span>Filter</span>
            </button>
          </div>
        </div>

        <!-- Stats Overview -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div *ngFor="let stat of stats()" class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div [class]="'w-12 h-12 rounded-xl flex items-center justify-center ' + stat.color">
              <lucide-icon [img]="stat.icon" class="w-6 h-6"></lucide-icon>
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{stat.label}}</p>
              <p class="text-2xl font-black text-slate-900">{{stat.value}}</p>
            </div>
          </div>
        </div>

        <!-- Bookings Table -->
        <div class="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50/50 border-bottom border-slate-100">
                  <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer & ID</th>
                  <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Device & Issue</th>
                  <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Scheduled Date</th>
                  <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                  <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50">
                <tr *ngFor="let booking of filteredBookings()" class="hover:bg-slate-50/50 transition-colors group">
                  <td class="px-6 py-6">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                        <lucide-icon [img]="UserIcon" class="w-5 h-5"></lucide-icon>
                      </div>
                      <div>
                        <p class="font-black text-slate-900">{{booking.fullName}}</p>
                        <p class="text-xs text-slate-400 font-bold">{{booking.id}} • {{booking.phoneNumber}}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-6">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                        <lucide-icon [img]="getDeviceIcon(booking.deviceType)" class="w-4 h-4"></lucide-icon>
                      </div>
                      <div class="max-w-[200px]">
                        <p class="font-bold text-slate-800 text-sm">{{booking.deviceType}}</p>
                        <p class="text-xs text-slate-500 truncate">{{booking.issue}}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-6">
                    <div class="flex items-center gap-2 text-slate-600">
                      <lucide-icon [img]="CalendarIcon" class="w-4 h-4"></lucide-icon>
                      <span class="text-sm font-bold">{{booking.date | date:'mediumDate'}}</span>
                    </div>
                  </td>
                  <td class="px-6 py-6">
                    <div class="relative inline-block text-left">
                      <button (click)="toggleBookingActions(booking.id)" 
                              [class]="'flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border ' + getStatusClass(booking.status)">
                        <lucide-icon [img]="getStatusIcon(booking.status)" class="w-3 h-3"></lucide-icon>
                        {{booking.status}}
                        <lucide-icon [img]="ChevronDownIcon" class="w-3 h-3 opacity-50"></lucide-icon>
                      </button>
                      
                      <!-- Status Dropdown -->
                      <div *ngIf="activeBookingActions() === booking.id" 
                           class="absolute mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                          <button *ngFor="let s of statusOptions" 
                                  (click)="updateStatus(booking.id, s.value)"
                                  class="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 flex items-center gap-3 transition-colors">
                              <div [class]="'w-2 h-2 rounded-full ' + s.color"></div>
                              <span class="text-xs font-bold text-slate-700 capitalize">{{s.value}}</span>
                          </button>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-6 text-right">
                    <div class="flex items-center justify-end gap-2">
                      <button (click)="openWhatsApp(booking)" class="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors" title="Contact on WhatsApp">
                        <lucide-icon [img]="PhoneIcon" class="w-5 h-5"></lucide-icon>
                      </button>
                      <button (click)="deleteBooking(booking.id)" class="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <lucide-icon [img]="XCircleIcon" class="w-5 h-5"></lucide-icon>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr *ngIf="filteredBookings().length === 0">
                  <td colspan="5" class="px-6 py-20 text-center">
                    <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 border border-slate-100">
                      <lucide-icon [img]="FilterIcon" class="w-10 h-10"></lucide-icon>
                    </div>
                    <p class="text-slate-500 font-bold">No bookings found matched your criteria.</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Dropdown Backdrop -->
    <div *ngIf="activeBookingActions()" 
         (click)="activeBookingActions.set(null)" 
         class="fixed inset-0 z-40 bg-transparent"></div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class AdminBookingsComponent {
    private bookingService = inject(BookingService);

    searchTerm = '';
    activeBookingActions = signal<string | null>(null);

    statusOptions: { value: Booking['status'], color: string }[] = [
        { value: 'pending', color: 'bg-amber-500' },
        { value: 'repairing', color: 'bg-blue-500' },
        { value: 'completed', color: 'bg-green-500' },
        { value: 'cancelled', color: 'bg-red-500' }
    ];

    readonly SearchIcon = Search;
    readonly FilterIcon = Filter;
    readonly UserIcon = User;
    readonly CalendarIcon = Calendar;
    readonly PhoneIcon = Phone;
    readonly XCircleIcon = XCircle;
    readonly ChevronDownIcon = ChevronDown;

    bookings = this.bookingService.bookings;

    filteredBookings = computed(() => {
        const term = this.searchTerm.toLowerCase().trim();
        if (!term) return this.bookings();

        return this.bookings().filter(b =>
            b.fullName.toLowerCase().includes(term) ||
            b.phoneNumber.includes(term) ||
            b.id.toLowerCase().includes(term) ||
            b.deviceType.toLowerCase().includes(term)
        );
    });

    stats = computed(() => {
        const list = this.bookings();
        return [
            { label: 'Total Requests', value: list.length, icon: Wrench, color: 'bg-blue-50 text-blue-600' },
            { label: 'Pending', value: list.filter(b => b.status === 'pending').length, icon: Clock, color: 'bg-amber-50 text-amber-600' },
            { label: 'In Progress', value: list.filter(b => b.status === 'repairing').length, icon: Smartphone, color: 'bg-indigo-50 text-indigo-600' },
            { label: 'Completed', value: list.filter(b => b.status === 'completed').length, icon: CheckCircle, color: 'bg-green-50 text-green-600' }
        ];
    });

    toggleBookingActions(id: string) {
        if (this.activeBookingActions() === id) {
            this.activeBookingActions.set(null);
        } else {
            this.activeBookingActions.set(id);
        }
    }

    updateStatus(id: string, status: Booking['status']) {
        this.bookingService.updateBookingStatus(id, status);
        this.activeBookingActions.set(null);
    }

    deleteBooking(id: string) {
        if (confirm('Are you sure you want to delete this booking?')) {
            this.bookingService.deleteBooking(id);
        }
    }

    openWhatsApp(booking: Booking) {
        const message = `Hello ${booking.fullName}, regarding your ${booking.deviceType} repair (ID: ${booking.id})...`;
        window.open(`https://wa.me/${booking.phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    }

    getDeviceIcon(type: string) {
        const t = type.toLowerCase();
        if (t.includes('phone') || t.includes('iphone') || t.includes('android')) return Smartphone;
        if (t.includes('mac') || t.includes('windows') || t.includes('laptop')) return Laptop;
        if (t.includes('ipad') || t.includes('tablet')) return Tablet;
        return Headphones;
    }

    getStatusClass(status: Booking['status']): string {
        switch (status) {
            case 'pending': return 'bg-amber-50 text-amber-600 border-amber-200';
            case 'repairing': return 'bg-blue-50 text-blue-600 border-blue-200';
            case 'completed': return 'bg-green-50 text-green-600 border-green-200';
            case 'cancelled': return 'bg-red-50 text-red-600 border-red-200';
            default: return 'bg-slate-50 text-slate-600 border-slate-200';
        }
    }

    getStatusIcon(status: Booking['status']) {
        switch (status) {
            case 'pending': return Clock;
            case 'repairing': return Wrench;
            case 'completed': return CheckCircle;
            case 'cancelled': return XCircle;
            default: return Clock;
        }
    }
}

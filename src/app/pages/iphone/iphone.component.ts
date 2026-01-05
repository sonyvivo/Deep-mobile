import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ICONS, SERVICE_DETAILS } from '../../shared/constants/content';

@Component({
    selector: 'app-iphone',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule],
    templateUrl: './iphone.component.html'
})
export class IphoneComponent {
    // Icons
    readonly icons: any = ICONS;

    // Service Data
    data = SERVICE_DETAILS['iphone'];

    // UI State
    activeTabId = signal(this.data.tabs[0].id);

    // Computed Data
    activeTab = computed(() =>
        this.data.tabs.find((t: any) => t.id === this.activeTabId()) || this.data.tabs[0]
    );

    setActiveTab(tabId: string): void {
        this.activeTabId.set(tabId);
    }

    getTabBgClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'bg-blue-50',
            green: 'bg-green-50',
            purple: 'bg-purple-50',
            orange: 'bg-orange-50',
            slate: 'bg-slate-50',
            indigo: 'bg-indigo-50',
            pink: 'bg-pink-50'
        };
        return colors[color] || 'bg-blue-50';
    }

    getTabIconClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'text-blue-600',
            green: 'text-green-600',
            purple: 'text-purple-600',
            orange: 'text-orange-600',
            slate: 'text-slate-600',
            indigo: 'text-indigo-600',
            pink: 'text-pink-600'
        };
        return colors[color] || 'text-blue-600';
    }

    getCheckIconClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'text-blue-500',
            green: 'text-green-500',
            purple: 'text-purple-500',
            orange: 'text-orange-500',
            slate: 'text-slate-500',
            indigo: 'text-indigo-500',
            pink: 'text-pink-500'
        };
        return colors[color] || 'text-blue-500';
    }

    getAccentClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'text-blue-600',
            green: 'text-green-600',
            purple: 'text-purple-600',
            orange: 'text-orange-600',
            slate: 'text-slate-600',
            indigo: 'text-indigo-600',
            pink: 'text-pink-600'
        };
        return colors[color] || 'text-blue-600';
    }

    getWhatsAppLink(type: string): string {
        const message = `I need a quote for ${this.data.title} - ${type}`;
        return `https://wa.me/917405433726?text=${encodeURIComponent(message)}`;
    }
}

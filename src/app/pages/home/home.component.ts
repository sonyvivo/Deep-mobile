import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ICONS, DEVICE_DATA, SERVICES, FAQS, TESTIMONIALS, BRANDS, ISSUES, REPAIR_PROCESS } from '../../shared/constants/content';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, LucideAngularModule],
    templateUrl: './home.component.html'
})
export class HomeComponent {
    // Icons
    readonly PhoneCallIcon = ICONS.PhoneCall;
    readonly ClockIcon = ICONS.Clock;
    readonly ShieldCheckIcon = ICONS.ShieldCheck;
    readonly CheckCircleIcon = ICONS.CheckCircle;
    readonly DatabaseIcon = ICONS.Database;
    readonly SmartphoneIcon = ICONS.Smartphone;
    readonly CpuIcon = ICONS.Cpu;
    readonly LaptopIcon = ICONS.Laptop;
    readonly MonitorIcon = ICONS.Monitor;
    readonly TabletIcon = ICONS.Tablet;
    readonly HeadphonesIcon = ICONS.Headphones;
    readonly MapPinIcon = ICONS.MapPin;
    readonly PhoneIcon = ICONS.Phone;
    readonly ArrowRightIcon = ICONS.ArrowRight;
    readonly SendIcon = ICONS.Send;
    readonly ChevronDownIcon = ICONS.ChevronDown;
    readonly UserCheckIcon = ICONS.UserCheck;
    readonly ZapIcon = ICONS.Zap;
    readonly BadgeIndianRupeeIcon = ICONS.BadgeIndianRupee;
    readonly CheckCircle2Icon = ICONS.CheckCircle2;
    readonly StarIcon = ICONS.Star;
    readonly WrenchIcon = ICONS.Wrench;
    readonly MailIcon = ICONS.Mail;
    readonly FacebookIcon = ICONS.Facebook;
    readonly InstagramIcon = ICONS.Instagram;
    readonly MessageCircleIcon = ICONS.MessageCircle;
    readonly CreditCardIcon = ICONS.CreditCard;
    readonly SearchIcon = ICONS.Search;

    repairProcess = REPAIR_PROCESS;

    // Form data
    firstName = signal('');
    lastName = signal('');
    phoneNumber = signal('');
    deviceBrand = signal('');
    deviceModel = signal('');
    customModel = signal('');
    issueType = signal('');
    customIssue = signal('');
    showCustomModel = signal(false);
    showCustomIssue = signal(false);

    // FAQ state
    openFaq = signal<number | null>(null);

    // Data from content constant
    deviceData = DEVICE_DATA;
    availableModels = signal<string[]>([]);
    services = SERVICES;
    faqs = FAQS;
    testimonials = TESTIMONIALS;
    brands = BRANDS;
    issues = ISSUES;

    onBrandChange(brand: string): void {
        this.deviceBrand.set(brand);
        this.deviceModel.set('');
        this.showCustomModel.set(false);
        this.customModel.set('');

        if (brand && this.deviceData[brand]) {
            this.availableModels.set([...this.deviceData[brand], 'Other']);
        } else {
            this.availableModels.set(['Other']);
        }
    }

    onModelChange(model: string): void {
        this.deviceModel.set(model);
        if (model === 'Other') {
            this.showCustomModel.set(true);
        } else {
            this.showCustomModel.set(false);
            this.customModel.set('');
        }
    }

    onIssueChange(issue: string): void {
        this.issueType.set(issue);
        if (issue === 'Other') {
            this.showCustomIssue.set(true);
        } else {
            this.showCustomIssue.set(false);
            this.customIssue.set('');
        }
    }

    toggleFaq(index: number): void {
        if (this.openFaq() === index) {
            this.openFaq.set(null);
        } else {
            this.openFaq.set(index);
        }
    }

    sendQuoteToWhatsApp(event: Event): void {
        event.preventDefault();

        // Basic validation
        if (!this.phoneNumber() || this.phoneNumber().length < 10) {
            alert('Please enter a valid 10-digit WhatsApp number.');
            return;
        }

        const modelToSend = this.deviceModel() === 'Other' ? this.customModel() : this.deviceModel();
        const issueToSend = this.issueType() === 'Other' ? this.customIssue() : this.issueType();

        const message = `*New Quote Request from Website*%0A%0A` +
            `*Name:* ${this.firstName()} ${this.lastName()}%0A` +
            `*Phone:* ${this.phoneNumber()}%0A` +
            `*Brand:* ${this.deviceBrand()}%0A` +
            `*Model:* ${modelToSend}%0A` +
            `*Issue:* ${issueToSend}`;

        window.open(`https://wa.me/917405433726?text=${message}`, '_blank');
    }

    getServiceBgClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'bg-blue-50 group-hover:bg-blue-600',
            green: 'bg-green-50 group-hover:bg-green-600',
            indigo: 'bg-indigo-50 group-hover:bg-indigo-600',
            slate: 'bg-slate-100 group-hover:bg-slate-800',
            pink: 'bg-pink-50 group-hover:bg-pink-600',
            orange: 'bg-orange-50 group-hover:bg-orange-600'
        };
        return colors[color] || 'bg-blue-50';
    }

    getServiceIconClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'text-blue-600 group-hover:text-white',
            green: 'text-green-600 group-hover:text-white',
            indigo: 'text-indigo-600 group-hover:text-white',
            slate: 'text-slate-700 group-hover:text-white',
            pink: 'text-pink-600 group-hover:text-white',
            orange: 'text-orange-600 group-hover:text-white'
        };
        return colors[color] || 'text-blue-600';
    }

    getTestimonialBgClass(color: string): string {
        const colors: { [key: string]: string } = {
            blue: 'bg-blue-200 text-blue-700',
            green: 'bg-green-200 text-green-700',
            orange: 'bg-orange-200 text-orange-700'
        };
        return colors[color] || 'bg-blue-200 text-blue-700';
    }
}

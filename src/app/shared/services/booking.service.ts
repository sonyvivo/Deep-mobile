import { Injectable, signal, computed } from '@angular/core';
import { Booking } from '../../core/models/booking.model';

@Injectable({
    providedIn: 'root'
})
export class BookingService {
    private readonly STORAGE_KEY = 'deep_mobile_fixer_bookings';

    // Use a signal for the bookings list to enable reactivity across the app
    private bookingsSignal = signal<Booking[]>(this.loadFromStorage());

    // Public readonly access to current bookings
    bookings = computed(() => this.bookingsSignal());

    constructor() { }

    /**
     * Save a new booking
     */
    async createBooking(bookingData: Omit<Booking, 'id' | 'status' | 'createdAt'>): Promise<Booking> {
        const newBooking: Booking = {
            ...bookingData,
            id: this.generateId(),
            status: 'pending',
            createdAt: Date.now()
        };

        const currentBookings = this.bookingsSignal();
        const updatedBookings = [newBooking, ...currentBookings];

        this.saveToStorage(updatedBookings);
        this.bookingsSignal.set(updatedBookings);

        return newBooking;
    }

    /**
     * Update the status of a booking
     */
    updateBookingStatus(id: string, status: Booking['status']): void {
        const updatedBookings = this.bookingsSignal().map(b =>
            b.id === id ? { ...b, status } : b
        );

        this.saveToStorage(updatedBookings);
        this.bookingsSignal.set(updatedBookings);
    }

    /**
     * Remove a booking
     */
    deleteBooking(id: string): void {
        const updatedBookings = this.bookingsSignal().filter(b => b.id !== id);

        this.saveToStorage(updatedBookings);
        this.bookingsSignal.set(updatedBookings);
    }

    private loadFromStorage(): Booking[] {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    }

    private saveToStorage(bookings: Booking[]): void {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(bookings));
    }

    private generateId(): string {
        return 'JS-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }
}

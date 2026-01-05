export interface Booking {
    id: string;
    fullName: string;
    phoneNumber: string;
    deviceType: string;
    issue: string;
    date: string;
    status: 'pending' | 'repairing' | 'completed' | 'cancelled';
    createdAt: number;
}

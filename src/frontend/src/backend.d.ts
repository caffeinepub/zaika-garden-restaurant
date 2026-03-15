import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Booking {
    id: bigint;
    date: Time;
    specialRequests?: string;
    time: string;
    guestName: string;
    partySize: bigint;
    phoneNumber: string;
}
export interface ContactMessage {
    message: string;
    timestamp: Time;
    senderName: string;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllBookings(): Promise<Array<Booking>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getBookingById(id: bigint): Promise<Booking>;
    makeBooking(guestName: string, phoneNumber: string, date: Time, time: string, partySize: bigint, specialRequests: string | null): Promise<bigint>;
    submitContactMessage(senderName: string, phone: string, message: string): Promise<void>;
}

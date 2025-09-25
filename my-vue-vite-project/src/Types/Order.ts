import type { CartItemProduct } from "./CartItemProduct";

export interface Order {
    customer: Customer;
    payment: Payment;
    promoCode: string;
    agreeWithTerms: boolean;
    productsList: CartItemProduct[];
}

export interface Customer {
    fullName: string;
    birthDate: Date | null;
    address: string;
};

export interface Payment {
    cardNumber: string;
    cardExpiry: string;
    cardCvv: string;
}
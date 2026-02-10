export const OrderStatus = {
    PENDING: 'Pending',
    ACCEPTED: 'Accepted',
    PICKED_UP: 'Picked Up',
    IN_TRANSIT: 'In Transit',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled'
} as const;

export type OrderStatusType = typeof OrderStatus[keyof typeof OrderStatus];

export function generateTrackingId(): string {
    // Format: GD-ORD-XXXXXX (6 random chars)
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // No I, O, 1, 0 to avoid confusion
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `GD-ORD-${result}`;
}

export interface Order {
    orderId: string; // The visible tracking ID
    userId: string;
    userEmail: string;
    createdAt: any; // Firestore Timestamp

    // Route Details
    fromLocation: string;
    toLocation: string;
    distance: number;
    weight: number;

    // Pricing & Service
    price: number;
    serviceName: string;
    pricingTier: string;

    // Status
    status: OrderStatusType;
    estimatedDelivery: string; // ISO Date string or description
}

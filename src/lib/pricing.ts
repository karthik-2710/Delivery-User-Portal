export type PricingTier = 'standard' | 'express' | 'railway' | 'business';

export function calculatePricing(distanceKm: number, weightKg: number, tier: PricingTier): number {
    let ratePerKg = 0;

    switch (tier) {
        case 'express':
            if (distanceKm < 50) ratePerKg = 65;
            else if (distanceKm <= 200) ratePerKg = 105;
            else ratePerKg = 155;
            break;

        case 'railway':
            // Lower rates for bulky/slow transport
            if (distanceKm < 50) ratePerKg = 15;
            else if (distanceKm <= 200) ratePerKg = 30;
            else ratePerKg = 50;
            break;

        case 'business':
            // Business rates - slightly discounted from standard for volume, but using standard base for now
            // Logic can be customized. For now, matching standard but we can add volume discounts later.
            if (distanceKm < 50) ratePerKg = 25;
            else if (distanceKm <= 200) ratePerKg = 45;
            else ratePerKg = 65;
            // Apply 10% discount for business
            const basePrice = Math.floor(distanceKm * 0.5 + (ratePerKg * weightKg));
            return Math.floor(basePrice * 0.9);

        case 'standard':
        default:
            if (distanceKm < 50) ratePerKg = 25;
            else if (distanceKm <= 200) ratePerKg = 45;
            else ratePerKg = 65;
            break;
    }

    // Base formula: Distance * 0.5 + (Rate * Weight)
    return Math.floor(distanceKm * 0.5 + (ratePerKg * weightKg));
}

export function getTierDisplayName(tier: PricingTier): string {
    switch (tier) {
        case 'express': return 'Express Priority';
        case 'railway': return 'Railway Cargo';
        case 'business': return 'Business Regular';
        default: return 'Standard Delivery';
    }
}

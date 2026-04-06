<?php

namespace App\Helpers;

class Currency
{
    /**
     * Format amount as Indian Rupee (₹) with proper grouping
     * Example: 5599 => ₹5,599
     */
    public static function format(
        float|int|null $amount,
        bool $withSymbol = true
    ): string {
        if ($amount === null) {
            return $withSymbol ? '₹0' : '0';
        }

        $formatted = number_format((float) $amount, 0, '.', ',');

        return $withSymbol ? '₹' . $formatted : $formatted;
    }

    /**
     * Format price for admin / table usage
     */
    public static function admin(float|int|null $amount): string
    {
        return self::format($amount);
    }

    /**
     * Format price for frontend / API (no HTML)
     */
    public static function frontend(float|int|null $amount): string
    {
        return self::format($amount);
    }

    /**
     * Calculate offer percentage
     */
    public static function offerPercentage(
        float|int|null $mrp,
        float|int|null $offer
    ): int {
        if (!$mrp || !$offer || $offer >= $mrp) {
            return 0;
        }

        return (int) round((($mrp - $offer) / $mrp) * 100);
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ProductsTableSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        DB::table('products')->insert([

            // ================= UPS =================
            [
                'name' => 'FOXIN 600VA FPS-755 UPS (S/N: FPS755V102508247)',
                'category' => 'UPS',
                'price' => 4999,
                'short_description' => '600VA UPS power backup',
                'full_description' => 'FOXIN FPS-755 600VA UPS for desktops and office systems.',
                'image' => 'products/foxin-fps755.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'FOXIN FPS-755 UPS (S/N: FPS755V102505573)',
                'category' => 'UPS',
                'price' => 4999,
                'short_description' => 'Reliable UPS for desktop',
                'full_description' => 'FOXIN FPS-755 UPS for computer power backup.',
                'image' => 'products/foxin-fps755.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'FOXIN UPS FPS-755 (S/N: FPS755V102510908)',
                'category' => 'UPS',
                'price' => 4999,
                'short_description' => 'UPS for power protection',
                'full_description' => 'FOXIN UPS FPS-755 protects computers from power failure.',
                'image' => 'products/foxin-fps755.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],

            // ================= MONITORS =================
            [
                'name' => 'ZEBSTER Z-EE22FHD LED MONITOR (S/N: RBW19MW07569)',
                'category' => 'Monitor',
                'price' => 6499,
                'short_description' => '22 inch Full HD LED Monitor',
                'full_description' => 'ZEBSTER 22 inch FHD LED monitor for office and home.',
                'image' => 'products/zebster-22fhd.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'ZEBRONICS ZEB-EA124 LED MONITOR (S/N: ZBW11NW07475)',
                'category' => 'Monitor',
                'price' => 24999,
                'short_description' => 'Premium LED Monitor',
                'full_description' => 'ZEBRONICS EA124 LED monitor for professional use.',
                'image' => 'products/zebronics-ea124.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'ACER EK240Y P6bi IPS MONITOR',
                'category' => 'Monitor',
                'price' => 8999,
                'short_description' => '24 inch IPS Monitor',
                'full_description' => 'ACER 24 inch Full HD IPS monitor with wide viewing angle.',
                'image' => 'products/acer-ek240y.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'FOXIN FM 4010 21.5" FHD IPS MONITOR',
                'category' => 'Monitor',
                'price' => 14999,
                'short_description' => '21.5 inch IPS Monitor',
                'full_description' => 'FOXIN FM 4010 IPS monitor with Full HD resolution.',
                'image' => 'products/foxin-fm4010.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'ZEBRONICS E19HD LED MONITOR',
                'category' => 'Monitor',
                'price' => 6499,
                'short_description' => '19 inch LED Monitor',
                'full_description' => 'ZEBRONICS 19 inch LED monitor for daily use.',
                'image' => 'products/zebronics-e19hd.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],

            // ================= INPUT DEVICES =================
            [
                'name' => 'ACER WIRELESS KEYBOARD & MOUSE (S/N: OSACWD022529640)',
                'category' => 'Keyboard & Mouse',
                'price' => 1999,
                'short_description' => 'Wireless keyboard mouse combo',
                'full_description' => 'ACER wireless keyboard and mouse combo.',
                'image' => 'products/acer-wireless-km.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'LOGITECH MK200 WIRED K & M COMBO',
                'category' => 'Keyboard & Mouse',
                'price' => 1295,
                'short_description' => 'Wired keyboard mouse combo',
                'full_description' => 'Logitech MK200 reliable wired combo.',
                'image' => 'products/logitech-mk200.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],

            // ================= GRAPHICS & POWER =================
            [
                'name' => 'FOXIN FGC 740 4GB DDR3 GRAPHICS CARD',
                'category' => 'Graphics Card',
                'price' => 8999,
                'short_description' => '4GB DDR3 Graphics Card',
                'full_description' => 'FOXIN FGC 740 graphics card for display needs.',
                'image' => 'products/foxin-fgc740.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'ZEBRONICS ZEB-N450W SMPS',
                'category' => 'SMPS',
                'price' => 649,
                'short_description' => '450W Power Supply',
                'full_description' => 'ZEBRONICS 450W SMPS for desktop systems.',
                'image' => 'products/zebronics-450w.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],

            // ================= DESKTOPS =================
            [
                'name' => 'VH COMP i5 10th | 16GB | 512GB NVME',
                'category' => 'Desktop Computer',
                'price' => 29999,
                'short_description' => 'i5 10th Gen Desktop',
                'full_description' => 'Intel i5 10th Gen desktop with 16GB RAM and NVMe SSD.',
                'image' => 'products/vh-i5-10th.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'INTEL i5 6th | 16GB | 256GB NVME DESKTOP',
                'category' => 'Desktop Computer',
                'price' => 29999,
                'short_description' => 'i5 6th Gen Desktop',
                'full_description' => 'Intel i5 6th Gen desktop with RGB cabinet.',
                'image' => 'products/i5-6th-desktop.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],

            // ================= LAPTOP =================
            [
                'name' => 'HP PAVILION X360 LAPTOP',
                'category' => 'Laptop',
                'price' => 49999,
                'short_description' => 'Convertible touchscreen laptop',
                'full_description' => 'HP Pavilion X360 laptop for work and multimedia.',
                'image' => 'products/hp-x360.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],

            // ================= ACCESSORIES =================
            [
                'name' => 'TECHIE TC-D3451 BATTERY',
                'category' => 'Battery',
                'price' => 2999,
                'short_description' => 'UPS battery',
                'full_description' => 'Replacement battery for UPS systems.',
                'image' => 'products/techie-battery.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ],
            [
                'name' => 'OT 01 COCONUT OTG',
                'category' => 'Adapter',
                'price' => 299,
                'short_description' => 'USB OTG Adapter',
                'full_description' => 'USB OTG adapter for HP laptops.',
                'image' => 'products/otg.jpg',
                'status' => 'out_of_stock',
                'created_at' => $now, 'updated_at' => $now
            ]
        ]);
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use Illuminate\Support\Str;

class PeripheralCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Sort order 4 (after Desktops(1), Laptops(2), Printers(3))
        $parent = Category::firstOrCreate(
            ['slug' => 'peripherals'],
            [
                'name' => 'Peripherals',
                'is_active' => true,
                'sort_order' => 4,
            ]
        );

        $children = [
            'Monitors',
            'Keyboards & Mice',
            'Storage & RAM',
            'Cables & Adapters'
        ];

        $order = 1;
        foreach ($children as $child) {
            Category::firstOrCreate(
                ['slug' => Str::slug($child)],
                [
                    'name' => $child,
                    'parent_id' => $parent->id,
                    'is_active' => true,
                    'sort_order' => $order++,
                ]
            );
        }
    }
}

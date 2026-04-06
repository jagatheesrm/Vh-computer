<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            'Desktops' => [
                'New Desktop PCs',
                'Used Desktop PCs',
                'Gaming Desktop PCs',
                'Mini / Tiny PCs',
            ],
            'Laptops' => [
                'New Laptops',
                'Gaming Laptops',
                'Used Laptops',
                'Imported Used Laptops',
            ],
            'Printers' => [
                'Ink Tank Printers',
                'Laser Printers',
            ],
        ];

        $sortOrder = 1;

        foreach ($categories as $parentName => $children) {
            $parent = Category::firstOrCreate(
                ['slug' => Str::slug($parentName)],
                [
                    'name' => $parentName,
                    'is_active' => true,
                    'sort_order' => $sortOrder++,
                ]
            );

            $childSortOrder = 1;
            foreach ($children as $childName) {
                Category::firstOrCreate(
                    ['slug' => Str::slug($childName)],
                    [
                        'name' => $childName,
                        'parent_id' => $parent->id,
                        'is_active' => true,
                        'sort_order' => $childSortOrder++,
                    ]
                );
            }
        }
    }
}

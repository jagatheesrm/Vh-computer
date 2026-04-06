<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class SlugFixSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = Product::whereNull('slug')->orWhere('slug', '')->get();
        foreach ($products as $product) {
            $product->slug = Str::slug($product->name);
            $product->save();
            $this->command->info("Generated slug for product: {$product->name} -> {$product->slug}");
        }

        $categories = Category::whereNull('slug')->orWhere('slug', '')->get();
        foreach ($categories as $category) {
            $category->slug = Str::slug($category->name);
            $category->save();
            $this->command->info("Generated slug for category: {$category->name} -> {$category->slug}");
        }
    }
}

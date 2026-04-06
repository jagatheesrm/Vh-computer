<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::where('status', 'active');

        if ($request->has('category')) {
            $slug = $request->query('category');
            $category = \App\Models\Category::where('slug', $slug)->first();
            
            if ($category) {
                // Get all descendant IDs
                // Optimized approach: Fetch all categories ID and parent_id, build tree or just filter in memory
                // For simplicity and standard Laravel without nested sets:
                $allCategoryIds = collect([$category->id]);
                
                // Recursive function to find children
                $findChildren = function($parentId) use (&$allCategoryIds, &$findChildren) {
                    $childrenIds = \App\Models\Category::where('parent_id', $parentId)->pluck('id');
                    foreach ($childrenIds as $childId) {
                        $allCategoryIds->push($childId);
                        $findChildren($childId);
                    }
                };
                
                $findChildren($category->id);
                
                $query->whereIn('category_id', $allCategoryIds);
            }
        }
        
        if ($request->has('category_id')) {
            $query->where('category_id', $request->query('category_id'));
        }

        if ($request->has('featured') && $request->query('featured') == 'true') {
            $query->where('is_featured', true)
                  ->orderBy('featured_sort_order', 'asc')
                  ->orderBy('updated_at', 'desc');
        } else {
            // Default sort if not specific - maybe updated_at desc
             $query->orderBy('updated_at', 'desc');
        }
        
        // Include category relationship and brand
        $products = $query->with(['categoryRelationship', 'brand'])->get();

        $products = $products->map(function ($product) {
            $isContact = $product->price_type === 'contact';

            if ($isContact) {
                $product->price = null;
                $product->mrp_price = null;
                $product->offer_price = null;
                $product->offer_percentage = null;
                $product->is_offer_active = false;
                $product->final_price = null;
            }

            return $product;
        });

return response()->json($products);

    }

    public function show($slug)
    {
        $product = Product::where('status', 'active')
            ->where('slug', $slug)
            ->with(['images', 'categoryRelationship', 'categoryRelationship.parent', 'categoryRelationship.parent.parent', 'brand'])
            ->firstOrFail();

        return response()->json($product);
    }
}

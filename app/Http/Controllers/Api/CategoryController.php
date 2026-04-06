<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::with(['children' => function ($query) {
                $query->where('is_active', true)
                      ->orderBy('sort_order')
                      ->with(['children' => function ($q) {
                          $q->where('is_active', true)->orderBy('sort_order');
                      }]);
            }])
            ->parents()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        return response()->json($categories);
    }
}

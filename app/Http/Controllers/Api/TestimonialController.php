<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index()
    {
        $testimonials = Testimonial::where('is_active', true)
            ->select('id', 'name', 'role as designation', 'message', 'rating', 'photo as image', 'created_at')
            ->latest()
            ->get();

        return response()->json($testimonials);
    }
}

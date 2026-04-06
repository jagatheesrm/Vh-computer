<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Product extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'category_id',
        'brand_id',
        'price',
        'mrp_price',
        'offer_price',
        'offer_percentage',
        'is_offer_active',
        'short_description',
        'image',
        'status',
        'specifications',
        'is_featured',
        'featured_sort_order',
        'emi_available',
        'stock_status',
        'price_type',
    ];

    protected $casts = [
        'price' => 'float',
        'mrp_price' => 'float',
        'offer_price' => 'float',
        'offer_percentage' => 'integer',
        'is_offer_active' => 'boolean',
        'specifications' => 'array',
        'is_featured' => 'boolean',
        'featured_sort_order' => 'integer',
        'emi_available' => 'boolean',

    ];

    protected $appends = ['final_price'];

    /**
     * Get the final price (offer price if active, otherwise MRP price)
     */
    public function getFinalPriceAttribute(): ?float
    {
        if ($this->is_offer_active && $this->offer_price > 0) {
            return $this->offer_price;
        }
        return $this->mrp_price ?? $this->price;
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($product) {
            if (empty($product->slug)) {
                $product->slug = Str::slug($product->name);
            }
        });
        
        static::updating(function ($product) {
            if (empty($product->slug)) {
               $product->slug = Str::slug($product->name);
            }
        });
    }

    public function categoryRelationship(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function brand(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }

    public function images(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('sort_order');
    }
}

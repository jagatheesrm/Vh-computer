<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Builder;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'parent_id',
        'image',
        'description',
        'sort_order',
        'is_active',
        'level',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    protected static function boot()
    {
        parent::boot();

        // Auto-assign level based on parent hierarchy
        static::creating(function ($category) {
            $category->level = static::calculateLevel($category->parent_id);
        });

        static::updating(function ($category) {
            if ($category->isDirty('parent_id')) {
                $category->level = static::calculateLevel($category->parent_id);
            }
        });
    }

    /**
     * Calculate the level based on parent hierarchy
     */
    public static function calculateLevel($parentId): string
    {
        if (!$parentId) {
            return 'parent';
        }

        $parent = static::find($parentId);
        if (!$parent || !$parent->parent_id) {
            return 'sub';
        }

        return 'sub_sub';
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(Category::class, 'parent_id')->orderBy('sort_order');
    }

    public function scopeParents(Builder $query): Builder
    {
        return $query->whereNull('parent_id');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope for leaf categories only (sub_sub level)
     */
    public function scopeLeafOnly(Builder $query): Builder
    {
        return $query->where('level', 'sub_sub');
    }

    /**
     * Check if this category is a leaf (can have products)
     */
    public function isLeaf(): bool
    {
        return $this->level === 'sub_sub';
    }

    /**
     * Get full category path for breadcrumbs
     * Returns array of categories from parent to current
     */
    public function getFullPath(): array
    {
        $path = [$this];
        $current = $this;

        while ($current->parent) {
            array_unshift($path, $current->parent);
            $current = $current->parent;
        }

        return $path;
    }

    /**
     * Get full path as string (Parent > Sub > Sub-Sub)
     */
    public function getFullPathString(): string
    {
        return collect($this->getFullPath())->pluck('name')->implode(' > ');
    }

    public static function getHierarchy($excludeId = null)
    {
        $categories = self::orderBy('sort_order')->get();
        $tree = [];

        $buildTree = function ($parentId, $prefix = '') use (&$buildTree, &$tree, $categories, $excludeId) {
            foreach ($categories->where('parent_id', $parentId) as $category) {
                if ($excludeId && $category->id == $excludeId) {
                    continue; // Skip self
                }
                $tree[$category->id] = $prefix . $category->name;
                $buildTree($category->id, $prefix . '— ', $excludeId);
            }
        };

        $buildTree(null);

        return $tree;
    }

    /**
     * Get hierarchy for leaf categories only (for product assignment)
     */
    public static function getLeafHierarchy()
    {
        $categories = self::where('level', 'sub_sub')->orderBy('sort_order')->get();
        $tree = [];

        foreach ($categories as $category) {
            $tree[$category->id] = $category->getFullPathString();
        }

        return $tree;
    }
}

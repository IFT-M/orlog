<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Watch extends Model
{
    protected $fillable = [
        'category_id', 'name', 'slug', 'reference_code', 'brand',
        'description', 'price', 'stock', 'case_diameter_mm', 'movement',
        'case_material', 'strap_material', 'water_resistance', 'image_url',
        'is_featured',
    ];

    protected $casts = [
        'price' => 'float',
        'stock' => 'integer',
        'case_diameter_mm' => 'integer',
        'is_featured' => 'boolean',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}

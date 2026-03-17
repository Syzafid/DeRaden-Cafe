<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name', 'price', 'description', 'category', 
        'is_favorite', 'can_hot', 'can_cold', 'image'
    ];

    protected $casts = [
        'is_favorite' => 'boolean',
        'can_hot' => 'boolean',
        'can_cold' => 'boolean',
    ];
}

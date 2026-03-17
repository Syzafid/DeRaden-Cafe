<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $guarded = [];

    protected $casts = [
        'is_favorite' => 'boolean',
        'can_hot' => 'boolean',
        'can_cold' => 'boolean',
    ];
}

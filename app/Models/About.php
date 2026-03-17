<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class About extends Model
{
    protected $fillable = [
        'title', 'content_1', 'content_2', 'image', 'button_text', 'button_link'
    ];
    //
}

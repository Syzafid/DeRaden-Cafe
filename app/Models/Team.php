<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Team extends Model
{
    protected $fillable = [
        'name', 'role', 'bio', 'image', 'twitter_link', 'instagram_link', 'linkedin_link'
    ];
    //
}

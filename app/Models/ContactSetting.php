<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ContactSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'address', 'phone', 'whatsapp_number', 'order_whatsapp_number',
        'email', 'instagram_link', 'facebook_link', 'map_embed',
        'open_hours_weekday', 'open_hours_weekend'
    ];
    //
}

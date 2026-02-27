<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens; // இது ரொம்ப முக்கியம்

class User extends Authenticatable
{
    use HasApiTokens; // Token உருவாக்க இது தேவை

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
    ];
}
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'phone',
        'birth_date',
        'gender',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class, 'email', 'email');
    }
}
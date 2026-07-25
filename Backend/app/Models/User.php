<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'password',
        'role',
        'avatar_url',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function member()
    {
        return $this->hasOne(\App\Models\Member::class, 'email', 'email');
    }

    public function membership()
    {
        return $this->hasOne(\App\Models\Membership::class);
    }

    public function workoutLogs()
    {
        return $this->hasMany(\App\Models\WorkoutLog::class);
    }

    public function progressEntries()
    {
        return $this->hasMany(\App\Models\ProgressEntry::class);
    }
}
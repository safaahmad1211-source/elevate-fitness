<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@test.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('12345678'),
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'trainer@test.com'],
            [
                'name' => 'Trainer User',
                'password' => Hash::make('12345678'),
                'role' => 'trainer',
            ]
        );

        User::updateOrCreate(
            ['email' => 'member@test.com'],
            [
                'name' => 'Member User',
                'password' => Hash::make('12345678'),
                'role' => 'member',
            ]
        );
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        User::updateOrCreate(
            ['email' => 'dashboard1@gmail.com'],
            [
                'name' => 'Dashboard Admin',
                'password' => Hash::make('admin2025'),
                'role' => 'admin',
            ]
        );

        // Test user
        User::updateOrCreate(
            ['email' => 'test@gmail.com'],
            [
                'name' => 'Test User',
                'password' => Hash::make('test2025'),
                'role' => 'user',
            ]
        );
    }
}




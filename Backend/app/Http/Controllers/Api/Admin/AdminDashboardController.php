<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AdminDashboardController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'total_members' => User::where('role', 'member')->count(),

            'revenue_mtd' => 58400,
            'growth_rate' => 8.3,
            'classes_today' => 12,

            'plan_distribution' => [
                'basic' => 180,
                'premium' => 210,
                'vip' => 92,
            ],

            'revenue_chart' => [
                ['month' => 'Jan', 'revenue' => 42000],
                ['month' => 'Feb', 'revenue' => 45000],
                ['month' => 'Mar', 'revenue' => 48000],
                ['month' => 'Apr', 'revenue' => 51000],
                ['month' => 'May', 'revenue' => 55000],
                ['month' => 'Jun', 'revenue' => 58400],
            ],

            'top_classes' => [
                [
                    'name' => 'HIIT Blast',
                    'trainer' => 'Marcus J.',
                    'enrolled' => 28,
                    'capacity' => 30,
                ],
                [
                    'name' => 'Power Yoga',
                    'trainer' => 'Sarah C.',
                    'enrolled' => 26,
                    'capacity' => 30,
                ],
            ],
        ]);
    }
}

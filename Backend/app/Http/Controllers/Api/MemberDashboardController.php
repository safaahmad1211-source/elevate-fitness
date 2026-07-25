<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MemberDashboardController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();

        $membership = $user->membership()?->with('plan')->first();

        $latestProgress = $user->progressEntries()
            ->latest('recorded_at')
            ->first();

        $progressChart = $user->progressEntries()
            ->orderBy('recorded_at')
            ->get()
            ->map(fn ($entry) => [
                'date' => $entry->recorded_at->format('Y-m-d'),
                'weight' => $entry->weight ? (float) $entry->weight : null,
            ])
            ->values();

        $recentWorkouts = $user->workoutLogs()
            ->latest('completed_at')
            ->take(5)
            ->get()
            ->map(fn ($log) => [
                'id' => $log->id,
                'workout_name' => $log->workout_name,
                'workout_type' => $log->workout_type,
                'duration_minutes' => $log->duration_minutes,
                'calories_burned' => $log->calories_burned,
                'completed_at' => $log->completed_at->toIso8601String(),
            ])
            ->values();

        $completedThisWeek = $user->workoutLogs()
            ->where('completed_at', '>=', now()->startOfWeek())
            ->count();

        $monthlyCalories = $user->workoutLogs()
            ->where('completed_at', '>=', now()->startOfMonth())
            ->sum('calories_burned');

        return response()->json([
            'user' => [
                'id' => $user->id,
                'email' => $user->email,
                'role' => $user->role,
                'first_name' => $user->first_name,
                'last_name' => $user->last_name,
                'avatar_url' => $user->avatar_url,
            ],
            'membership' => $membership ? [
                'status' => $membership->status,
                'plan_name' => $membership->plan?->name,
                'start_date' => $membership->start_date?->format('Y-m-d'),
                'end_date' => $membership->end_date?->format('Y-m-d'),
                'days_remaining' => max(0, now()->startOfDay()->diffInDays($membership->end_date->copy()->startOfDay(), false)),
                'auto_renew' => $membership->auto_renew,
            ] : null,
            'progress' => [
                'latest_weight' => $latestProgress?->weight ? (float) $latestProgress->weight : null,
                'last_recorded_at' => $latestProgress?->recorded_at?->format('Y-m-d'),
                'chart' => $progressChart,
            ],
            'workouts' => [
                'completed_this_week' => $completedThisWeek,
                'recent' => $recentWorkouts,
            ],
            'stats' => [
                'total_workouts' => $user->workoutLogs()->count(),
                'monthly_calories_burned' => (int) $monthlyCalories,
            ],
            'nutrition' => null,
        ]);
    }
}

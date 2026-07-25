<?php

namespace Database\Seeders;

use App\Models\Membership;
use App\Models\MembershipPlan;
use App\Models\ProgressEntry;
use App\Models\User;
use App\Models\WorkoutLog;
use Illuminate\Database\Seeder;

class MemberDashboardSeeder extends Seeder
{
    public function run(): void
    {
        $plan = MembershipPlan::firstOrCreate(
            ['name' => 'Premium Plan'],
            [
                'description' => 'Full gym access with classes',
                'price' => 49.99,
                'duration_days' => 30,
                'is_active' => true,
            ]
        );

        $users = User::where('role', 'member')->get();

        foreach ($users as $user) {
            Membership::updateOrCreate(
                ['user_id' => $user->id],
                [
                    'membership_plan_id' => $plan->id,
                    'status' => 'active',
                    'start_date' => now()->subDays(10)->toDateString(),
                    'end_date' => now()->addDays(20)->toDateString(),
                    'auto_renew' => true,
                ]
            );

            WorkoutLog::where('user_id', $user->id)->delete();

            $workouts = [
                ['Push Day', 'Strength', 65, 420, now()->subDays(1)],
                ['Pull Day', 'Strength', 70, 450, now()->subDays(3)],
                ['Leg Day', 'Strength', 80, 560, now()->subDays(5)],
                ['Cardio HIIT', 'Cardio', 35, 380, now()->subDays(6)],
            ];

            foreach ($workouts as [$name, $type, $duration, $calories, $completedAt]) {
                WorkoutLog::create([
                    'user_id' => $user->id,
                    'workout_name' => $name,
                    'workout_type' => $type,
                    'duration_minutes' => $duration,
                    'calories_burned' => $calories,
                    'completed_at' => $completedAt,
                ]);
            }

            ProgressEntry::where('user_id', $user->id)->delete();

            $weights = [
                [now()->subDays(28), 84.6],
                [now()->subDays(21), 83.9],
                [now()->subDays(14), 83.2],
                [now()->subDays(7), 82.3],
                [now()->subDays(1), 81.8],
            ];

            foreach ($weights as [$date, $weight]) {
                ProgressEntry::create([
                    'user_id' => $user->id,
                    'weight' => $weight,
                    'recorded_at' => $date,
                ]);
            }
        }
    }
}

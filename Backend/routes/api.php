<?php

use App\Http\Controllers\Api\Admin\AdminDashboardController;
use App\Http\Controllers\Api\Admin\MembershipController;
use App\Http\Controllers\Api\AdminPlanController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MemberController;
use App\Http\Controllers\Api\MemberDashboardController;
use App\Models\User;
use Illuminate\Support\Facades\Route;

Route::get('/ping', function () {
    return response()->json([
        'message' => 'Laravel API is working',
    ]);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::apiResource('members', MemberController::class);

    Route::get('/member/dashboard', [MemberDashboardController::class, 'show']);

    Route::get('/admin/dashboard', [AdminDashboardController::class, 'index']);

    Route::get('/admin/plans', [AdminPlanController::class, 'index']);
    Route::post('/admin/plans', [AdminPlanController::class, 'store']);
    Route::put('/admin/plans/{plan}', [AdminPlanController::class, 'update']);
    Route::delete('/admin/plans/{plan}', [AdminPlanController::class, 'destroy']);

    Route::get('/admin/member-users', function () {
        return User::where('role', 'member')
            ->select('id', 'first_name', 'last_name', 'email')
            ->get();
    });

    Route::apiResource('/admin/memberships', MembershipController::class);
});

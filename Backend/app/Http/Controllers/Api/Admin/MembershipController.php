<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Membership;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class MembershipController extends Controller
{
    public function index()
    {
        $memberships = Membership::with(['user', 'plan'])
            ->latest()
            ->get();

        return response()->json($memberships);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'membership_plan_id' => ['required', 'exists:membership_plans,id'],
            'status' => ['nullable', Rule::in(['active', 'expired', 'cancelled', 'paused'])],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'auto_renew' => ['nullable', 'boolean'],
        ]);

        $membership = Membership::create([
            'user_id' => $validated['user_id'],
            'membership_plan_id' => $validated['membership_plan_id'],
            'status' => $validated['status'] ?? 'active',
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'auto_renew' => $validated['auto_renew'] ?? false,
        ]);

        return response()->json(
            $membership->load(['user', 'plan']),
            201
        );
    }

    public function show(Membership $membership)
    {
        return response()->json(
            $membership->load(['user', 'plan'])
        );
    }

    public function update(Request $request, Membership $membership)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'membership_plan_id' => ['required', 'exists:membership_plans,id'],
            'status' => ['required', Rule::in(['active', 'expired', 'cancelled', 'paused'])],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'auto_renew' => ['nullable', 'boolean'],
        ]);

        $membership->update([
            'user_id' => $validated['user_id'],
            'membership_plan_id' => $validated['membership_plan_id'],
            'status' => $validated['status'],
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'auto_renew' => $validated['auto_renew'] ?? false,
        ]);

        return response()->json(
            $membership->load(['user', 'plan'])
        );
    }

    public function destroy(Membership $membership)
    {
        $membership->delete();

        return response()->json([
            'message' => 'Membership deleted successfully',
        ]);
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    /**
     * List users with role. Supports optional pagination via ?per_page=.
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = $request->integer('per_page', 0);
        $query = User::with('role:id,name,slug');

        if ($perPage > 0 && $perPage <= 100) {
            $users = $query->orderBy('name')->paginate($perPage);
            return response()->json([
                'data' => UserResource::collection($users),
                'meta' => [
                    'current_page' => $users->currentPage(),
                    'last_page' => $users->lastPage(),
                    'per_page' => $users->perPage(),
                    'total' => $users->total(),
                ],
            ]);
        }

        $users = $query->orderBy('name')->get();
        return response()->json(['data' => UserResource::collection($users)]);
    }

    /**
     * Show a single user.
     */
    public function show(User $user): JsonResponse
    {
        $user->load('role');
        return response()->json(['data' => new UserResource($user)]);
    }

    /**
     * Create a user.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role_id' => ['nullable', 'integer', 'exists:roles,id'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role_id' => $validated['role_id'] ?? null,
        ]);

        $user->load('role');
        return response()->json(['data' => new UserResource($user)], 201);
    }

    /**
     * Update a user.
     */
    public function update(Request $request, User $user): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
            'role_id' => ['nullable', 'integer', 'exists:roles,id'],
        ]);

        $user->fill(\Illuminate\Support\Arr::only($validated, ['name', 'email', 'role_id']));
        if (! empty($validated['password'] ?? null)) {
            $user->password = Hash::make($validated['password']);
        }
        $user->save();

        $user->load('role');
        return response()->json(['data' => new UserResource($user)]);
    }

    /**
     * Delete a user. Prevents deleting the currently authenticated user.
     */
    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($request->user() && (int) $request->user()->id === (int) $user->id) {
            return response()->json(['message' => 'You cannot delete your own account.'], 422);
        }
        $user->delete();
        return response()->json(['message' => 'User deleted.']);
    }
}

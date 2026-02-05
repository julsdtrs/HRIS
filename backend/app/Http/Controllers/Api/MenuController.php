<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class MenuController extends Controller
{
    /**
     * Return the menu tree for the authenticated user.
     * Loads from resources/data/menus.json. Later: filter by role/permissions or load from DB.
     */
    public function index(Request $request): JsonResponse
    {
        $path = resource_path('data/menus.json');
        $menus = File::exists($path)
            ? json_decode(File::get($path), true) ?? []
            : [];

        return response()->json([
            'data' => $menus,
        ]);
    }
}

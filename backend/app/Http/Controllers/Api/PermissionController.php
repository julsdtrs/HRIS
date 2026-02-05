<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class PermissionController extends Controller
{
    /**
     * List all permissions grouped by section, with submodules (each with CRUD).
     */
    public function index(): JsonResponse
    {
        $structure = config('permission_structure', []);
        $permissionsByModule = Permission::orderBy('module')->orderBy('action')->get()->groupBy('module');

        $sections = [];
        foreach ($structure as $node) {
            $sectionId = $node['id'];
            $sectionLabel = $node['label'];
            $children = $node['children'] ?? [];

            $items = [];
            $sectionPerms = $permissionsByModule->get($sectionId);
            if ($sectionPerms) {
                $items[] = [
                    'id' => $sectionId,
                    'label' => $sectionLabel,
                    'permissions' => $sectionPerms->map(fn ($p) => [
                        'id' => $p->id,
                        'action' => $p->action,
                        'name' => $p->name,
                        'label' => $p->label,
                    ])->values()->all(),
                ];
            }
            foreach ($children as $child) {
                $childId = $child['id'];
                $childPerms = $permissionsByModule->get($childId);
                if ($childPerms) {
                    $items[] = [
                        'id' => $childId,
                        'label' => $child['label'],
                        'permissions' => $childPerms->map(fn ($p) => [
                            'id' => $p->id,
                            'action' => $p->action,
                            'name' => $p->name,
                            'label' => $p->label,
                        ])->values()->all(),
                    ];
                }
            }
            $sections[] = [
                'id' => $sectionId,
                'label' => $sectionLabel,
                'items' => $items,
            ];
        }

        return response()->json([
            'data' => $sections,
            'actions' => ['create', 'read', 'update', 'delete'],
        ]);
    }
}

<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    protected array $actions = [
        'create' => 'Create',
        'read' => 'Read',
        'update' => 'Update',
        'delete' => 'Delete',
    ];

    /** Collect all module/submodule ids from config (flat list). */
    protected function allModuleIds(): array
    {
        $structure = config('permission_structure', []);
        $ids = [];
        foreach ($structure as $node) {
            $ids[] = $node['id'];
            foreach ($node['children'] ?? [] as $child) {
                $ids[] = $child['id'];
            }
        }
        return $ids;
    }

    public function run(): void
    {
        $moduleIds = $this->allModuleIds();
        foreach ($moduleIds as $module) {
            foreach ($this->actions as $action => $actionLabel) {
                $name = "{$module}.{$action}";
                Permission::firstOrCreate(
                    ['name' => $name],
                    [
                        'module' => $module,
                        'action' => $action,
                        'label' => $actionLabel,
                    ]
                );
            }
        }

        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['name' => 'Administrator', 'description' => 'Full access to all modules']
        );
        $adminRole->permissions()->sync(Permission::pluck('id'));

        $staffRole = Role::firstOrCreate(
            ['slug' => 'staff'],
            ['name' => 'Staff', 'description' => 'Default staff role with read-only access']
        );
        $readOnlyPermissionIds = Permission::where('action', 'read')->pluck('id');
        $staffRole->permissions()->sync($readOnlyPermissionIds);

        User::whereNull('role_id')->update(['role_id' => $adminRole->id]);
    }
}

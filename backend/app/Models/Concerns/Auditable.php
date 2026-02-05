<?php

namespace App\Models\Concerns;

use App\Models\AuditLog;
use Illuminate\Support\Facades\Request;

trait Auditable
{
    public static function bootAuditable(): void
    {
        static::created(function (self $model) {
            static::writeLog($model, 'created', null, $model->getAuditableAttributes());
        });

        static::updated(function (self $model) {
            $old = $model->getAuditableAttributes($model->getOriginal());
            $new = $model->getAuditableAttributes();
            if ($old !== $new) {
                static::writeLog($model, 'updated', $old, $new);
            }
        });

        static::deleted(function (self $model) {
            static::writeLog($model, 'deleted', $model->getAuditableAttributes(), null);
        });
    }

    /**
     * Attributes to include in audit (default: all fillable). Override to hide sensitive fields.
     */
    protected function auditableAttributes(): array
    {
        return $this->getFillable();
    }

    protected function getAuditableAttributes(?array $values = null): array
    {
        $values = $values ?? $this->getAttributes();
        $keys = $this->auditableAttributes();
        $out = [];
        foreach ($keys as $key) {
            if (array_key_exists($key, $values)) {
                $out[$key] = $values[$key];
            }
        }
        return $out;
    }

    protected static function writeLog(self $model, string $action, ?array $oldValues, ?array $newValues): void
    {
        $user = null;
        if (function_exists('auth') && auth()->check()) {
            $user = auth()->id();
        }

        AuditLog::create([
            'user_id' => $user,
            'action' => $action,
            'auditable_type' => $model->getMorphClass(),
            'auditable_id' => $model->getKey(),
            'old_values' => $oldValues,
            'new_values' => $newValues,
            'url' => Request::fullUrl(),
            'ip_address' => Request::ip(),
            'user_agent' => Request::userAgent(),
        ]);
    }
}

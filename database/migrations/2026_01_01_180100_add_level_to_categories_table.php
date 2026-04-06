<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->string('level')->default('parent')->after('is_active');
        });

        // Auto-assign levels based on existing hierarchy
        // Level 1 (no parent) = parent
        // Level 2 (has parent, parent has no parent) = sub
        // Level 3+ = sub_sub
        DB::statement("
            UPDATE categories c
            SET level = CASE
                WHEN c.parent_id IS NULL THEN 'parent'
                WHEN (SELECT p.parent_id FROM categories p WHERE p.id = c.parent_id) IS NULL THEN 'sub'
                ELSE 'sub_sub'
            END
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->dropColumn('level');
        });
    }
};

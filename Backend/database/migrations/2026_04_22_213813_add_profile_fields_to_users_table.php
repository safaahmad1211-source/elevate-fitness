<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'first_name')) {
                $table->string('first_name')->nullable()->after('id');
            }

            if (! Schema::hasColumn('users', 'last_name')) {
                $table->string('last_name')->nullable()->after('first_name');
            }

            if (! Schema::hasColumn('users', 'role')) {
                $table->string('role')->default('member')->after('email');
            }

            if (! Schema::hasColumn('users', 'avatar_url')) {
                $table->string('avatar_url')->nullable()->after('role');
            }
        });

        if (Schema::hasColumn('users', 'name')) {
            DB::statement("
                UPDATE users
                SET
                    first_name = COALESCE(first_name, split_part(name, ' ', 1)),
                    last_name = COALESCE(
                        last_name,
                        NULLIF(
                            trim(
                                substr(
                                    name,
                                    length(split_part(name, ' ', 1)) + 1
                                )
                            ),
                            ''
                        )
                    )
                WHERE name IS NOT NULL
            ");
        }

        DB::table('users')
            ->whereNull('role')
            ->update(['role' => 'member']);
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'avatar_url')) {
                $table->dropColumn('avatar_url');
            }

            if (Schema::hasColumn('users', 'role')) {
                $table->dropColumn('role');
            }

            if (Schema::hasColumn('users', 'last_name')) {
                $table->dropColumn('last_name');
            }

            if (Schema::hasColumn('users', 'first_name')) {
                $table->dropColumn('first_name');
            }
        });
    }
};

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
        Schema::table('products', function (Blueprint $table) {
            // Add new offer pricing fields
            $table->decimal('mrp_price', 10, 2)->nullable()->after('price');
            $table->decimal('offer_price', 10, 2)->nullable()->after('mrp_price');
            $table->integer('offer_percentage')->nullable()->after('offer_price');
            $table->boolean('is_offer_active')->default(false)->after('offer_percentage');
        });

        // Migrate existing price data to mrp_price
        DB::statement('UPDATE products SET mrp_price = price WHERE price IS NOT NULL');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['mrp_price', 'offer_price', 'offer_percentage', 'is_offer_active']);
        });
    }
};

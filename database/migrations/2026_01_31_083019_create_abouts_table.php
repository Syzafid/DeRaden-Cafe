<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('abouts', function (Blueprint $table) {
            $table->id();
            $table->string('title')->default('Seni Menikmati Kopi Sejati');
            $table->text('content_1')->nullable();
            $table->text('content_2')->nullable();
            $table->string('image')->nullable();
            $table->string('button_text')->default('Kunjungi Kami');
            $table->string('button_link')->default('/kontak');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('abouts');
    }
};

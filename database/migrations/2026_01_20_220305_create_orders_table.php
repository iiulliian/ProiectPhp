<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            // Legătura cu utilizatorul (dacă ștergi userul, se șterg și comenzile lui)
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            
            // Detalii Corset
            $table->string('corset_type'); // ex: Victorian, Modern
            $table->decimal('bust_size', 8, 2); // Circumferință Bust
            $table->decimal('waist_size', 8, 2); // Circumferință Talie
            $table->decimal('hip_size', 8, 2); // Circumferință Șolduri
            
            // Statusul comenzii
            $table->string('status')->default('pending'); // pending, in_progress, completed
            $table->text('details')->nullable(); // Observații opționale
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
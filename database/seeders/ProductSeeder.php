<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        // Clear existing products to avoid duplicates
        Product::truncate();

        $products = [
            [
                'name' => 'Royal Blue Velvet',
                'slug' => 'royal-blue-velvet',
                'description' => 'Un corset elegant realizat manual, cu detalii sartoriale de excepție. Catifeaua albastră profundă se îmbină armonios cu balenele flexibile, oferind o siluetă de invidiat și un confort neașteptat. Fiecare cusătură spune o poveste despre pasiune și măiestrie.',
                'price' => 2800.00,
                'category' => 'Corset Elegant',
                'image_path' => '/images/corset-albastru.jpg',
            ],
            [
                'name' => 'Ivory Silk Whisper',
                'slug' => 'ivory-silk-whisper',
                'description' => 'Puritate și rafinament absolut. Acest corset alb, lucrat cu măiestrie din materiale fine, evidențiază linia taliei printr-o construcție sartorială impecabilă. O piesă atemporală, creată pentru a celebra feminitatea în cea mai elegantă formă a sa.',
                'price' => 3500.00,
                'category' => 'Corset Elegant',
                'image_path' => '/images/corset-alb.jpg',
            ],
            [
                'name' => 'Noir Elegance',
                'slug' => 'noir-elegance',
                'description' => 'Definiția eleganței într-o nuanță clasică. Detalii sartoriale meticuloase și o structură care sculptează corpul, păstrând în același timp libertatea de mișcare. Este un statement de stil, realizat manual cu o atenție obsesivă la detalii.',
                'price' => 2500.00,
                'category' => 'Corset Elegant',
                'image_path' => '/images/corset-victorian.jpg',
            ],
            [
                'name' => 'Urban Chic Mesh',
                'slug' => 'urban-chic-mesh',
                'description' => 'O fuziune între tradiția corseteriei și designul contemporan. Transparențele subtile și liniile arhitecturale creează un efect vizual spectaculos. Lucrat manual pentru a oferi un suport perfect și o estetică inconfundabilă.',
                'price' => 2900.00,
                'category' => 'Corset Elegant',
                'image_path' => '/images/corset-modern.jpg',
            ],
            [
                'name' => 'Pearl Essence',
                'slug' => 'pearl-essence',
                'description' => 'Mai mult decât un corset, o bijuterie vestimentară. Realizat manual cu aplicații discrete și finisaje de lux, acest model este creat pentru momentele în care vrei să strălucești. Construcția interioară complexă garantează o siluetă perfect conturată.',
                'price' => 4000.00,
                'category' => 'Corset Elegant',
                'image_path' => '/images/corset-bridal.jpg',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Watch;
use Illuminate\Database\Seeder;

class WatchSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Clasice',
                'slug' => 'clasice',
                'description' => 'Carcase subțiri, cadrane curate, gândite pentru costum.',
            ],
            [
                'name' => 'Automate',
                'slug' => 'automate',
                'description' => 'Mecanisme mecanice cu încărcare automată și capac vitrat.',
            ],
            [
                'name' => 'Diver',
                'slug' => 'diver',
                'description' => 'Etanșeitate ridicată și bezel rotativ unidirecțional.',
            ],
            [
                'name' => 'Cronografe',
                'slug' => 'cronografe',
                'description' => 'Complicații sportive inspirate din aviație și curse.',
            ],
        ];

        $categoryIds = [];
        foreach ($categories as $cat) {
            $category = Category::updateOrCreate(['slug' => $cat['slug']], $cat);
            $categoryIds[$cat['slug']] = $category->id;
        }

        $watches = [
            [
                'category_id' => $categoryIds['clasice'],
                'name' => 'Sorel 38 Champagne',
                'slug' => 'sorel-38-champagne',
                'reference_code' => 'ORL-0101',
                'brand' => 'Atelier Orlog',
                'description' => 'Cadran sunray în nuanță de șampanie caldă, indecși aplicați manual și profil de doar 8.2 mm care alunecă discret sub manșetă.',
                'price' => 2890,
                'stock' => 7,
                'case_diameter_mm' => 38,
                'movement' => 'Automatic Miyota 9015',
                'case_material' => 'Oțel inoxidabil 316L',
                'strap_material' => 'Piele naturală vițel coniac',
                'water_resistance' => '5 ATM',
                'image_url' => '/images/watches/sorel-38.jpg',
                'is_featured' => true,
            ],
            [
                'category_id' => $categoryIds['automate'],
                'name' => 'Calibru Nord IV',
                'slug' => 'calibru-nord-iv',
                'reference_code' => 'ORL-0204',
                'brand' => 'Atelier Orlog',
                'description' => 'Rezervă de mers de 42 de ore și capac spate din safir prin care se vede rotorul gravat. Echilibru între utilitar și rafinat.',
                'price' => 4250,
                'stock' => 4,
                'case_diameter_mm' => 40,
                'movement' => 'Automatic Sellita SW200-1',
                'case_material' => 'Oțel periat 316L',
                'strap_material' => 'Piele naturală espresso',
                'water_resistance' => '10 ATM',
                'image_url' => '/images/watches/nord-iv.jpg',
                'is_featured' => true,
            ],
            [
                'category_id' => $categoryIds['diver'],
                'name' => 'Marea 300 Olive',
                'slug' => 'marea-300-olive',
                'reference_code' => 'ORL-0302',
                'brand' => 'Vorn',
                'description' => 'Insert ceramic mat verde măsliniu, coroane înșurubate și marcaje Super-LumiNova pentru lizibilitate nocturnă impecabilă.',
                'price' => 3690,
                'stock' => 9,
                'case_diameter_mm' => 41,
                'movement' => 'Automatic Seiko NH35',
                'case_material' => 'Oțel 316L',
                'strap_material' => 'Brățară oțel Oyster',
                'water_resistance' => '30 ATM',
                'image_url' => '/images/watches/marea-300.jpg',
                'is_featured' => true,
            ],
            [
                'category_id' => $categoryIds['cronografe'],
                'name' => 'Halin Panda Chrono',
                'slug' => 'halin-panda-chrono',
                'reference_code' => 'ORL-0401',
                'brand' => 'Halin',
                'description' => 'Cadran alb ivoriu cu subcadrane negre contrastante și geam safir bombat. Cronograf precis, cu senzație mecanică la apăsare.',
                'price' => 2350,
                'stock' => 6,
                'case_diameter_mm' => 39,
                'movement' => 'Meca-Quartz Seiko VK64',
                'case_material' => 'Oțel inoxidabil 316L',
                'strap_material' => 'Piele perforată neagră',
                'water_resistance' => '10 ATM',
                'image_url' => '/images/watches/halin-panda.jpg',
                'is_featured' => false,
            ],
            [
                'category_id' => $categoryIds['clasice'],
                'name' => 'Vermeil Small Seconds',
                'slug' => 'vermeil-small-seconds',
                'reference_code' => 'ORL-0108',
                'brand' => 'Marlow',
                'description' => 'Secundar periferic la ora 6 și cifre romane delicate pe fond fildeș. Inspirat din ceasurile de buzunar europene ale anilor 1940.',
                'price' => 3490,
                'stock' => 3,
                'case_diameter_mm' => 37,
                'movement' => 'Întoarcere manuală ETA 7001',
                'case_material' => 'Oțel placat PVD auriu',
                'strap_material' => 'Piele aligator brun',
                'water_resistance' => '3 ATM',
                'image_url' => '/images/watches/vermeil-37.jpg',
                'is_featured' => false,
            ],
            [
                'category_id' => $categoryIds['automate'],
                'name' => 'Belmont Field Slate',
                'slug' => 'belmont-field-slate',
                'reference_code' => 'ORL-0210',
                'brand' => 'Belmont',
                'description' => 'Cadran texturat gri ardezie, proporții compacte de 39 mm și rezistență excelentă pentru purtare zilnică.',
                'price' => 1980,
                'stock' => 12,
                'case_diameter_mm' => 39,
                'movement' => 'Automatic Miyota 8315',
                'case_material' => 'Oțel sablat 316L',
                'strap_material' => 'Canvas cerat oliv',
                'water_resistance' => '10 ATM',
                'image_url' => '/images/watches/belmont-field.jpg',
                'is_featured' => false,
            ],
            [
                'category_id' => $categoryIds['diver'],
                'name' => 'Kova Abyss Bronze',
                'slug' => 'kova-abyss-bronze',
                'reference_code' => 'ORL-0311',
                'brand' => 'Kova',
                'description' => 'Carcasă din bronz marin CuSn8 care dezvoltă o patină unică în timp, alături de cadran negru mat și sticlă safir antireflex.',
                'price' => 4850,
                'stock' => 2,
                'case_diameter_mm' => 42,
                'movement' => 'Automatic Sellita SW200-1',
                'case_material' => 'Bronz marin CuSn8',
                'strap_material' => 'Cauciuc FKM negru',
                'water_resistance' => '20 ATM',
                'image_url' => '/images/watches/kova-bronze.jpg',
                'is_featured' => true,
            ],
            [
                'category_id' => $categoryIds['cronografe'],
                'name' => 'Alder Heritage Flyback',
                'slug' => 'alder-heritage-flyback',
                'reference_code' => 'ORL-0409',
                'brand' => 'Alder',
                'description' => 'Scală tahimetrică subtilă pe marginea cadranului crem și ace albăstrite termic. O piesă de colecție cu aer retro.',
                'price' => 5490,
                'stock' => 5,
                'case_diameter_mm' => 40,
                'movement' => 'Automatic Seagull ST1901',
                'case_material' => 'Oțel lustruit 316L',
                'strap_material' => 'Piele naturală tabac',
                'water_resistance' => '5 ATM',
                'image_url' => '/images/watches/alder-heritage.jpg',
                'is_featured' => false,
            ],
            [
                'category_id' => $categoryIds['clasice'],
                'name' => 'Orlog Linie 36',
                'slug' => 'orlog-linie-36',
                'reference_code' => 'ORL-0115',
                'brand' => 'Atelier Orlog',
                'description' => 'Model unisex minimalist fără dată, conceput pentru cei care preferă simetria absolută pe încheietură.',
                'price' => 1750,
                'stock' => 8,
                'case_diameter_mm' => 36,
                'movement' => 'Quartz elvețian Ronda 762',
                'case_material' => 'Oțel 316L',
                'strap_material' => 'Piele întoarsă nisip',
                'water_resistance' => '5 ATM',
                'image_url' => '/images/watches/linie-36.jpg',
                'is_featured' => false,
            ],
        ];

        foreach ($watches as $watch) {
            Watch::updateOrCreate(['reference_code' => $watch['reference_code']], $watch);
        }
    }
}

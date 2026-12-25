# Orlog

Magazin online de ceasuri construit ca proiect de curs cu Laravel, React, Tailwind CSS și MySQL.

## Funcționalități
- Catalog cu filtrare pe categorii, căutare după nume/brand/referință și sortare după preț
- Modal cu specificații tehnice și selecție cantitate
- Coș de cumpărături persistent în `localStorage`
- Plasare comenzi prin REST API cu validare, verificare stoc în tranzacție DB și recalculare total pe server

## Instalare locală
```bash
composer install
npm install
cp .env.example .env
php artisan key:generate

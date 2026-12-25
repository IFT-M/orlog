<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Watch;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    private const FREE_SHIPPING_THRESHOLD = 2500;
    private const SHIPPING_FEE = 35;

    public function index(): JsonResponse
    {
        $orders = Order::with('items.watch')->latest()->limit(50)->get();

        return response()->json(['data' => $orders]);
    }

    public function show(string $orderNumber): JsonResponse
    {
        $order = Order::with('items.watch')
            ->where('order_number', $orderNumber)
            ->firstOrFail();

        return response()->json(['data' => $order]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'min:3', 'max:120'],
            'customer_email' => ['required', 'email', 'max:150'],
            'customer_phone' => ['required', 'string', 'min:9', 'max:30'],
            'shipping_address' => ['required', 'string', 'min:5', 'max:255'],
            'city' => ['required', 'string', 'min:2', 'max:100'],
            'notes' => ['nullable', 'string', 'max:500'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.watch_id' => ['required', 'integer', 'distinct', 'exists:watches,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:20'],
        ]);

        $order = DB::transaction(function () use ($validated) {
            $subtotal = 0;
            $preparedItems = [];

            foreach ($validated['items'] as $entry) {
                $watch = Watch::whereKey($entry['watch_id'])->lockForUpdate()->firstOrFail();

                if ($watch->stock < $entry['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => "Stoc insuficient pentru {$watch->name} (disponibil: {$watch->stock}).",
                    ]);
                }

                $lineTotal = round($watch->price * $entry['quantity'], 2);
                $subtotal += $lineTotal;

                $preparedItems[] = [
                    'watch_id' => $watch->id,
                    'quantity' => $entry['quantity'],
                    'unit_price' => $watch->price,
                    'line_total' => $lineTotal,
                ];

                $watch->decrement('stock', $entry['quantity']);
            }

            $shippingCost = $subtotal >= self::FREE_SHIPPING_THRESHOLD ? 0 : self::SHIPPING_FEE;

            $order = Order::create([
                'order_number' => 'ORL-' . now()->format('ymd') . '-' . strtoupper(Str::random(4)),
                'customer_name' => $validated['customer_name'],
                'customer_email' => $validated['customer_email'],
                'customer_phone' => $validated['customer_phone'],
                'shipping_address' => $validated['shipping_address'],
                'city' => $validated['city'],
                'notes' => $validated['notes'] ?? null,
                'subtotal' => $subtotal,
                'shipping_cost' => $shippingCost,
                'total' => $subtotal + $shippingCost,
                'status' => 'pending',
            ]);

            $order->items()->createMany($preparedItems);

            return $order->load('items.watch');
        });

        return response()->json([
            'message' => 'Comanda a fost înregistrată.',
            'data' => $order,
        ], 201);
    }
}

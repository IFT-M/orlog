<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Watch;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WatchController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Watch::with('category');

        if ($request->filled('category') &&$request->string('category')->toString() !== 'all') {
            $slug =$request->string('category')->toString();
            $query->whereHas('category', fn ($q) => $q->where('slug',$slug));
        }

        if ($request->filled('search')) {$term = '%' . trim($request->string('search')->toString()) . '\%';$query->where(function ($q) use ($term) {
                $q->where('name', 'like',$term)
                    ->orWhere('brand', 'like', $term)
                    ->orWhere('reference_code', 'like', $term);
            });
        }

        if ($request->boolean('featured')) {$query->where('is_featured', true);
        }

        match ($request->string('sort')->toString()) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            default => $query->orderByDesc('is_featured')->orderBy('id'),
        };

        return response()->json(['data' => $query->get()]);
    }

    public function show(string $slug): JsonResponse
    {
        $watch = Watch::with('category')->where('slug',$slug)->firstOrFail();

        return response()->json(['data' => $watch]);
    }

    public function categories(): JsonResponse
    {
        $categories = Category::withCount('watches')->orderBy('name')->get();

        return response()->json(['data' => $categories]);
    }
}

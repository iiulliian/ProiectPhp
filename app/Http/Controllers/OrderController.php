<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $orders = auth()->user()->orders()->latest()->get();
        return Inertia::render('Orders/Index', [
            'orders' => $orders
        ]);
    }

    public function create()
    {
        return Inertia::render('Orders/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'corset_type' => 'required|string',
            'bust_size' => 'required|numeric',
            'waist_size' => 'required|numeric',
            'hip_size' => 'required|numeric',
            'details' => 'nullable|string',
        ]);

        $request->user()->orders()->create([
            'corset_type' => $validated['corset_type'],
            'bust_size' => $validated['bust_size'],
            'waist_size' => $validated['waist_size'],
            'hip_size' => $validated['hip_size'],
            'details' => $validated['details'] ?? null,
            'status' => 'pending',
        ]);

        return redirect()->route('dashboard');
    }
}
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use Illuminate\Http\Request;

class FacilityController extends Controller
{
    // Get all facilities
    public function index()
    {
        $facilities = Facility::withCount(['inspections', 'complaints'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'count' => $facilities->count(),
            'data' => $facilities
        ]);
    }

    // Store a new facility
    public function store(Request $request)
    {
        $validated = $request->validate([
            'facility_name' => 'required|string|max:100',
            'location' => 'required|string|max:150',
            'cleanliness' => 'nullable|numeric|min:0|max:10',
            'status' => 'required|in:Good,Average,Poor',
        ]);

        $facility = Facility::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Facility created successfully.',
            'data' => $facility
        ], 201);
    }

    // Get a single facility
    public function show(string $id)
    {
        $facility = Facility::with(['inspections', 'complaints'])
            ->find($id);

        if (!$facility) {
            return response()->json([
                'success' => false,
                'message' => 'Facility not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $facility
        ]);
    }

    // Update a facility
    public function update(Request $request, string $id)
    {
        $facility = Facility::find($id);

        if (!$facility) {
            return response()->json([
                'success' => false,
                'message' => 'Facility not found.'
            ], 404);
        }

        $validated = $request->validate([
            'facility_name' => 'sometimes|required|string|max:100',
            'location' => 'sometimes|required|string|max:150',
            'cleanliness' => 'sometimes|nullable|numeric|min:0|max:10',
            'status' => 'sometimes|required|in:Good,Average,Poor',
        ]);

        $facility->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Facility updated successfully.',
            'data' => $facility
        ]);
    }

    // Delete a facility
    public function destroy(string $id)
    {
        $facility = Facility::find($id);

        if (!$facility) {
            return response()->json([
                'success' => false,
                'message' => 'Facility not found.'
            ], 404);
        }

        $facility->delete();

        return response()->json([
            'success' => true,
            'message' => 'Facility deleted successfully.'
        ]);
    }
}

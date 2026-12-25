<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inspection;
use Illuminate\Http\Request;

class InspectionController extends Controller
{
    // Get all inspections
    public function index()
    {
        $inspections = Inspection::with(['facility', 'inspector'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'count' => $inspections->count(),
            'data' => $inspections
        ]);
    }

    // Create a new inspection
    public function store(Request $request)
    {
        $validated = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'inspector_id' => 'nullable|exists:users,id',
            'inspection_date' => 'required|date',
            'cleanliness' => 'required|integer|min:0|max:10',
            'odor' => 'required|integer|min:0|max:10',
            'remarks' => 'nullable|string',
        ]);

        $inspection = Inspection::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Inspection created successfully.',
            'data' => $inspection
        ], 201);
    }

    // Get one inspection
    public function show(string $id)
    {
        $inspection = Inspection::with(['facility', 'inspector'])
            ->find($id);

        if (!$inspection) {
            return response()->json([
                'success' => false,
                'message' => 'Inspection not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $inspection
        ]);
    }

    // Update an inspection
    public function update(Request $request, string $id)
    {
        $inspection = Inspection::find($id);

        if (!$inspection) {
            return response()->json([
                'success' => false,
                'message' => 'Inspection not found.'
            ], 404);
        }

        $validated = $request->validate([
            'facility_id' => 'sometimes|required|exists:facilities,id',
            'inspector_id' => 'sometimes|nullable|exists:users,id',
            'inspection_date' => 'sometimes|required|date',
            'cleanliness' => 'sometimes|required|integer|min:0|max:10',
            'odor' => 'sometimes|required|integer|min:0|max:10',
            'remarks' => 'sometimes|nullable|string',
        ]);

        $inspection->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Inspection updated successfully.',
            'data' => $inspection
        ]);
    }

    // Delete an inspection
    public function destroy(string $id)
    {
        $inspection = Inspection::find($id);

        if (!$inspection) {
            return response()->json([
                'success' => false,
                'message' => 'Inspection not found.'
            ], 404);
        }

        $inspection->delete();

        return response()->json([
            'success' => true,
            'message' => 'Inspection deleted successfully.'
        ]);
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use Illuminate\Http\Request;

class ComplaintController extends Controller
{
    // Get all complaints
    public function index()
    {
        $complaints = Complaint::with(['facility', 'user'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'count' => $complaints->count(),
            'data' => $complaints
        ]);
    }

    // Create a new complaint
    public function store(Request $request)
    {
        $validated = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'user_id' => 'nullable|exists:users,id',
            'title' => 'required|string|max:150',
            'description' => 'nullable|string',
            'priority' => 'required|in:Low,Medium,High',
            'status' => 'required|in:Pending,In Progress,Resolved',
        ]);

        $complaint = Complaint::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Complaint created successfully.',
            'data' => $complaint
        ], 201);
    }

    // Get one complaint
    public function show(string $id)
    {
        $complaint = Complaint::with(['facility', 'user'])
            ->find($id);

        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Complaint not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $complaint
        ]);
    }

    // Update a complaint
    public function update(Request $request, string $id)
    {
        $complaint = Complaint::find($id);

        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Complaint not found.'
            ], 404);
        }

        $validated = $request->validate([
            'facility_id' => 'sometimes|required|exists:facilities,id',
            'user_id' => 'sometimes|nullable|exists:users,id',
            'title' => 'sometimes|required|string|max:150',
            'description' => 'sometimes|nullable|string',
            'priority' => 'sometimes|required|in:Low,Medium,High',
            'status' => 'sometimes|required|in:Pending,In Progress,Resolved',
        ]);

        $complaint->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Complaint updated successfully.',
            'data' => $complaint
        ]);
    }

    // Delete a complaint
    public function destroy(string $id)
    {
        $complaint = Complaint::find($id);

        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Complaint not found.'
            ], 404);
        }

        $complaint->delete();

        return response()->json([
            'success' => true,
            'message' => 'Complaint deleted successfully.'
        ]);
    }
}
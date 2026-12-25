<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FacilityController;
use App\Http\Controllers\Api\InspectionController;
use App\Http\Controllers\Api\ComplaintController;

Route::get('/test', function () {
    return response()->json([
        'success' => true,
        'message' => 'Day 8 Laravel API is working!'
    ]);
});

// Facility CRUD
Route::apiResource('facilities', FacilityController::class);

// Inspection CRUD
Route::apiResource('inspections', InspectionController::class);

// Complaint CRUD
Route::apiResource('complaints', ComplaintController::class);
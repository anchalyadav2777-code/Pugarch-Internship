<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inspection extends Model
{
    protected $table = 'inspections';

    public $timestamps = false;

    protected $fillable = [
        'facility_id',
        'inspector_id',
        'inspection_date',
        'cleanliness',
        'odor',
        'remarks',
    ];

    protected $casts = [
        'inspection_date' => 'date',
    ];

    public function facility(): BelongsTo
    {
        return $this->belongsTo(Facility::class, 'facility_id');
    }

    public function inspector(): BelongsTo
    {
        return $this->belongsTo(User::class, 'inspector_id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Facility extends Model
{
    protected $table = 'facilities';

    public $timestamps = false;

    protected $fillable = [
        'facility_name',
        'location',
        'cleanliness',
        'status',
    ];

    public function inspections(): HasMany
    {
        return $this->hasMany(Inspection::class, 'facility_id');
    }

    public function complaints(): HasMany
    {
        return $this->hasMany(Complaint::class, 'facility_id');
    }
}

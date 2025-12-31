<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    protected $fillable = ['favorite_id', 'content'];
    
    public function favorite()
    {
        return $this->belongsTo(Favorite::class);
    }
}
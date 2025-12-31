<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favorite extends Model
{
    protected $fillable = ['user_id', 'api_id', 'title', 'image_url', 'date'];
    
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    
    public function notes()
    {
        return $this->hasMany(Note::class);
    }
}
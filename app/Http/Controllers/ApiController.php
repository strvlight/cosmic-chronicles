<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class ApiController extends Controller
{
    private $apiKey = 'DEMO_KEY'; // Use NASA API key
    
    public function getTodayImage()
    {
        // Cache for 1 hour to reduce API calls
        $data = Cache::remember('nasa_today', 3600, function () {
            $response = Http::get("https://api.nasa.gov/planetary/apod", [
                'api_key' => $this->apiKey,
                'thumbs' => true
            ]);
            
            return $response->json();
        });
        
        return response()->json($data);
    }
    
    public function getArchive(Request $request)
    {
        $startDate = $request->get('start_date', '2024-01-01');
        $endDate = $request->get('end_date', '2024-01-07');
        
        $cacheKey = "nasa_archive_{$startDate}_{$endDate}";
        
        $data = Cache::remember($cacheKey, 3600, function () use ($startDate, $endDate) {
            $response = Http::get("https://api.nasa.gov/planetary/apod", [
                'api_key' => $this->apiKey,
                'start_date' => $startDate,
                'end_date' => $endDate
            ]);
            
            return $response->json();
        });
        
        return response()->json($data);
    }
}
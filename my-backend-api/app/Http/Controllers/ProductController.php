<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index() {
    return response()->json([
        ['id' => 1, 'name' => 'Vibe Keyboard', 'price' => 500],
        ['id' => 2, 'name' => 'Coding Coffee', 'price' => 100]
    ]);
}
}

<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB; // Database யூஸ் பண்ண

class VibeController extends Controller
{
    // 1. Database-ல இருக்குற டேட்டாவை எடுத்து React-க்கு அனுப்ப
    public function index() {
        $tasks = DB::table('tasks')->get(); 
        return response()->json($tasks);
    }

    // 2. React-ல இருந்து வர்ற டேட்டாவை Database-ல சேமிக்க
    // app/Http/Controllers/VibeController.php

public function store(Request $request) {
    \DB::table('tasks')->insert([
        'title' => $request->title,
        'status' => 'pending'
    ]);
    return response()->json(['message' => 'Success!'], 201);
}

public function destroy($id) {
    \DB::table('tasks')->where('id', $id)->delete();
    return response()->json(['message' => 'Task deleted!']);
}
}

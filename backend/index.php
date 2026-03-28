<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

$host = 'localhost';
$db   = 'event_booking_db';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
     
     // Automatic Database Seeding (?seed=true)
     if (isset($_GET['seed'])) {
         $pdo->exec("CREATE TABLE IF NOT EXISTS Users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), email VARCHAR(100) UNIQUE, password VARCHAR(255), role VARCHAR(20) DEFAULT 'user')");
         $pdo->exec("CREATE TABLE IF NOT EXISTS Events (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(200), description TEXT, category VARCHAR(50), date DATE, price DECIMAL(10,2), capacity INT, booked INT DEFAULT 0)");
         $pdo->exec("CREATE TABLE IF NOT EXISTS Bookings (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT, event_id INT, status VARCHAR(20), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");
         
         $pdo->exec("DELETE FROM Events");
         $stmt = $pdo->prepare("INSERT INTO Events (title, description, category, date, price, capacity, booked) VALUES (?, ?, ?, ?, ?, ?, ?)");
         $stmt->execute(['AI & ML Trends 2026', 'Master the future of artificial intelligence.', 'Workshops', '2026-06-15', 199.99, 50, 0]);
         $stmt->execute(['React Native Masterclass', 'Building next-gen cross-platform apps.', 'Webinars', '2026-07-10', 0, 100, 0]);
         $stmt->execute(['Spring Cultural Festival', 'A celebration of tech culture and arts.', 'Cultural Activities', '2026-05-20', 49.99, 500, 0]);
         die(json_encode(['message' => 'Database initialized and seeded with Workshops, Webinars, and Cultural Events.']));
     }
} catch (\PDOException $e) {
     http_response_code(500);
     echo json_encode(['message' => 'Database connection failed: ' . $e->getMessage()]);
     exit;
}

// Configuration
$SECRET_KEY = 'myzas_secret_key_2026';

// Helper: Generate Secure Token (HMAC-SHA256)
function generate_token($user_id, $secret) {
    $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
    $payload = json_encode(['user_id' => $user_id, 'exp' => time() + (24 * 3600)]); // 24hr exp
    $base64UrlHeader = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
    $base64UrlPayload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));
    $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $secret, true);
    $base64UrlSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));
    return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
}

// Helper: Verify Secure Token
function get_user($pdo, $secret) {
    $headers = getallheaders();
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? null;
    if (!$authHeader) return null;
    $token = str_replace('Bearer ', '', $authHeader);
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    $header = $parts[0]; $payload = $parts[1]; $signature = $parts[2];
    $valid_sig = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode(hash_hmac('sha256', $header . "." . $payload, $secret, true)));
    if ($signature !== $valid_sig) return null;
    $data = json_decode(base64_decode($payload), true);
    if (!$data || !isset($data['exp']) || $data['exp'] < time()) return null;
    $stmt = $pdo->prepare("SELECT id, name, email, role FROM Users WHERE id = ?");
    $stmt->execute([$data['user_id']]);
    return $stmt->fetch();
}

// Auth Middleware Check for admin paths
function is_admin($user) {
    return $user && $user['role'] === 'admin';
}

// Simple Router logic
$request_uri = $_SERVER['REQUEST_URI'];
$base_path = '/backend/index.php';
$path = str_replace($base_path, '', $request_uri);
$path = explode('?', $path)[0];
$path = trim($path, '/');

$method = $_SERVER['REQUEST_METHOD'];
$request_body = file_get_contents('php://input');
$input = json_decode($request_body, true);

// ROUTES
if (preg_match('/^auth\/register$/', $path) && $method == 'POST') {
    // Robust Validation
    if (!preg_match('/^[a-zA-Z\s]{3,}$/', $input['name'])) {
        http_response_code(400); echo json_encode(['message' => 'Name must be at least 3 letters']); exit;
    }
    if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
        http_response_code(400); echo json_encode(['message' => 'Invalid email format']); exit;
    }
    
    $stmt = $pdo->prepare("SELECT id FROM Users WHERE email = ?");
    $stmt->execute([$input['email']]);
    if ($stmt->fetch()) {
        http_response_code(400); echo json_encode(['message' => 'Email already registered']); exit;
    }

    $stmt = $pdo->prepare("INSERT INTO Users (name, email, password, role) VALUES (?, ?, ?, ?)");
    $stmt->execute([$input['name'], $input['email'], password_hash($input['password'], PASSWORD_DEFAULT), $input['role'] ?? 'user']);
    $user_id = $pdo->lastInsertId();
    echo json_encode(['token' => generate_token($user_id, $SECRET_KEY), 'user' => ['id' => $user_id, 'name' => $input['name'], 'role' => $input['role'] ?? 'user']]);
} 
elseif (preg_match('/^auth\/login$/', $path) && $method == 'POST') {
    $stmt = $pdo->prepare("SELECT * FROM Users WHERE email = ?");
    $stmt->execute([$input['email']]);
    $user = $stmt->fetch();
    if ($user && password_verify($input['password'], $user['password'])) {
        echo json_encode(['token' => generate_token($user['id'], $SECRET_KEY), 'user' => $user]);
    } else {
        http_response_code(401); echo json_encode(['message' => 'Invalid email or password']);
    }
}
elseif (preg_match('/^events$/', $path)) {
    if ($method == 'GET') {
        $stmt = $pdo->query("SELECT * FROM Events");
        echo json_encode($stmt->fetchAll());
    } elseif ($method == 'POST') {
        $stmt = $pdo->prepare("INSERT INTO Events (title, description, category, date, price, capacity) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$input['title'], $input['description'], $input['category'], $input['date'], $input['price'], $input['capacity']]);
        echo json_encode(['id' => $pdo->lastInsertId()]);
    }
}
elseif (preg_match('/^events\/(\d+)$/', $path, $matches)) {
    $id = $matches[1];
    if ($method == 'PUT') {
        $stmt = $pdo->prepare("UPDATE Events SET title=?, description=?, category=?, date=?, price=?, capacity=? WHERE id=?");
        $stmt->execute([$input['title'], $input['description'], $input['category'], $input['date'], $input['price'], $input['capacity'], $id]);
        echo json_encode(['message' => 'Updated']);
    } elseif ($method == 'DELETE') {
        $stmt = $pdo->prepare("DELETE FROM Events WHERE id=?");
        $stmt->execute([$id]);
        echo json_encode(['message' => 'Deleted']);
    }
}
elseif (preg_match('/^bookings$/', $path) && $method == 'POST') {
    $user = get_user($pdo, $SECRET_KEY);
    if (!$user) { http_response_code(401); exit; }
    $stmt = $pdo->prepare("INSERT INTO Bookings (user_id, event_id, status) VALUES (?, ?, 'confirmed')");
    $stmt->execute([$user['id'], $input['event_id']]);
    $pdo->prepare("UPDATE Events SET booked = booked + 1 WHERE id = ?")->execute([$input['event_id']]);
    echo json_encode(['message' => 'Booked']);
}
elseif (preg_match('/^bookings\/user$/', $path) && $method == 'GET') {
    $user = get_user($pdo, $SECRET_KEY);
    if (!$user) { http_response_code(401); exit; }
    $stmt = $pdo->prepare("SELECT b.*, e.title, e.category, e.date FROM Bookings b JOIN Events e ON b.event_id = e.id WHERE b.user_id = ?");
    $stmt->execute([$user['id']]);
    echo json_encode($stmt->fetchAll());
}
elseif (preg_match('/^bookings\/admin$/', $path) && $method == 'GET') {
    $stmt = $pdo->query("SELECT b.*, e.title as event_title, u.name as user_name FROM Bookings b JOIN Events e ON b.event_id = e.id JOIN Users u ON b.user_id = u.id");
    echo json_encode($stmt->fetchAll());
}
elseif (preg_match('/^bookings\/admin\/users$/', $path) && $method == 'GET') {
    $stmt = $pdo->query("SELECT id, name, email, role FROM Users");
    echo json_encode($stmt->fetchAll());
}
else {
    http_response_code(404);
    echo json_encode(['message' => 'Route not found: ' . $path]);
}

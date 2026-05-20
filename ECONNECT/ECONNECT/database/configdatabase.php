<?php
$host = '195.35.38.135';
$dbname = 'u378884828_econ';
$user = 'u378884828_dbaecon1';
$pass = 'cHTbg1S=3r4/';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // para errores claros
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // resultados como arreglos asociativos
    PDO::ATTR_EMULATE_PREPARES   => false,                  // seguridad contra SQL injection
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    die("Error al conectar a la base de datos: " . $e->getMessage());
}
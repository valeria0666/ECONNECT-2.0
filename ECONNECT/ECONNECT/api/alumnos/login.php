<?php
require_once '../../database/configdatabase.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $_POST = json_decode(file_get_contents('php://input'), true);
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    if ($email && $password) {
        $stmt = $pdo->prepare("select *, materias.nombre as materia from usuarios inner join alumnos on usuarios.idusuario = alumnos.idusuario inner join alumno_materia on alumno_materia.id_alumno=alumnos.idusuario inner join grupo_alumno on grupo_alumno.id_alumno=usuarios.idusuario inner join grupo on grupo.id_grado_grupo=grupo_alumno.id_grupo_alumno inner join materias on materias.id_materia=alumno_materia.id_materia where usuarios.correo = :email;");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['contraseña'])) {
            //session_start();
            //$_SESSION['user_id'] = $user['idusuario'];
            echo json_encode(['success' => true, 'usuario' => [
                'apellidoPaterno' => $user['apellido_paterno'],
                'apellidoMaterno' => $user['apellido_materno'],
                'correo' => $user['correo'],
                'desafiosMostrados' => [],
                'email' => $user['correo'],
                'grado' => $user['correo'] == 'admin@econnect.com' ? 'ADMIN' : $user['semestre'] . '' . $user['grupo'],
                'materia' => $user['materia'],
                'matricula' => $user['correo'] == 'admin@econnect.com' ? 'ADMIN001' : $user['idusuario'],
                'nivel' => 0,
                'nombre' => $user['nombre'],
                'puntos' => 0,
                'fechaRegistro' => $user['fecha_registro'],
            ]]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Credenciales inválidas']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Por favor, complete todos los campos']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método de solicitud no permitido']);
}
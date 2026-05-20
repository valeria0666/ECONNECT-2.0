<?php
require_once '../../database/configdatabase.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $_POST = json_decode(file_get_contents('php://input'), true);
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';
    $nombre = $_POST['nombre'] ?? '';
    $apellido_paterno = $_POST['apellidoPaterno'] ?? '';
    $apellido_materno = $_POST['apellidoMaterno'] ?? '';
    $matricula = $_POST['matricula'] ?? '';
    $materia = $_POST['materia'] ?? '';
    $semestre = $_POST['semestre'] ?? '';

    if ($email && $password && $nombre && $apellido_paterno && $apellido_materno && $matricula && $semestre) {
        $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE correo = :email or idusuario = :matricula");
        $stmt->execute(['email' => $email, 'matricula' => $matricula]);
        $user = $stmt->fetch();

        if ($user) {
            echo json_encode(['success' => false, 'message' => 'El correo electrónico ya está en uso']);
        } else {
            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO usuarios VALUES(:matricula, :email, :hashedPassword, 'alumno', default)");
            $stmt->execute([
                'matricula' => $matricula,
                'email' => $email,
                'hashedPassword' => $hashedPassword
            ]);
            $stmt = $pdo->prepare("INSERT INTO alumnos VALUES(:matricula, :matricula1, :nombre, :apellido_paterno, :apellido_materno)");
            $stmt->execute([
                'matricula' => $matricula,
                'matricula1' => $matricula,
                'nombre' => $nombre,
                'apellido_paterno' => $apellido_paterno,
                'apellido_materno' => $apellido_materno,
            ]);
            // Verificar si el semestre proporcionado existe
            $grupo = str_split($semestre, 1)[1];
            $semestre_num = str_split($semestre, 1)[0];
            $stmt = $pdo->prepare("SELECT * FROM grupo WHERE grupo = :grupo AND semestre = :semestre");
            $stmt->execute(['grupo' => $grupo, 'semestre' => $semestre_num]);
            $grupoExists = $stmt->fetch();
            if (!$grupoExists) {
                // Si el grupo no existe, lo insertamos
                $stmt = $pdo->prepare("insert into grupo select (select count(*) from grupo) as id_grado_grupo, :grupo as grupo, :semestre as semestre  from dual;");
                $stmt->execute(['semestre' => $semestre_num, 'grupo' => $grupo]);
            }
            // Asignar el alumno al grupo
            $stmt = $pdo->prepare("INSERT INTO grupo_alumno SELECT (select count(*) from grupo_alumno) as id_grupo_alumno, :matricula as id_alumno, (select id_grado_grupo from grupo where grupo = :grupo and semestre = :semestre) as id_grupo from dual;");
            $stmt->execute([
                'matricula' => $matricula,
                'grupo' => $grupo,
                'semestre' => $semestre_num
            ]);

            // Verificar si la materia proporcionada existe
            $stmt = $pdo->prepare("SELECT * FROM materias WHERE nombre = :materia");
            $stmt->execute(['materia' => $materia]);
            $materiaExists = $stmt->fetch();
            if (!$materiaExists) {
                // Si la materia no existe, la insertamos
                $stmt = $pdo->prepare("INSERT INTO materias SELECT (SELECT COUNT(*) FROM materias) AS id_materia, :materia AS nombre FROM dual");
                $stmt->execute(['materia' => $materia]);
            }
            // Asignar la materia al alumno
            $stmt = $pdo->prepare("INSERT INTO alumno_materia SELECT (SELECT COUNT(*) FROM alumno_materia) AS id_alumno_materia, :matricula AS id_alumno, (SELECT id_materia FROM materias WHERE nombre = :materia) AS id_materia FROM dual");
            $stmt->execute([
                'matricula' => $matricula,
                'materia' => $materia
            ]);
            echo json_encode(['success' => true]);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Por favor, complete todos los campos']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método de solicitud no permitido']);
}
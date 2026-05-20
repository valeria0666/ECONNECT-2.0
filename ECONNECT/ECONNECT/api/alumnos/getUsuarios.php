<?php
require_once '../../database/configdatabase.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare("select *, materias.nombre as materia from usuarios inner join alumnos on usuarios.idusuario = alumnos.idusuario inner join alumno_materia on alumno_materia.id_alumno=alumnos.idusuario inner join grupo_alumno on grupo_alumno.id_alumno=usuarios.idusuario inner join grupo on grupo.id_grado_grupo=grupo_alumno.id_grupo_alumno inner join materias on materias.id_materia=alumno_materia.id_materia;");
    $stmt->execute();
    $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $usuarios_formateados = [];
    foreach ($usuarios as $usuario) {
        $usuarios_formateados[] = [
            'apellidoPaterno' => $usuario['apellido_paterno'],
            'apellidoMaterno' => $usuario['apellido_materno'],
            'correo' => $usuario['correo'],
            'desafiosMostrados' => [],
            'email' => $usuario['correo'],
            'grado' => $usuario['correo'] == 'admin@econnect.com' ? 'ADMIN' : $usuario['semestre'] . '' . $usuario['grupo'],
            'materia' => $usuario['materia'],
            'matricula' => $usuario['correo'] == 'admin@econnect.com' ? 'ADMIN001' : $usuario['idusuario'],
            'nivel' => 0,
            'nombre' => $usuario['nombre'],
            'puntos' => 0,
            'fechaRegistro' => $usuario['fecha_registro'],
        ];
    }
    $usuarios = $usuarios_formateados;
    echo json_encode(['success' => true, 'usuarios' => $usuarios]);
} else {
    echo json_encode(['success' => false, 'message' => 'Método de solicitud no permitido']);
}
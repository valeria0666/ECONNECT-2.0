# Panel Administrador - Econnect

## Descripción
El panel administrador de Econnect es una herramienta completa para gestionar usuarios, generar reportes detallados y administrar la plataforma de sostenibilidad ambiental. Solo el correo `admin@econnect.com` tiene acceso a estas funcionalidades.

## Acceso al Panel Administrador

### Requisitos
- **Correo exclusivo**: Solo `admin@econnect.com` puede acceder al panel
- **Contraseña**: Cualquier contraseña (el sistema verifica solo el correo)
- **Navegador**: Compatible con JavaScript moderno

### Pasos para Acceder
1. Abrir la aplicación Econnect
2. Hacer clic en "Iniciar Sesión"
3. Ingresar:
   - **Correo**: `admin@econnect.com`
   - **Contraseña**: Cualquier contraseña
4. El panel administrador aparecerá automáticamente

## Funcionalidades del Panel

### 1. Gestión de Usuarios
- **Ver usuarios**: Lista completa de todos los usuarios registrados
- **Editar usuarios**: Modificar información de usuarios existentes
- **Eliminar usuarios**: Remover usuarios de la plataforma
- **Filtros**: Buscar y filtrar usuarios por nombre, puntos, semestre, etc.

### 2. Generación de Reportes

#### Tipos de Reportes Disponibles

##### A. Reporte Completo (PDF)
- **Contenido**:
  - Nombre completo del alumno
  - Matrícula
  - Correo electrónico
  - Semestre y grupo
  - Materia
  - Puntos acumulados
  - **Nivel actual** (calculado automáticamente)
  - **Porcentaje de avance** (con barra visual)
  - Estado (Activo/Inactivo)
  - Fecha de registro
- **Estadísticas incluidas**:
  - Total de usuarios
  - Usuarios activos
  - Promedio de puntos
  - Tasa de actividad

##### B. Reporte Excel (CSV)
- **Formato**: Archivo CSV compatible con Excel
- **Columnas**: Mismas que el reporte PDF
- **Características**:
  - Codificación UTF-8 con BOM
  - Nombres de archivo con fecha y filtros
  - Compatible con análisis de datos

##### C. Reporte JSON
- **Formato**: Archivo JSON estructurado
- **Contenido**:
  - Metadatos del reporte
  - Estadísticas generales
  - Lista completa de usuarios con datos calculados
  - Información adicional como nivel y porcentaje de avance

##### D. Reporte por Grupos
- **Organización**: Separado por semestre y grupo
- **Estadísticas por grupo**:
  - Total de usuarios
  - Usuarios activos
  - Promedio de puntos
  - Puntos máximos
- **Tabla detallada** por cada grupo

#### Filtros de Reportes
- **Por semestre**: 1° a 9° semestre
- **Por grupo**: A, B, C
- **Combinados**: Semestre + Grupo específico

### 3. Estadísticas Detalladas

#### Métricas Principales
- **Total de usuarios**: Número total de registros
- **Usuarios activos**: Con puntos > 0
- **Promedio de puntos**: Media aritmética de puntos
- **Tasa de actividad**: Porcentaje de usuarios activos

#### Estadísticas Avanzadas
- **Nivel más común**: Nivel con más usuarios
- **Promedio de avance**: Porcentaje promedio de progreso
- **Usuarios avanzados**: Con ≥50% de avance en su nivel
- **Usuarios principiantes**: Con <25% de avance en su nivel

#### Distribución por Niveles
- **Gráfico visual**: Barras de progreso por nivel
- **Conteo de usuarios**: Por cada nivel
- **Porcentaje de distribución**: Relativo al total

### 4. Cálculo de Niveles y Avance

#### Sistema de Niveles
- **Fórmula**: `Nivel = Math.floor(Puntos / 100) + 1`
- **Ejemplo**: 
  - 0-99 puntos = Nivel 1
  - 100-199 puntos = Nivel 2
  - 200-299 puntos = Nivel 3

#### Porcentaje de Avance
- **Fórmula**: `((Puntos - PuntosNivelActual) / 100) * 100`
- **Ejemplo**:
  - Usuario con 150 puntos = Nivel 2, 50% de avance
  - Usuario con 75 puntos = Nivel 1, 75% de avance

### 5. Gestión de Cupones
- **Agregar cupones**: Código y descripción
- **Lista de cupones activos**: Gestión de cupones existentes
- **Validación**: Verificación de códigos únicos

## Características Técnicas

### Seguridad
- **Acceso restringido**: Solo correo específico
- **Verificación automática**: Al iniciar sesión
- **Datos protegidos**: Información sensible resguardada

### Interfaz de Usuario
- **Diseño responsivo**: Compatible con móviles y desktop
- **Navegación intuitiva**: Menús claros y organizados
- **Feedback visual**: Notificaciones y confirmaciones
- **Barras de progreso**: Visualización del avance

### Exportación de Datos
- **Múltiples formatos**: PDF, Excel, JSON
- **Nombres descriptivos**: Incluyen fecha y filtros
- **Codificación correcta**: UTF-8 para caracteres especiales
- **Compatibilidad**: Funciona en diferentes navegadores

## Solución de Problemas

### Problema: No aparece el panel administrador
**Solución**:
1. Verificar que el correo sea exactamente `admin@econnect.com`
2. Cerrar sesión y volver a iniciar
3. Limpiar caché del navegador
4. Verificar que JavaScript esté habilitado

### Problema: Los reportes no se generan
**Solución**:
1. Verificar que haya usuarios registrados
2. Comprobar permisos de descarga del navegador
3. Intentar con un navegador diferente
4. Verificar espacio en disco

### Problema: Datos incorrectos en reportes
**Solución**:
1. Verificar que los usuarios tengan datos completos
2. Revisar el formato de fecha de registro
3. Comprobar que los puntos estén en formato numérico

### Problema: Filtros no funcionan
**Solución**:
1. Verificar que los usuarios tengan semestre/grupo asignado
2. Limpiar filtros y volver a aplicar
3. Recargar la página

## Notas Importantes

### Datos Requeridos
Para reportes completos, los usuarios deben tener:
- Nombre completo
- Matrícula
- Correo electrónico
- Semestre/grupo
- Materia
- Puntos (numérico)

### Limitaciones
- Los reportes se generan con datos del navegador local
- No hay persistencia en servidor
- Los datos se pierden al limpiar el navegador

### Recomendaciones
- Generar reportes regularmente
- Exportar en múltiples formatos
- Verificar datos antes de generar reportes
- Mantener copias de seguridad de reportes importantes

## Contacto y Soporte
Para problemas técnicos o solicitudes de nuevas funcionalidades, contactar al equipo de desarrollo de Econnect.

---
**Versión**: 2.0  
**Última actualización**: Diciembre 2024  
**Compatibilidad**: Navegadores modernos con JavaScript habilitado 
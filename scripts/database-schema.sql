-- Script SQL para la aplicación de Planificación Escolar
-- Base de datos: school_planning_system

-- Tabla de usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    cedula VARCHAR(20) UNIQUE,
    telefono VARCHAR(20),
    direccion TEXT,
    biografia TEXT,
    foto_url VARCHAR(500),
    fecha_nacimiento DATE,
    especialidad VARCHAR(100),
    titulo VARCHAR(200),
    anos_experiencia INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de instituciones educativas
CREATE TABLE instituciones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    codigo VARCHAR(50) UNIQUE,
    direccion TEXT,
    telefono VARCHAR(20),
    email VARCHAR(100),
    logo_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de años escolares
CREATE TABLE anos_escolares (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL, -- ej: "2023-2024"
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    activo BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de materias/áreas de formación
CREATE TABLE materias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL, -- ej: "COMPUTACIÓN"
    codigo VARCHAR(20),
    descripcion TEXT,
    color VARCHAR(7) DEFAULT '#3B82F6', -- Color hex para identificación visual
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de grados/años
CREATE TABLE grados (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL, -- ej: "3ER AÑO"
    nivel VARCHAR(50), -- ej: "SECUNDARIA"
    orden INTEGER, -- Para ordenamiento
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de secciones
CREATE TABLE secciones (
    id SERIAL PRIMARY KEY,
    grado_id INTEGER REFERENCES grados(id) ON DELETE CASCADE,
    nombre VARCHAR(10) NOT NULL, -- ej: "A", "B", "C"
    turno VARCHAR(20), -- ej: "MAÑANA", "TARDE"
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de proyectos educativos
CREATE TABLE proyectos (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    institucion_id INTEGER REFERENCES instituciones(id) ON DELETE SET NULL,
    ano_escolar_id INTEGER REFERENCES anos_escolares(id) ON DELETE CASCADE,
    materia_id INTEGER REFERENCES materias(id) ON DELETE CASCADE,
    grado_id INTEGER REFERENCES grados(id) ON DELETE CASCADE,
    seccion_id INTEGER REFERENCES secciones(id) ON DELETE CASCADE,
    
    nombre VARCHAR(200) NOT NULL,
    tema_indispensable TEXT,
    tema_proyecto TEXT,
    periodo VARCHAR(50), -- ej: "2DO LAPSO ENERO-MARZO"
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de planificaciones semanales
CREATE TABLE planificaciones (
    id SERIAL PRIMARY KEY,
    proyecto_id INTEGER REFERENCES proyectos(id) ON DELETE CASCADE,
    
    semana_inicio DATE NOT NULL,
    semana_fin DATE NOT NULL,
    tema_generador VARCHAR(200),
    referente_teorico TEXT,
    contenido TEXT NOT NULL,
    actividad_evaluativa TEXT,
    instrumento_evaluacion VARCHAR(200),
    fecha_entrega DATE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de evaluaciones/plan de evaluación
CREATE TABLE evaluaciones (
    id SERIAL PRIMARY KEY,
    proyecto_id INTEGER REFERENCES proyectos(id) ON DELETE CASCADE,
    
    numero INTEGER NOT NULL,
    fecha DATE NOT NULL,
    descripcion TEXT NOT NULL,
    tipo VARCHAR(50), -- ej: "TALLER", "EXAMEN", "PROYECTO"
    ponderacion_porcentaje DECIMAL(5,2), -- ej: 25.00 para 25%
    ponderacion_puntos DECIMAL(5,2), -- ej: 4.5 para 4.5 pts
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de instrumentos de evaluación
CREATE TABLE instrumentos_evaluacion (
    id SERIAL PRIMARY KEY,
    proyecto_id INTEGER REFERENCES proyectos(id) ON DELETE CASCADE,
    
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    tipo VARCHAR(50), -- ej: "RUBRICA", "LISTA_COTEJO", "ESCALA"
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de aspectos de evaluación (criterios)
CREATE TABLE aspectos_evaluacion (
    id SERIAL PRIMARY KEY,
    instrumento_id INTEGER REFERENCES instrumentos_evaluacion(id) ON DELETE CASCADE,
    
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    ponderacion_porcentaje DECIMAL(5,2) NOT NULL,
    puntuacion_maxima DECIMAL(5,2) NOT NULL,
    orden INTEGER DEFAULT 1,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de configuración del sistema
CREATE TABLE configuracion_sistema (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    
    color_primario VARCHAR(7) DEFAULT '#6366F1',
    color_secundario VARCHAR(7) DEFAULT '#8B5CF6',
    color_acento VARCHAR(7) DEFAULT '#06B6D4',
    fuente_principal VARCHAR(50) DEFAULT 'Inter',
    fuente_secundaria VARCHAR(50) DEFAULT 'Roboto',
    logo_institucional_url VARCHAR(500),
    
    -- Información institucional personalizable
    nombre_institucion VARCHAR(200),
    codigo_institucion VARCHAR(50),
    direccion_institucion TEXT,
    telefono_institucion VARCHAR(20),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(usuario_id) -- Un usuario solo puede tener una configuración
);

-- Tabla de reportes generados (historial)
CREATE TABLE reportes_generados (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    proyecto_id INTEGER REFERENCES proyectos(id) ON DELETE CASCADE,
    
    tipo VARCHAR(50) NOT NULL, -- ej: "RESUMEN", "PLANIFICACIONES", "EVALUACIONES"
    nombre VARCHAR(200) NOT NULL,
    parametros JSONB, -- Filtros aplicados al generar el reporte
    archivo_url VARCHAR(500),
    formato VARCHAR(10), -- ej: "PDF", "CSV", "TXT"
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar rendimiento
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_proyectos_usuario ON proyectos(usuario_id);
CREATE INDEX idx_proyectos_ano_escolar ON proyectos(ano_escolar_id);
CREATE INDEX idx_planificaciones_proyecto ON planificaciones(proyecto_id);
CREATE INDEX idx_planificaciones_fecha ON planificaciones(semana_inicio, semana_fin);
CREATE INDEX idx_evaluaciones_proyecto ON evaluaciones(proyecto_id);
CREATE INDEX idx_evaluaciones_fecha ON evaluaciones(fecha);
CREATE INDEX idx_aspectos_instrumento ON aspectos_evaluacion(instrumento_id);

-- Triggers para actualizar timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_proyectos_updated_at BEFORE UPDATE ON proyectos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_planificaciones_updated_at BEFORE UPDATE ON planificaciones FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_evaluaciones_updated_at BEFORE UPDATE ON evaluaciones FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_configuracion_updated_at BEFORE UPDATE ON configuracion_sistema FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Datos iniciales de ejemplo
INSERT INTO instituciones (nombre, codigo, direccion) VALUES 
('Unidad Educativa Colegio "Santa Luisa"', 'UECSL001', 'Prado de María - Caracas');

INSERT INTO anos_escolares (nombre, fecha_inicio, fecha_fin, activo) VALUES 
('2023-2024', '2023-09-01', '2024-07-31', true);

INSERT INTO materias (nombre, codigo, color) VALUES 
('COMPUTACIÓN', 'COMP', '#3B82F6'),
('MATEMÁTICA', 'MAT', '#EF4444'),
('LENGUA Y LITERATURA', 'LYL', '#10B981'),
('CIENCIAS NATURALES', 'CN', '#F59E0B'),
('CIENCIAS SOCIALES', 'CS', '#8B5CF6');

INSERT INTO grados (nombre, nivel, orden) VALUES 
('1ER AÑO', 'SECUNDARIA', 1),
('2DO AÑO', 'SECUNDARIA', 2),
('3ER AÑO', 'SECUNDARIA', 3),
('4TO AÑO', 'SECUNDARIA', 4),
('5TO AÑO', 'SECUNDARIA', 5);

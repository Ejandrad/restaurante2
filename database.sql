CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20) NOT NULL
);

CREATE TABLE ordenes (
    id SERIAL PRIMARY KEY,
    cliente_id INT REFERENCES clientes(id),
    plato VARCHAR(100) NOT NULL,
    estado VARCHAR(20) DEFAULT 'pending',
    fecha TIMESTAMP DEFAULT now()
);
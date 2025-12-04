-- PetSmart database (cleaned subset)
CREATE DATABASE IF NOT EXISTS PetSmart;
USE PetSmart;

-- Table: Tutor (cliente)
CREATE TABLE IF NOT EXISTS Tutor (
  id_tutor INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(120),
  telefone VARCHAR(20)
);

-- Table: Pet
CREATE TABLE IF NOT EXISTS Pet (
  id_pet INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(80) NOT NULL,
  especie VARCHAR(40),
  raca VARCHAR(60),
  id_tutor INT,
  FOREIGN KEY (id_tutor) REFERENCES Tutor(id_tutor)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

-- Table: Servico
CREATE TABLE IF NOT EXISTS Servico (
  id_servico INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  duracao_min INT,
  preco DECIMAL(10,2)
);

-- Table: Agendamento
CREATE TABLE IF NOT EXISTS Agendamento (
  id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
  id_pet INT NOT NULL,
  id_servico INT NOT NULL,
  data_agendamento DATE NOT NULL,
  horario TIME NOT NULL,
  observacao TEXT,
  status VARCHAR(15) NOT NULL,
  FOREIGN KEY (id_pet) REFERENCES Pet(id_pet)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  FOREIGN KEY (id_servico) REFERENCES Servico(id_servico)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- Sample data
INSERT INTO Tutor (nome, email, telefone) VALUES
  ('Ana Silva', 'ana@example.com', '11999990000'),
  ('Carlos Souza', 'carlos@example.com', '21988887777');

INSERT INTO Pet (nome, especie, raca, id_tutor) VALUES
  ('Rex', 'Cão', 'Vira-Lata', 1),
  ('Mimi', 'Gato', 'Siamês', 2);

INSERT INTO Servico (nome, duracao_min, preco) VALUES
  ('Banho e Tosa', 60, 80.00),
  ('Vacinação', 15, 50.00),
  ('Consulta Veterinária', 30, 100.00);

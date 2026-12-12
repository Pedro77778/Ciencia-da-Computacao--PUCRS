CREATE TABLE Medico 
( 
 CRM VARCHAR2(20) PRIMARY KEY,  
 especialidade VARCHAR2(20) DEFAULT 'Traumatologista',
 nome VARCHAR2(50) NOT NULL
); 

DROP TABLE Medico CASCADE CONSTRAINTS;

DESCRIBE Medicos;

SELECT * FROM USER_TABLES;

CREATE TABLE Paciente 
( 
 CPF VARCHAR2(11) PRIMARY KEY,
 nome VARCHAR2(50) NOT NULL
); 

CREATE TABLE telefone
( 
 telefone VARCHAR2(11) PRIMARY KEY,  
 CPF VARCHAR2(11) NOT NULL,
 FOREIGN KEY (CPF) REFERENCES Paciente (CPF)
); 

CREATE TABLE Atende 
( 
 CRM VARCHAR2(20),  
 CPF VARCHAR2(11),  
 data DATE,
 PRIMARY KEY (CRM, CPF, data),
 FOREIGN KEY (CRM) REFERENCES Medico,
 FOREIGN KEY (CPF) REFERENCES Paciente
); 

CREATE TABLE Prescrição 
( 
 id INT PRIMARY KEY,  
 medicamento VARCHAR(40),  
 dose NUMBER(9,2),  
 CRM VARCHAR2(20),  
 CPF VARCHAR2(11),  
 data DATE,  
 FOREIGN KEY (CRM, CPF, data) REFERENCES Atende
); 

INSERT INTO Medico VALUES ('RS2040', 'Traumatologista', 'Denise Bandeira');
INSERT INTO Medico (CRM, nome, especialidade) VALUES ('RS2042', 'João Fernando', 'Psiquiatra');
INSERT INTO Medico (CRM, nome) VALUES ('RS2044', 'Ana Moreira');

SELECT * 
FROM Medico;


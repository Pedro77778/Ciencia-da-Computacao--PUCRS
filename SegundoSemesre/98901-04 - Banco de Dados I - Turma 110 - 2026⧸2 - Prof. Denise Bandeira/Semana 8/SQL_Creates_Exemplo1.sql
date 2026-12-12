Descrição do banco de dadosConsidere o banco de dados sobre um sistema para registro das corridas de taxi realizadas por passageiros. O sistema mantém cadastro dos passageiros e dos taxis, com seus respectivos motoristas, e também o registro das corridas realizadas pelos taxis e com que passageiros.Crie uma tabela de cada vez!CREATE TABLE Taxi (	Prefixo VARCHAR2(4) PRIMARY KEY,	Placa VARCHAR2(7) NOT NULL,	Marca VARCHAR2(30),	Modelo VARCHAR2(30),	NomeMotorista VARCHAR2(30) NOT NULL,	Ano NUMBER(4) NOT NULL);CREATE TABLE Passageiro (	CPF NUMBER(11) PRIMARY KEY,	Nome VARCHAR2(30),	email VARCHAR2(30),	telefone NUMBER(8),	BairroDoPAssageiro VARCHAR2(30));CREATE TABLE Corrida (	Id NUMBER(6) PRIMARY KEY,	BairroDaPartida VARCHAR2(30),	Valor NUMBER(5,2),	Kms NUMBER(5),	Prefixo VARCHAR2(4) REFERENCES Taxi,	CPF NUMBER(11) REFERENCES Passageiro
);

OU

CREATE TABLE Corrida (	Id NUMBER(6) PRIMARY KEY,	BairroDaPartida VARCHAR2(30),	Valor NUMBER(5,2),	Kms NUMBER(5),	Prefixo VARCHAR2(4),	CPF NUMBER(11),
	CONSTRAINT FkCorridaTaxi FOREIGN KEY (Prefixo) REFERENCES Taxi,	CONSTRAINT FkCorridaPassageiro FOREIGN KEY (CPF) REFERENCES Passageiro);
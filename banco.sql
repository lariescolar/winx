-- Banco de dados do mapa colaborativo Deságua ZN
-- Para criar: mysql -u root -p < banco.sql

CREATE DATABASE IF NOT EXISTS desagua_zn
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE desagua_zn;

CREATE TABLE IF NOT EXISTS registros (
  id         INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  categoria  VARCHAR(20)   NOT NULL,
  bairro     VARCHAR(60)   NOT NULL,
  referencia VARCHAR(120)  NULL,
  descricao  VARCHAR(300)  NOT NULL,
  lat        DECIMAL(9,6)  NOT NULL,
  lng        DECIMAL(9,6)  NOT NULL,
  foto       VARCHAR(80)   NULL,
  status     VARCHAR(40)   NOT NULL DEFAULT 'recebido',
  criado_em  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_categoria (categoria),
  INDEX idx_criado_em (criado_em)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
# Node Hash & AES API

Uma aplicação Node.js para **estudo** de criptografia (hash/HMAC e AES) e conceitos básicos de Kubernetes.  

> ⚠️ **Atenção:** este projeto é apenas para fins educacionais — não é código pronto para produção.

---

## ⚠️ Aviso Importante
- Todos os exemplos usam **chaves fictícias**.  
- Não utilize chaves reais ou dados sensíveis neste projeto.  
- Endpoints **não possuem autenticação** e são apenas para testes locais ou privados.  
- O objetivo é **aprender e testar conceitos**, não criar um sistema seguro ou pronto para produção.

---

## Tecnologias

- **Node.js**  
- **Express.js**  
- **Crypto (Node.js)**  
- **Kubernetes** (Deployment e Service de estudo)

---

## Objetivo do Projeto
Este projeto foi criado para estudar:
- Conceitos de hashing (SHA-512) e HMAC.  
- Criptografia simétrica com AES-256-CCM.  
- Criação de APIs REST simples com Express.js.  
- Conceitos básicos de Docker e Kubernetes (Deployment e Service).  

---

## 🔹 Hasher (hasher.js)

Classe responsável por gerar hashes e criptografar dados.

### Métodos

#### `encryptHash(data)`
- Gera hash SHA-512 de uma string.  
- **Parâmetros:** `data` (string)  
- **Retorno:** Hash hexadecimal

#### `encryptHmac(data, key)`
- Gera HMAC SHA-512 com chave.  
- **Parâmetros:**  
  - `data` (string)  
  - `key` (string)  
- **Retorno:** Hash hexadecimal

#### `aesEncrypt(key, data)`
- Criptografa dados com AES-256-CCM.  
- **Parâmetros:**  
  - `key` (string, 32 caracteres)  
  - `data` (string)  
- **Retorno:** `{ encrypted: string, iv: string }`

#### `aesDecrypt(key, iv, encrypted)`
- Descriptografa dados AES-256-CCM.  
- **Parâmetros:**  
  - `key` (string, 32 caracteres)  
  - `iv` (string)  
  - `encrypted` (string)  
- **Retorno:** Texto original (`utf-8`)

---

## 🔹 Endpoints (index.js)

### `GET /hash/:data`
- Gera hash SHA-512 ou HMAC SHA-512 quando `key` é fornecido.  
- **Query Parameters:** `key` (opcional)  
- **Exemplo:**  
  - `/hash/hello` → SHA-512  
  - `/hash/hello?key=secret` → HMAC SHA-512

### `GET /aes/:data`
- Criptografa ou descriptografa dados AES-256-CCM.  
- **Query Parameters:**  
  - `key` (obrigatório, 32 chars)  
  - `iv` (necessário apenas para descriptografar)  
  - `decrypt` (opcional)  
- **Exemplo Criptografia:**  
  - `/aes/hello?key=01234567890123456789012345678901`  
  - Retorna `{ encrypted: "<hex>", iv: "<hex>" }`  
- **Exemplo Descriptografia:**  
  - `/aes/<encrypted>?key=01234567890123456789012345678901&iv=<iv>&decrypt=true`  
  - Retorna `{ response: "hello" }`

### `GET /`
- Health check simples  
- **Retorno:**  
```json
{ "response": "healthy server" }





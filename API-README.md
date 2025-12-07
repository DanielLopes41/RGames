# 📚 Mini Documentação da API RGames

## Autenticação

### Criar Admin
- **POST** `/admin`
- **Body:**
  ```json
  {
    "email": "email@exemplo.com",
    "password": "SenhaForte123"
  }
  ```
  - `password`: mínimo 8, máximo 200 caracteres, ao menos 1 minúscula e 1 maiúscula.

### Criar Cliente
- **POST** `/customer`
- **Body:** igual ao admin.

### Login
- **POST** `/sessions`
- **Body:**
  ```json
  {
    "email": "email@exemplo.com",
    "password": "SenhaForte123"
  }
  ```
- **Resposta:** `{ "accessToken": "...", "message": "Login completed successfully" }`
- **Cookies:** `refreshToken` (HTTP Only)

### Refresh Token
- **POST** `/auth/refresh`
- **Cookie:** `refreshToken` obrigatório

---

## Listings

### Criar Listing
- **POST** `/listing` (requer login)
- **Body:**
  ```json
  {
    "description": "Descrição detalhada com pelo menos 20 caracteres.",
    "price": 100,
    "rentalDurationMonths": 6,
    "title": "Título entre 8 e 40 caracteres",
    "loginMethod": "Método de login (15-500 caracteres)",
    "attachmentsIds": ["id1", "id2"]
  }
  ```

### Editar Listing
- **PUT** `/listing` (requer login)
- **Body:** igual ao criar, mas incluir também:
  ```json
  {
    "listingId": "id_do_listing"
    // ...demais campos
  }
  ```

### Deletar Listing
- **DELETE** `/listings/:listingId` (requer login)

### Listar Listings Aprovados
- **GET** `/listing`

---

## Listing Attachments

### Upload de Anexo
- **POST** `/listingAttachment` (requer login)
- **FormData:** campo `file` (arquivo a ser enviado)

---

## Rent

### Alugar um Listing
- **POST** `/rent/listing` (requer login)
- **Body:**
  ```json
  {
    "listingId": "id_do_listing"
  }
  ```

### Listar Rents Ativos
- **GET** `/rents` (requer login)

---

## Observações
- Rotas protegidas exigem autenticação via Bearer Token (`accessToken`).
- Para upload, envie como `multipart/form-data`.
- Campos obrigatórios seguem as validações dos schemas Zod nos controllers.

Se quiser exemplos de requisições curl ou detalhes de respostas, só pedir!

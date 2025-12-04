PetSmart - Projeto de Extensão (Entrega)
Equipe:
- Vitor Soares Campos
- Livia Teixeira Campos
- Caio Vinicius Migliatti

Estrutura:
- petsmart.sql        -> script SQL para criar o banco de dados e inserir dados de exemplo
- server.js           -> backend Node.js (Express) com endpoints para agendamentos
- package.json
- .env.example
- /public             -> frontend (index.html, styles.css, app.js)

Como executar (local):
1. Instale o MySQL (ou use MariaDB) e crie o banco executando o script petsmart.sql:
   - mysql -u root -p < petsmart.sql
2. Copie .env.example para .env e ajuste as credenciais (DB_USER, DB_PASS, DB_HOST)
3. Instale dependências:
   - npm install
4. Inicie o servidor:
   - npm start
5. Abra no navegador:
   - http://localhost:3000

Observações:
- O frontend consome os endpoints em /api (mesmo servidor) para listar tutores, pets, serviços e agendamentos.
- Esta entrega foca na tabela "Agendamento" (formulário de cadastro e listagem) conforme solicitado.
- Layout com visual limpo; foi adicionada validação básica no backend e frontend.

Arquivo enviado originalmente: "Banco Pet Smart.sql" (utilizei para referência e reconstruí um script limpo com as tabelas mínimas necessárias).

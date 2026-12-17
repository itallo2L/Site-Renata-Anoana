# Site Renata Anoana

Vitrine online + painel administrativo para a **Renata Anoana Acessórios** (pratas e bijuterias).

A cliente precisava expor seu catálogo de produtos e receber pedidos sem manter uma loja virtual completa (sem carrinho, pagamento online, estoque etc.). O site funciona como vitrine: cada produto tem um botão que abre o WhatsApp com uma mensagem pronta, e o fechamento do pedido acontece por lá. O painel administrativo deixa quem administra adicionar, editar e remover produtos e categorias sem depender de um desenvolvedor a cada mudança — o catálogo público reflete o banco de dados em tempo real.

## Tecnologias

- **Frontend:** HTML/CSS/JS estático, hospedado no **GitHub Pages**.
- **Painel admin** (`admin/index.html`): CRUD de produtos e categorias, autenticado.
- **Backend:** Node.js, funções serverless na **Vercel** (`/api`).
- **Banco de dados:** **RavenDB Cloud** (NoSQL orientado a documentos), autenticado por certificado cliente.
- **Imagens:** commitadas no próprio repositório via API do GitHub.
- **Autenticação:** senha com hash **bcrypt** + sessão por cookie assinado (HMAC), sem framework de auth.

## Estrutura

```
index.html        → vitrine pública (estático, GitHub Pages)
admin/index.html  → painel de administração
api/              → backend serverless (Vercel)
scripts/          → scripts utilitários (migrations para o RavenDB)
backups/          → backups/dumps do banco de dados
```

## Deploy

- Site estático: GitHub Pages ([renataanoana.com.br](https://renataanoana.com.br))
- API: Vercel
- Banco: RavenDB Cloud

Variáveis de ambiente necessárias e passos de configuração detalhados estão em `.env.example`.

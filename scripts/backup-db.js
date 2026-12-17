// Exporta todos os documentos do RavenDB (produtos e categorias) para um
// arquivo JSON local, como backup de segurança antes de mexer no catálogo.
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { getStore } = require('../api/_lib/ravendb');

async function dumpPrefix(session, prefix) {
  const docs = await session.advanced.loadStartingWith(prefix, { pageSize: 1024 });
  return docs.map((doc) => ({
    id: session.advanced.getDocumentId(doc),
    data: doc,
  }));
}

async function main() {
  const store = getStore();
  const session = store.openSession();

  const [products, categories] = await Promise.all([
    dumpPrefix(session, 'products/'),
    dumpPrefix(session, 'categories/'),
  ]);

  const backup = {
    database: process.env.RAVENDB_DATABASE,
    createdAt: new Date().toISOString(),
    products,
    categories,
  };

  const dir = path.join(__dirname, '..', 'backups');
  fs.mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(dir, `backup-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(backup, null, 2), 'utf8');

  console.log(`Backup salvo em ${file}`);
  console.log(`Produtos: ${products.length} | Categorias: ${categories.length}`);

  store.dispose();
}

main().catch((err) => {
  console.error('Falha ao gerar backup:', err);
  process.exit(1);
});

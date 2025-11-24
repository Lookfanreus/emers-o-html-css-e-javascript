# Projeto: Catálogo de Tecnologias

## Visão Geral
Aplicação web que apresenta um catálogo de linguagens, frameworks, ferramentas e conceitos relacionados a desenvolvimento de software usando a fonte de dados `data.json`.

## Fonte de Dados (data.json)
Array de objetos com campos:
- nome
- descricao
- ano
- criador
- usos (lista de strings)
- link

## Funcionalidades Principais
- Listagem: renderiza todos os itens do catálogo em cards ou tabela.
- Busca textual: filtra por termo em nome ou descrição.
- Filtro por categoria implícita: permite filtrar usando valores presentes em "usos" (ex: backend, frontend, DevOps, segurança).
- Ordenação: por nome (A–Z), ano (asc/desc) ou tipo (linguagem vs ferramenta) quando derivado.
- Detalhes: ao clicar em um item, exibe bloco expandido com descrição completa e lista de usos.
- Link externo: cada item possui link oficial abrindo em nova aba.
- Contagem dinâmica: exibe total de resultados visíveis após filtros.
- Highlight de busca: destaca termos encontrados.
- Agrupamento opcional: separa por faixas de ano (ex: <1990, 1990–2009, >=2010).
- Responsividade: layout adaptado para mobile, tablet e desktop.
- Acessibilidade: uso de semântica (aria-label, roles, foco navegável).
- Cache leve: evita recarregamento repetido do JSON usando localStorage ou em memória.
- Estado preservado: filtros e busca mantidos ao recarregar (opcional).

## Estrutura Sugerida de Pastas
- index.html: markup principal.
- styles/ (CSS modular).
- scripts/:
  - fetchData.js (carregamento e validação).
  - renderList.js (montagem do DOM).
  - filters.js (lógica de busca/filtro/ordenação).
- assets/ (ícones ou logos).
- data.json (fonte de dados).

## Exemplo de Fluxo de Carregamento
1. Carregar `data.json` via fetch.
2. Validar campos obrigatórios.
3. Indexar textos para busca (normalização e remoção de acentos).
4. Renderizar lista inicial.
5. Escutar eventos de input (busca), change (filtros), click (detalhes).

## Melhorias Futuras
- Paginação ou scroll infinito.
- Categoria explícita adicionando campo "tipo".
- Modo escuro (dark theme).
- Exportação de seleção (JSON/CSV).
- Testes automatizados (ex: Cypress para E2E).
- Pré-busca com Web Worker para performance.

## Qualidade e Validação
- JSON validado (sem vírgulas sobrando e com colchetes corretos).
- Possível normalizar acentuação para busca robusta.
- Monitorar desempenho (tempo de render > N items).

## Contribuição
1. Criar branch.
2. Ajustar ou adicionar funcionalidade.
3. Executar testes locais.
4. Abrir PR descrevendo mudanças.

## Licença
Definir licença (ex: MIT) conforme necessidade do projeto.

## Instalação e Execução
1. Clone ou copie os arquivos para uma pasta local.
2. Abra `index.html` diretamente no navegador ou use um servidor simples:
   - Python: `python -m http.server 5500`
   - Node (http-server): `npx http-server .`
3. Garanta que `data.json` esteja na mesma pasta ou ajuste o caminho no script.

## Estrutura do Objeto (data.json)
Cada item segue o formato:
```json
{
  "nome": "Exemplo",
  "descricao": "Texto descritivo.",
  "ano": 2024,
  "criador": "Autor",
  "usos": ["categoria1", "categoria2"],
  "link": "https://exemplo.dev/"
}
```

## Exemplo de Carregamento (fetch + render)
```html
<script>
async function carregar() {
  const res = await fetch('data.json');
  const dados = await res.json();
  render(dados);
}

function render(lista) {
  const root = document.getElementById('catalogo');
  root.innerHTML = lista.map(item => `
    <article class="card">
      <h2>${item.nome}</h2>
      <p>${item.descricao}</p>
      <small>Ano: ${item.ano}</small>
      <details>
        <summary>Usos</summary>
        <ul>${item.usos.map(u => `<li>${u}</li>`).join('')}</ul>
      </details>
      <a href="${item.link}" target="_blank" rel="noopener">Documentação</a>
    </article>
  `).join('');
}

carregar();
</script>
```

## Busca Normalizada (Remoção de Acentos)
```js
function normalizar(t) {
  return t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
}

function filtrar(dados, termo) {
  const n = normalizar(termo);
  return dados.filter(it =>
    normalizar(it.nome).includes(n) ||
    normalizar(it.descricao).includes(n) ||
    it.usos.some(u => normalizar(u).includes(n))
  );
}
```

## Ordenação Exemplo
```js
function ordenar(dados, chave='nome', dir='asc') {
  const mult = dir === 'asc' ? 1 : -1;
  return [...dados].sort((a,b) => {
    if (a[chave] < b[chave]) return -1 * mult;
    if (a[chave] > b[chave]) return 1 * mult;
    return 0;
  });
}
```

## Performance
- Debounce em inputs de busca (ex: 250ms).
- Reuso de nós (evitar `innerHTML` completo para listas grandes).
- Pré-indexação: montar mapa de termos -> ids.
- Lazy rendering: dividir em blocos (requestIdleCallback / IntersectionObserver).
- Compressão do JSON (em produção, servir gzip/br).

## Acessibilidade Extra
- Adicionar `aria-live="polite"` na contagem de resultados.
- Foco navegável: `tabindex="0"` em cards.
- Contraste adequado (WCAG AA).

## Roadmap Ampliado
- [ ] Adicionar campo "tipo" (linguagem, framework, ferramenta, conceito).
- [ ] Agrupamento por década.
- [ ] Toggle modo escuro.
- [ ] Exportar seleção (CSV).
- [ ] Web Worker para indexação.
- [ ] Testes unitários (Jest) e E2E (Cypress).
- [ ] Internacionalização (i18n).
- [ ] Categorização automática por heurísticas (ex: presença de termos em "usos").
- [ ] PWA (manifest + service worker).
- [ ] Página de detalhes dedicada (rota/hash).

## Sugestão de Classes CSS (Esqueleto)
```css
.catalogo-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill,minmax(260px,1fr));
}

.card {
  border: 1px solid #ddd;
  padding: .75rem 1rem;
  border-radius: .5rem;
  background: #fff;
}

.dark .card { background:#1e1e1e; border-color:#333; }
```

## Validação Rápida do JSON (Node)
```js
import fs from 'node:fs';
const raw = fs.readFileSync('data.json','utf-8');
JSON.parse(raw);
console.log('JSON válido.');
```

## Contribuição (Fluxo Rápido)
1. Criar branch: `feat/nova-funcionalidade`.
2. Implementar e documentar.
3. Rodar validações.
4. Abrir PR descrevendo mudança e impacto.

## Licença
Definir licença (ex: MIT) conforme necessidade do projeto.


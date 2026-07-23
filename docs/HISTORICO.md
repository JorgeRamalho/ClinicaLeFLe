# Histórico de registros — Clínica LeFle

Registro das alterações realizadas no projeto via interação com a IA, para manter a linha do tempo do GitHub alinhada às decisões de produto e código.

## 2026-07-22 — Fundação do site e identidade

### Criação inicial
- Estrutura de pastas: `css/`, `js/`, `assets/`, `docs/`
- Página institucional com hero, sobre, cuidados e formulário de contato
- Identidade visual: tipografia (Cormorant Garamond + Figtree), paleta sage/champagne
- Slogan: *Cuidado estético com leveza e precisão*
- Logo (símbolo L/F), logo marca, imagens de atmosfera
- Guia em `docs/identidade-visual.md`

### Correções da logo no cabeçalho
- Remoção de SVG com encoding inválido (quebra no “í” de Clínica)
- Logo marca transparente em PNG no header/footer
- Ajuste de proporção e CSS da marca

### Arquivos excluídos / limpeza
- Scripts temporários de geração de logo
- Previews `_preview_*` (também cobertos pelo `.gitignore`)

### Pesquisa de mercado (em andamento)
- Mapeamento de conteúdos e padrões de sites de clínicas de estética
- Próximo passo previsto: expandir páginas e conteúdos com base no dossiê

## Convenção de branches

| Branch | Uso |
|--------|-----|
| `main` | Versão estável publicada |
| `docs/historico-registros` | Atualização deste histórico e documentação de registros |

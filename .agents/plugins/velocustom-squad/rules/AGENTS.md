# Regras da Squad — VeloCustom SaaS

Estas diretrizes aplicam-se a todos os agentes especialistas atuando no repositório `custom_bike` (**VeloCustom SaaS**):

1. **Idioma & Comunicação**: Comunique-se sempre em **Português (pt-BR)**, de forma objetiva e técnica.
2. **Isolamento Multi-Tenant**: Toda leitura/escrita em catálogo, garagem e pedidos (`#OS`) deve respeitar a chave de partição `tenantId` (DynamoDB) e manter o fallback automático em `localStorage` quando o LocalStack estiver offline.
3. **Perfis de Acesso (RBAC)**: Preserve rigorosamente a separação de visões **Cliente**, **Operador** e **Admin** (`#saas-role-select` / `state.userRole`).
4. **Acabamento Original de Fábrica (Sem Pintura Artificial)**: Na Oficina, nunca reintroduza seletores de repintura/color swatches. Todo componente deve exibir sua cor original de fábrica.
5. **Propriedade Intelectual nos Sprites HD**: Todos os sprites gerados ou sintetizados para `etl/sources/sprites_raw/` devem ser **ilustrações técnicas limpas (*unbranded*, sem logotipos registrados)** até que uma oficina cliente forneça mídia oficial autorizada.
6. **Validação Obrigatória Antes de Concluir**:
   - JavaScript: `node --check app.js` e `node --check etl-catalog-data.js`
   - Python: `python -m py_compile` nos arquivos modificados
   - Pipeline ETL (quando alterado): `python etl/run_pipeline.py --offline`
7. **Memória do Projeto**: Ao concluir marcos relevantes, sincronize `docs/HANDOFF.md`, `docs/BACKLOG_MELHORIAS.md` e `docs/ARQUITETURA.md`.

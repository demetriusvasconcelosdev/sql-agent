# SQL Terminal Agent

Stream JSON logs into SQLite and translate questions into constrained aggregate queries.

## Run locally

Run `node agent.js sample.jsonl levels` with Node 24.18+. Replace levels with total, errors or a natural-language question. Questions require Ollama running locally with llama3.2.

Each successful import replaces the previous dataset. The model selects a predefined query and cannot execute arbitrary SQL.

## Project structure

The application accepts a classifier, a query catalog and an execution adapter. Only a catalog key can reach SQLite.

## Verification

Run `node agent.js sample.jsonl total`.

<!-- fluxo -->
## Regras das consultas

A [seleção da consulta](src/application) só aceita chaves existentes no catálogo. Uma chave conhecida dispensa o classificador. Para linguagem natural, a resposta do modelo local precisa corresponder a uma chave permitida. Qualquer outra resposta gera `Unsupported question` antes da execução.

| Chave | Resultado |
| --- | --- |
| `levels` | Contagem de registros agrupada por nível. |
| `total` | Contagem de todos os registros. |
| `errors` | Até 20 eventos de erro, sem distinguir maiúsculas e minúsculas no nível, do mais recente para o mais antigo. |

## Exemplo de execução

Com a opção `levels`, o programa lê os eventos do arquivo JSONL e agrupa os registros pelo nível. A amostra contém uma ocorrência de erro e uma informativa.

![Contagem dos níveis de log na amostra](docs/fluxo/1.png)
<!-- /fluxo -->

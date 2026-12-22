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
## Exemplo de execução

Com a opção `levels`, o programa lê os eventos do arquivo JSONL e agrupa os registros pelo nível. A amostra contém uma ocorrência de erro e uma informativa.

![Contagem dos níveis de log na amostra](docs/fluxo/1.png)
<!-- /fluxo -->

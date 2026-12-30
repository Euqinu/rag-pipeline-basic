# rag-pipeline-basic

A minimal retrieval-augmented generation (RAG) pipeline in Node.js, using OpenAI for embeddings and answers and Qdrant as the vector store.

## Setup

You need Node.js, an OpenAI API key and a Qdrant instance.

```sh
npm install
cp .env.example .env   # then fill in the values
```

## Usage

Run both commands from the project root.

```sh
node src/basic-rag/index.js   # chunk, embed and store the documents in src/docs
node src/basic-rag/query.js   # ask the question defined in query.js
```

Each run of `index.js` adds the documents again, so running it twice stores duplicate chunks.

## Sample data

The biographies in `src/docs` are adapted from Wikipedia and available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

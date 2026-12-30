# LLM CLI Chatbot

A simple command-line chatbot built with Node.js, LangChain and Groq. My first Gen AI project.

## Features
- Chat from the terminal
- Streaming responses
- Remembers the conversation until you exit

## Setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Create a `.env` file
   ```
   GROQ_API_KEY=your_api_key_here
   ```
3. Run
   ```bash
   node index.js
   ```

Type `quit` to exit.

## Next Steps
- RAG
- Persistent chat history
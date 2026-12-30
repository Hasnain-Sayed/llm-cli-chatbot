import dotenv from "dotenv"
dotenv.config()
import { ChatGroq } from "@langchain/groq"
import readline from "readline/promises"
import { stdin, stdout } from "process"


const rl = readline.createInterface({
    input: stdin,
    output: stdout,
});

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
});

let messages = []
while (true) {

    const userInput = (await rl.question("\nWhat's on your mind? (exit to quit): ")).trim()

    if (userInput.toLowerCase() === "exit") {
        console.log("bye")
        break
    }
    if (!userInput) continue

    messages.push({ role: "user", content: userInput })

    try {
        const response = await llm.stream(messages);
        let answer = ""
        for await (const chunk of response) {
            stdout.write(chunk.content)
            answer += chunk.content
        }
        stdout.write("\n")
        messages.push({ role: "assistant", content: answer })
    } catch (error) {
        messages.pop()
        console.error("Error: ", error.message)
    }

}

rl.close()
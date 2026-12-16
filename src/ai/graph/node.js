import { ChatGroq } from "@langchain/groq";
import { getAPIKey } from "../../utils/file.utlis.js";
import { AIMessage } from "langchain";
import { upsertTool } from "../tools/file.tool.js";


export async function LLMNODE(state, config) {
    const model = new ChatGroq({
        model: "openai/gpt-oss-120b",
        apiKey: await getAPIKey()
    })

    const modelWithTool =   model.bindTools([upsertTool])



    const stream = await model.stream(state.messages)
    process.stdout.write("[AI]: ")
    let aiMessage = ""
    for await (const chunk of stream) {
        process.stdout.write(chunk.text)
        console.log(chunk)
        aiMessage += chunk.text
    }
    // End the line so the next readline prompt doesn't erase the reply
    process.stdout.write("\n\n")
    return {
        messages: [
            ...state.messages,
            new AIMessage(aiMessage)
        ]
    }
}
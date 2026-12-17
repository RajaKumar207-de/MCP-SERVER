import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent} from "langchain"
const adapter = new MCPAdapter({
  servers: {
    calendar: {
      command: "node",
      args: ["../mcp-server/server.js"],
    },
  },
});

const tools = await adapter.listTools();

console.log("Avilable tools:", tools);

const  agent = createAgent({
    model,
    tools: [...tools]
})
# proofly-mcp-starter

A minimal, production-shaped Model Context Protocol (MCP) server — the same pattern I used to build the **112-tool Proofly MCP server** that ships inside [Proofly](https://proofly.ae) and connects Claude and Cursor to the Framer plugin ecosystem.

> **What this is:** a stripped-down MCP server with 4 example tools, structured the way I structure real ones — separated tool files, typed inputs, JSON-RPC error handling, clean stdio transport.
>
> **What this isn't:** the full Proofly MCP. The production server has 112 tools spanning Framer node operations, CMS, redirects, SEO/accessibility audits, page management, design generation, and React export. This starter is the architectural skeleton.

## What you get

Four working tools:

| Tool | What it does |
|---|---|
| `ping` | Sanity check — returns a timestamped pong |
| `add` | Adds two numbers (canonical first-tool example) |
| `list-files` | Lists files in a directory the user grants access to |
| `read-file` | Reads a file's contents |

All four are wired through stdio transport — drop the config into Claude Desktop or Cursor and the tools appear immediately.

## Run it

```bash
npm install
npm run build
```

Then point your MCP client at the binary:

### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "proofly-starter": {
      "command": "node",
      "args": ["/absolute/path/to/proofly-mcp-starter/dist/server.js"]
    }
  }
}
```

Restart Claude Desktop. The tools appear in the tool picker.

### Cursor

Same JSON, different file: `~/.cursor/mcp.json`.

## Architecture

```
src/
├── server.ts        # MCP server bootstrap (stdio transport, lifecycle)
├── tools/
│   ├── index.ts     # Tool registry (single source of truth)
│   ├── ping.ts
│   ├── add.ts
│   ├── list-files.ts
│   └── read-file.ts
└── types.ts         # Shared types
```

The pattern I use in production:

1. **Each tool is its own file** with a schema, a handler, and nothing else.
2. **A single registry** (`tools/index.ts`) maps tool names to implementations. Adding tool #113 is one import + one entry.
3. **Inputs validated with Zod** before reaching the handler — no defensive code inside tool logic.
4. **Errors thrown as `McpError`** so the JSON-RPC envelope renders correctly to the client.

## Why MCP

MCP turns any tool into a first-class capability the LLM can reason about. For Proofly specifically, MCP is how we let Claude operate on a Framer project — read the canvas, modify nodes, export pages — without leaving the chat. The same pattern works for any domain: CRMs, databases, design tools, internal APIs.

## License

MIT — fork and add your own tools.

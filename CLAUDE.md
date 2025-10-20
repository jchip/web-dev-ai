## Debug & Testing

* Store temp/debug files in `.temp`

## Playwright MCP — Quick Reference

**Tools (`mcp__playwright_`):**
`navigate`, `screenshot`, `console`, `click`, `fill`, `execute`, `snapshot`, `reload`

**Workflow:**
Navigate → console → screenshot → save logs (Write) → search (Grep)

**Common Tasks:**

* Debug: navigate → console → save
* Test: navigate → screenshot → click → screenshot → console
* Reload: `reload` (clear cache optional)

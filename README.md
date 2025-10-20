# Demo Web App Setup Documentation

## Project Overview

This is a demo web application built with:
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **DaisyUI** - UI component library
- **Playwright MCP** - Browser automation for Claude Code

## Project Structure

```
web-dev-ai/
├── app/
│   ├── layout.tsx          # Root layout with theme support
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles with Tailwind
├── components/
│   └── ThemeToggle.tsx     # Dark/light theme switcher
├── package.json
├── tsconfig.json
├── tailwind.config.ts      # Tailwind + DaisyUI config
└── next.config.js
```

## Features

### Web App Features
- Responsive navigation bar with menu items
- Dark/light theme toggle (moon/sun icon)
- Hero section with call-to-action
- Feature cards showcasing the tech stack
- Statistics section with metrics
- Call-to-action section
- Footer

### DaisyUI Components Used
- `navbar` - Navigation bar
- `hero` - Hero sections
- `card` - Feature cards
- `stats` - Statistics display
- `btn` - Buttons with various styles (primary, secondary, accent, ghost)
- `menu` - Menu items

## Installation & Setup

### Initial Project Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   App will be available at http://localhost:3000

### Key Dependencies

```json
{
  "dependencies": {
    "next": "^15",
    "react": "^18",
    "react-dom": "^18"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "daisyui": "^5.3.7",
    "eslint": "^8",
    "eslint-config-next": "^15",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
```

## Playwright MCP Server Setup

### What is Playwright MCP?

The Playwright MCP (Model Context Protocol) server enables Claude Code to control and interact with web browsers programmatically. This allows for:
- Browser automation
- Screenshot capture
- Console log monitoring
- JavaScript execution
- Form filling and interaction
- Cache management

### Installation Steps

1. **Install Playwright MCP globally:**
   ```bash
   npm install -g @playwright/mcp
   ```

2. **Add to Claude Code configuration:**
   ```bash
   claude mcp add playwright -- mcp-server-playwright
   ```

3. **Verify installation:**
   ```bash
   which mcp-server-playwright
   # Should output: /Users/[username]/nvm/nodejs/bin/mcp-server-playwright
   ```

4. **Restart Claude Code** to activate the MCP server

### Configuration Details

- **Binary location:** `/Users/jc/nvm/nodejs/bin/mcp-server-playwright`
- **Package:** `@playwright/mcp@0.0.43`
- **Configuration file:** `~/.claude.json` (project-specific)
- **Playwright version:** 1.57.0-alpha-2025-10-16

### Why Global Installation?

We chose global installation (`npm install -g`) over `npx` for:
- Faster startup (no download on each run)
- Predictable binary location
- Better performance
- Easier version management

## Playwright MCP Capabilities

Once Claude Code is restarted with the MCP server, the following capabilities will be available:

### 1. Browser Control
- Navigate to URLs
- Click elements
- Fill forms
- Wait for elements
- Execute JavaScript

### 2. Console Log Management
- View console messages (log, warn, error)
- Clear console
- Filter console output
- Save console logs to files

### 3. Screenshots & HTML
- Capture full page screenshots
- Capture element screenshots
- Save HTML snapshots
- Visual comparison

### 4. Cache & Browser State
- Clear browser cache
- Hard reload pages
- Reset browser state
- Restart browser instance

### 5. Debugging
- Inspect page elements
- Monitor network requests
- Execute JavaScript in page context
- Access browser accessibility tree

## Usage Examples

### After Restarting Claude Code

Once the MCP server is active, you can ask Claude to:

1. **Open and screenshot the app:**
   ```
   "Open my app at localhost:3000 and take a screenshot"
   ```

2. **Check console logs:**
   ```
   "Navigate to the app and check for any console errors"
   ```

3. **Test interactions:**
   ```
   "Click the theme toggle button and verify it switches themes"
   ```

4. **Debug issues:**
   ```
   "Open the app, click 'Get Started' and show me any errors"
   ```

5. **Save console output:**
   ```
   "Capture all console logs from the app and save them to a file"
   ```

## Available MCP Tools

The Playwright MCP provides these tool namespaces (prefixed with `mcp__playwright_`):
- `navigate` - Navigate to URLs
- `screenshot` - Capture screenshots
- `console` - Console log operations
- `click` - Click elements
- `fill` - Fill form fields
- `execute` - Execute JavaScript
- `wait` - Wait for conditions
- `reload` - Reload with cache options

## Troubleshooting

### MCP Server Not Available
1. Verify installation: `npm list -g @playwright/mcp`
2. Check binary: `which mcp-server-playwright`
3. Restart Claude Code
4. Check config: `cat ~/.claude.json`

### Development Server Issues
1. Ensure dev server is running: `npm run dev`
2. Check port 3000 is available
3. View server output for errors

### Theme Toggle Not Working
- The component uses client-side JavaScript (`"use client"`)
- Check browser console for errors
- Verify the theme attribute is being set on `<html>` element

## Next Steps

After restarting Claude Code:
1. Test browser automation with the demo app
2. Verify all MCP capabilities work
3. Use for debugging and testing the application
4. Document any additional workflows

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [DaisyUI Documentation](https://daisyui.com/)
- [Playwright MCP GitHub](https://github.com/microsoft/playwright-mcp)
- [MCP Documentation](https://modelcontextprotocol.io/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## Version Information

- Next.js: 15.5.6
- React: 18.x
- DaisyUI: 5.3.7
- Playwright MCP: 0.0.43
- Node.js: 24.10.0 (via nvm)

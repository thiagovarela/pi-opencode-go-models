# pi-opencode-go-models

Pi package that registers an `opencode-go` provider with these models:

- `glm-5`
- `kimi-k2.5`
- `minimax-m2.5`

## Install

From npm:

```bash
pi install npm:pi-opencode-go-models
```

From git:

```bash
pi install git:github.com/<you>/pi-opencode-go-models
```

## Configuration

Set your API key:

```bash
export OPENCODE_GO_API_KEY=your_key_here
```

## Use in Pi

After installing (or in a project with this package available), open Pi and select models from provider `opencode-go`.

## Local development

You can still use the project-local extension file via auto-discovery:

- `.pi/extensions/opencode-go-models.ts`

Or run directly:

```bash
pi -e ./extensions/opencode-go-models.ts
```

## Publish

```bash
npm publish
```

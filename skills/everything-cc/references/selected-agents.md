# ECC — 5 selected agents

If you ever decide to install individual agents from the ECC plugin (instead of the full 74MB), start with these 5. They cover ~80% of the value with ~5% of the footprint.

---

## 1. `code-reviewer`

**Purpose:** Reviews code for quality, security, and maintainability.

**Use immediately after:**
- Writing or modifying any non-trivial code
- Merging a feature branch
- Before opening a PR

**What it checks:**
- Code quality (naming, structure, complexity)
- Security (input validation, secrets, auth)
- Maintainability (testability, coupling, cohesion)

**Install from ECC:** copy `agents/code-reviewer.md` to `.opencode/agents/`.

---

## 2. `security-reviewer`

**Purpose:** Security vulnerability detection and remediation.

**Use when:**
- Writing code that handles user input
- Touching authentication or authorization
- Building API endpoints
- Handling sensitive data (PII, payments, etc.)

**What it checks:**
- OWASP Top 10 (injection, XSS, CSRF, etc.)
- Secret management (no hardcoded keys)
- Input validation and output encoding
- Auth/authz boundaries

**Install from ECC:** copy `agents/security-reviewer.md` to `.opencode/agents/`.

**Note for Stikbook:** This is especially relevant since Stikbook is a social platform that will collect user data. The legal pages (`/privacy`, `/safety`) and the `/api/*` routes should be reviewed here.

---

## 3. `tdd-guide`

**Purpose:** Test-Driven Development specialist. Enforces write-tests-first methodology.

**Use when:**
- Writing new features
- Fixing bugs
- Refactoring

**What it enforces:**
- Write the test first, then the implementation
- 80%+ test coverage as a gate
- Red → Green → Refactor cycle

**Install from ECC:** copy `agents/tdd-guide.md` to `.opencode/agents/`.

**Note for Stikbook:** The current Next.js project doesn't have a test suite. If/when one is added, this agent becomes the canonical way to write it.

---

## 4. `build-error-resolver`

**Purpose:** Build and TypeScript error resolution with minimal diffs.

**Use when:**
- The build fails
- TypeScript errors appear after a change
- Lint errors need fixing

**What it does:**
- Reads the error output
- Identifies the smallest change that fixes it
- Avoids unrelated refactors

**Install from ECC:** copy `agents/build-error-resolver.md` to `.opencode/agents/`.

**Note for Stikbook:** Useful since this project uses strict TypeScript (`tsc --noEmit` is part of the verification gate).

---

## 5. `doc-updater`

**Purpose:** Documentation and codemap specialist.

**Use when:**
- Adding or changing a major feature
- The codemap (architecture map) drifts from reality
- Onboarding docs need updating

**What it does:**
- Maintains a high-level architecture map
- Updates README and key docs
- Keeps the `docs/` folder in sync with code

**Install from ECC:** copy `agents/doc-updater.md` to `.opencode/agents/`.

---

## How to install one of these (without the full ECC plugin)

### Step 1: Clone ECC locally (one time, outside this project)

```bash
git clone https://github.com/affaan-m/ECC /tmp/ecc-reference
```

### Step 2: Copy the agent file you want

```bash
# Example: installing code-reviewer
cp /tmp/ecc-reference/agents/code-reviewer.md \
   /Users/pardhukarnati/Documents/Projects/stikbook_website/.opencode/agents/code-reviewer.md
```

### Step 3: Register in opencode config

Add to `.opencode/opencode.json`:

```json
{
  "agent": {
    "code-reviewer": {
      "description": "Reviews code for quality, security, and maintainability",
      "mode": "subagent",
      "model": "anthropic/claude-sonnet-4-5",
      "prompt": "{file:./agents/code-reviewer.md}",
      "tools": { "read": true, "bash": true }
    }
  }
}
```

### Step 4: Restart opencode

The agent is now available as `@code-reviewer` in the opencode TUI.

---

## When to install the FULL ECC plugin instead

Consider the full `npm install ecc-universal` install only if:
- You're running a multi-language monorepo and need the language-specific reviewers
- You want the 84 commands (build-fix, tdd, code-review, security, e2e, etc.) as slash commands
- You need the auto-format / console.log-warning / env-injection hooks

For a single-language Next.js project, the 5 selected agents above cover the essential value at a tiny fraction of the footprint.

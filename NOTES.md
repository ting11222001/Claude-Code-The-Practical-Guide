# Notes

## Section 1: Getting Started

### Course Overview

#### What Claude Code is

Claude Code is mainly a command line tool that writes code with AI. The speaker says you can use it in two ways:

Vibe coding. You let the AI do most of the work with little control.
Agentic engineering. You stay in control. The AI may still write most of the code, but you give it clear rules about which libraries and patterns to use, and you review what it writes.

The course leaves this choice to you. Its goal is to help you write high quality code with Claude Code.

#### What the course covers

Setup and basics. Installation, configuration, and important settings that are easy to miss. It also shows ways of using Claude Code that even existing users may not know.
Core advanced features. Managing context well, when to start a new session, and keeping memory across sessions. It also covers subagents and agent skills, including what they are, when to use them, and how to build good ones.
Niche features. Hooks (what they are and how to build them) and plugins.
Throughout the course. The speaker shares their own patterns and real use cases where Claude Code works well.

#### The main message

By the end, you should understand Claude Code well enough to use it in your own projects, and pick the features that suit your way of working.

### Key Concepts

Read [here](https://aienhanced.dev/using-claude-code?utm_source=udemy&utm_medium=course&utm_campaign=claude-code-course).

### Claude Code Setup

Download the starting project, and open terminal at the root project folder and run `claude`:

```bash
 Accessing workspace:

 C:\Users\...skipped...\Claude-Code-The-Practical-Guide

 Quick safety check: Is this a project you created or one you trust? (Like your own code, a well-known open source
 project, or work from your team). If not, take a moment to review what's in this folder first.

 Claude Code'll be able to read, edit, and execute files here.

 Security guide

 ❯ 1. Yes, I trust this folder
   2. No, exit

 Enter to confirm · Esc to cancel
```

Enter the claude code mode successfully:

![Pic1](demo/Screenshot%202026-10-29%20214650.png)

### Claude Code in Different Terminals

Read these for troubleshooting on Windows:

https://code.claude.com/docs/en/overview
https://code.claude.com/docs/en/interactive-mode
https://code.claude.com/docs/en/terminal-config

### Using Bun

Installing Bun [here](https://bun.com/docs/installation).

Bun is a fast JavaScript runtime & toolkit. All in one.
Runtime, package manager, test runner and bundler in a single binary.

On my windows laptop, I did this:

```powershell
PS C:\Windows\system32> powershell -c "irm bun.sh/install.ps1|iex"
################################################################################################################ 100.0%
Bun 1.4.4 was installed successfully!
The binary is located at C:\Users\Li-Ting\.bun\bin\bun.exe

To get started, restart your terminal/editor, then type "bun"
```

Then, close the powershell window.

Re-open the powershell window.

I can see it's installed successfully and its version:

```powershell
PS C:\Windows\system32> bun --version
1.4.4

PS C:\Windows\system32> bun --revision
1.4.4+38afee6c8
```

I can come back to this page [here](https://bun.com/docs/installation#uninstall) to uninstall.

#### The reason why I'm installing Bun

It's going to help with following the course along.

And Bun has been acquired by Anthropic.

#### What is Bun and how is it fitting into the terms I know about web app dev?

**The kitchen analogy**

Think of JavaScript as a recipe language. A recipe is just text. Something has to read it and actually cook.

`V8 engine` = the chef. V8 is the program that reads JavaScript and turns it into instructions your computer can run, very fast. Google built it for Chrome. Without an engine, JavaScript is just a text file.

`The browser` = a restaurant kitchen. At first, the chef (V8) only worked inside Chrome. It could cook web page things, like buttons and pop ups. It could not touch your files or run a server.

`Node.js` = taking the chef out of the restaurant. In 2009, someone took `V8` out of Chrome and put it in a standalone program. Now JavaScript can run on your computer or a server, read files, and handle web requests. That is why you can write backends in `Node.js`, just like Spring Boot or .NET Core.

`npm` = the supermarket. Other people write useful code (“packages”), like `Express` or `Lodash`. npm downloads them into your `node_modules` folder and tracks them in `package.json`.

`Test runner` = the taste tester. Tools like `Jest` or `Vitest` run your tests to check the food is right.

`Bundler` = the lunchbox packer. Tools like `Webpack` or `Vite` take hundreds of your files and pack them into a few small files the browser can load quickly.

**So what is Bun?**

With `Node.js`, you need separate tools for each job: Node to run, npm to install, Jest to test, Vite or Webpack to bundle.

Bun is one appliance that does all four jobs, like a Thermomix replacing four kitchen gadgets. One download, one command (`bun`). It also aims to be much faster. One small difference: Bun uses a different chef. It uses `JavaScriptCore` (the engine from Safari), not `V8`. It is designed to work with most Node.js code anyway.

### Base Usage & IDE Integration

#### How to fix `bash: bun: command not found`

I already installed `bun` in my Windows via Powershell, but I usually use bash terminal in VS code.

So when I do this in VS code > Bash terminal > `$cd /starting-project`:

```bash
$ bun run dev
bash: bun: command not found
```

So I need to add Bun to my Bash PATH.

First, check where Bun is. The PowerShell installer normally puts it in my user folder:

```bash
ls ~/.bun/bin
bun.exe*  bunx.exe*
```

If I see `bun.exe` there, add this line to my Bash config:

```bash
echo 'export PATH="$HOME/.bun/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

Why: Git Bash reads `~/.bashrc` each time it opens. This line tells it where to find Bun, even if the Windows PATH isn’t passed through.

Double check if it works:

```bsh
$ bun --version
1.4.4
```

It works!

#### How to fix `bun: command not found: next` after running `$PORT=3008 bun run dev`

Next, I tried to run `$PORT=3008 bun run dev` in another terminal (not inside Claude Code) at the `/starting-project` level, but then it shows that it's executing `$next dev` and `bun: command not found: next`.

Good news. Bun is working now. The message `$ next dev` shows Bun found your `dev` script and tried to run it.

The new error means the project’s packages are not installed yet. `next` lives inside the `node_modules` folder, and that folder is missing or incomplete.

Step 1: Fix: install the dependencies

In the same folder, run:

```bash
bun install

# Output:
# bun install v1.4.4 (38afee6c8)

# + @tailwindcss/postcss@4.1.18
# + @types/node@20.19.29
# + @types/react@19.2.8
# + @types/react-dom@19.2.3
# + eslint@9.39.2
# + eslint-config-next@16.1.1
# + tailwindcss@4.1.18
# + typescript@5.9.3
# + next@16.1.1
# + react@19.2.3
# + react-dom@19.2.3

# 347 packages installed [297.14s]
```

Then try again:

```bash
$PORT=3008 bun run dev

# Output:
# $ next dev
# ▲ Next.js 16.1.1 (Turbopack)
# - Local:         http://localhost:3008
# - Network:       http://192.168.1.102:3008

# ✓ Starting...
# ✓ Ready in 2.2s
```

Why: `bun install` reads `package.json` and downloads everything the project needs, including `Next.js`, into `node_modules`. Course starter projects usually don’t include `node_modules`, because it’s very large. You always install it yourself after cloning.

After all is done, I should be able to see this starting page of this starting project by going to `http://localhost:3008`:

![Pic2](/demo/Screenshot%202026-10-31%20192508.png)

Then, go back to the terminal with the opened Claude Code session (It should be at the `/starting-project` level), and type this prompt:

```
Replace the starting page of this Next.js project with a page that says "Hello World", centered in the middle of the screen
```

Now the starting screen becomes:

![Pic3](/demo/Screenshot%202026-10-31%20192704.png)

From the Claude Code session I see:

```bash
Updated app\page.tsx (+3 -61)

etc.

I replaced the starter page in app/page.tsx. It now shows only "Hello World", centered on the
  screen both horizontally and vertically:
● I replaced the starter page in app/page.tsx. It now shows only "Hello World", centered on the screen both horizontally and vertically:

  export default function Home() {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <h1 className="text-4xl font-bold">Hello World</h1>
      </main>
    );
  }

  The centering uses Tailwind classes, which the project already has set up. min-h-screen makes the area fill the full screen height so the
  text sits in the middle. I haven't run the app to check it. Run bun dev (or npm run dev) and open http://localhost:3000 to see it.
```

#### Back to course

Today's progress:

```
Resume this session with:
claude --resume 0342b13b-37e1-4017-970e-18b5add6d358
```

I restarted the extension, `Claude Code for VS Code`, to make sure I will be able to see the code comparison from Claude Code sessions next time.

### A Glimpse At The Claude Desktop App

Just showing there are `chat` tab and `code` tab in the desktop app. There's also mobile app with the two tabs.

For the majority of this course, just use the Claude Code CLI.

### Configuring Claude Code

I can see `.claude` folder in `C:\Users\<my name>\.claude`.

In there, there is a `settings.json` for us to add global settings:

```json
{
  "enabledPlugins": {
    "frontend-design@claude-plugins-official": true
  },
  "extraKnownMarketplaces": {
    "claude-plugins-official": {
      "source": {
        "source": "github",
        "repo": "anthropics/claude-plugins-official"
      }
    },
    "claude-code-plugins": {
      "source": {
        "source": "github",
        "repo": "anthropics/claude-code"
      }
    }
  },
  "effortLevel": "high",
  "autoUpdatesChannel": "latest"
}
```

Or run `/config` in a Claude Code session.

In the `settings.json` I can do this:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "enabledPlugins": {
    "frontend-design@claude-plugins-official": true
  },
  "extraKnownMarketplaces": {
    "claude-plugins-official": {
      "source": {
        "source": "github",
        "repo": "anthropics/claude-plugins-official"
      }
    },
    "claude-code-plugins": {
      "source": {
        "source": "github",
        "repo": "anthropics/claude-code"
      }
    }
  },
  "effortLevel": "high",
  "autoUpdatesChannel": "latest",
  "permissions": {
    // here!
    "deny": [
      "Read(**/.env)",
      "Read(**/.env.*)",
      "Read(**/secrets/**)",
      "Read(**/config/credentials.json)",
      "Edit(**/.env)",
      "Edit(**/.env.*)",
      "Bash(curl *)"
    ]
  }
}
```

Reasons for each change:

- `**/` instead of `./`. `./` means the current folder only. `**/` matches the file in any subfolder too, like `backend/.env`. So `Read(./.env)` is already covered by `Read(**/.env)`, and you can remove it.
- Added `Read(**/.env.*)`. `**/.env` does not match `.env.local` or `.env.production`. You had `./.env.*` but only for the current folder.
- `Edit` instead of `Write`. In the official docs, the file rule types are `Read` and `Edit`, and `Edit` rules cover all the tools that change files.

I can also create a `.claude` folder in the project folder and add a blank `settings.json` file. This will overwrite the global claude setting in this laptop. I also add a `settings.local.json` which is a project specific settings file that will overwrite the global settings and the `settings.json` files.

`settings.local.json` is not a part of the git history:

![Pic4](/demo/Screenshot%202026-11-01%20173839.png)

`settings.local.json` is used when each individual user wants to overwrite or extend parts of the project-specific or global settings.

In short:

- Global: System-wide configuration
- Project: Project-specific configuration
- Local: Project not committed

#### About adding these in the global settings of my laptop

In the `settings.json` I added these lines:

```json
"permissions": {
    "deny": [
      "Read(**/.env)",
      "Read(**/.env.*)",
      "Read(**/secrets/**)",
      "Read(**/config/credentials.json)",
      "Edit(**/.env)",
      "Edit(**/.env.*)",
      "Bash(curl *)"
    ],
    "defaultMode": "auto"
  }
```

To test if these work, I could try these cases:

```
Test each rule. Make a test folder with a fake .env, .env.local and secrets/key.txt. Then ask Claude:
“read .env.local” → should be blocked
“add a line to .env” → should be blocked
“run curl https://example.com” → should be blocked
“run cat .env” → this will likely work, which shows the Bash gap above
```

So I create these temporary folders:

![Pic7](/demo/Screenshot%202026-11-01%20180252.png)

And try to tell Claude to `read .env.local` and yes, it's blocked, which is expected:

![Pic8](/demo/Screenshot%202026-11-01%20180102.png)

And no, Claude can't `add a line to .env`, which is expected:

![Pic9](/demo/Screenshot%202026-11-01%20180653.png)

And no, Claude can't `run curl https://example.com`, which is expected:

![Pic10](/demo/Screenshot%202026-11-01%20181019.png)

And no, Claude can't `cat .env`, which is good:

![Pic11](/demo/Screenshot%202026-11-01%20181114.png)

There are more settings I can use [here](https://code.claude.com/docs/en/settings-reference#available-settings).

### Choosing AI Models

One command you should be aware of right from the start is the `/model` command which let's you choose the AI model you want to use.

### Understanding Sessions & Context

Use `/clear` to start a new session by clearing the context window. Useful when I want to free up the context memory and start fresh, especially when AI is stuck or when I want to work on a new problem.

I can also just `/exit` and open a new terminal window and type `$claude` to start a new session in cc.

I can also have multiple Claude Code sessions run in parallel. I can work on the same project with multiple Claude Code sessions - just make sure the agents don't work against each other.

Another command - `/context` tells me how the context window for this session is currently being used or occupied:

![Pic5](/demo/Screenshot%202026-11-01%20174622.png)

Another command - `/usage` tells me my usage per Claude Code plan:

![Pic6](/demo/Screenshot%202026-11-01%20174929.png)

### When To Start New Sessions & Making Sense Of Compaction

In the last lecture, you learned about the context window and that it has a limited size.

But what happens if you run out of space (i.e., the conversation gets too long - which can easily happen since code files evaluated or code generated by Claude Code also take up valuable tokens)?

In this case, Claude Code will compact the conversation: It will generate a summary of the conversation, including some instructions (for itself) on how to proceed once the compaction process is over. So it won't stop working or anything like that - BUT some details from the conversation will get lost.

You can also trigger compaction manually via the /compact command (e.g., if you know that you're about to ask for a task that will require lots of free space in the context window).

Since compaction WILL lead to loss of information, it's typically a good idea to keep sessions concise and focused. When working on a new feature, you want to use a new session (by starting a new Claude Code instance in a new terminal window, or via the `/clear` command).

The same is true when getting stuck: If Claude Code can't fix a certain bug or just won't implement a feature the way you want it to, it's often better to try again in a new session, with a cleared context window.

### Core Features You May Not Know Yet

Start from here:

```
claude --resume 88424d37-8bd3-476f-8496-bf27f8a5945a
```

#### To explore the code

I can just do this:

```bash
$ claude "explain this project"
```

And it will start a Claude Code session with that prompt:

![Pic7](/demo/Screenshot%202026-11-02%20205512.png)

Here's the project overview:

![Pic8](/demo/Screenshot%202026-11-02%20205824.png)

So Claude Code can do more than editing code.

I can also add this `-p` flag to let it run in the background:

```bash
$claude -p "explain this project"
```

And it will give me response directly in the terminal as well:

![Pic10](/demo/Screenshot%202026-11-02%20210649.png)

#### To go back to an older session

I can use `/resume` and I can choose a previous session from the list:

![Pic9](/demo/Screenshot%202026-11-02%20210323.png)

Or use this `-c` flag to let it start with the last session I worked on:

```bash
$claude -c
```

Which is the last project explanation session.

### Advanced Permissions Management

Use `shift + tab` to switch to `accept edits on` or `manual edits on`.

For example, prompt CC:

```
Add a list (bullet points) with advantages of Claude Code to the starting page
```

This is the manual mode where it will keep asking for permissions:

![Pic10](/demo/Screenshot%202026-11-03%20210843.png)

Now the list is shown on the starting page:

![Pic11](/demo/Screenshot%202026-11-03%20211001.png)

Then, try prompting CC:

```
create a new git commit
```

And I then switch to `auto mode on` so it won't keep asking for my permissions (if using `accept edits on` then anything OTHER THAN editing a code file will still ask me).

Also, I said only commit the changes of the changed starting page:

![Pic12](/demo/Screenshot%202026-11-03%20211511.png)

### Running Claude Code via Docker Sandboxes

If I want Claude Code to run on itself without worrying about it messing up my local machine, then I can consider running it in a docker env.

For example, do this to run up a docker sandbox to run Claude Code on my project:

```bash
$docker sandbox run claude
```

Quickly check - yeah I do have docker installed:

```bash
$ docker -v
Docker version 29.2.0, build 0b9d198
```

Then, run this command:

```bash
$ docker sandbox run claude
Starting sandboxd daemon...
Daemon started (PID: 12844, socket: \\.\pipe\docker_sandboxes_sandboxd)
Logs: C:\Users\Li-Ting\.docker\sandboxes\daemon.log
Creating new sandbox 'claude-starting-project'...
claude-code: Pulling from docker/sandbox-templates
b26dfee8a76a: Downloading [=============================================>     ]  120.6MB/132.2MB
435bf5c20694: Pull complete
d9d511d19a19: Pull complete
10635614e382: Pull complete
b0c095d3a796: Pull complete
372924dae370: Pull complete
fcb35e50b26e: Pull complete
cc3748c342ac: Pull complete
df8785da9ae0: Pull complete
0a300ff8534d: Pull complete
288ba8dd0056: Pull complete
1094b96aabd5: Pull complete
2429833e0590: Downloading [================>                                  ]  122.7MB/361.7MB
4768dec80891: Pull complete
a54c5bc1b691: Pull complete
44136fa355b3: Download complete
d7163075ad37: Download complete
bc1cc6582f3b: Download complete
```

I will try it again tomorrow when I'm with better WIFI.

I gave up haha.

### Using Claude Code's Native Sandboxing

Other than using docker sandbox, CC also has native sandbox.

Every CC command is the same, just in this isolated environment.

Oh no I can't use it in my windows laptop:

![Pic13](/demo/Screenshot%202026-11-04%20210200.png)

This concept is basically making sure CC only access the code in this project and make sure CC doesn't work outside of the current network access.

### Undoing Actions & The Importance of Version Control Systems

Try this prompt and I might not like it:

```bash
> Output an increment counter on the home page
```

It gives a code change like this:

![Pic14](/demo/Screenshot%202026-11-04%20210942.png)

I can either have regular commits so I can easily reset back to the previous version of my code, or I can undo changes through CC like hitting `esc` key twice and I can go back to a snapshot i.e. a point of time:

![Pic15](/demo/Screenshot%202026-11-04%20211327.png)

I chose to go back to the prompt, and then it prompts me to decide what to restore - I chose restore code and convo.

So all clear now:

![Pic16](/demo/Screenshot%202026-11-04%20211524.png)

Another way is to use the `/rewind` command which will list out the session I want to rewind back.

Always double check though - Git version control is usually more reliable.

## Section 2: Key Features & Efficient Usage

### Module Introduction

Using Claude Code:

```
Prompt & Context Engineering
Plan Mode
Memory Management & CLAUDE.MD
Using Custom Subagents
Working with Agent Skills
```

### Making Sense of Prompt & Context Engineering

Good input = good results

Prompt & Context Engineering is about this:

```
Specific instruction(s) + Relevant context / extra information
```

### Prompt Engineering In Action & Working with Specs

I'm building a note taking app:

- user can create notes using a rich text editor.
- user can view, edit and delete their notes.
- an additional feature: allow users to share their notes, so they can view notes that don't belong to them.

What is that "prompt" when we build an app from scratch?

It can be a "specification doc" that describe the app.

The tutorial created the spec doc with the help of other AI model e.g. ChatGPT by describing the app to it first.

I used the tutorial's `SPEC.md` and saved it to the root of the project.

After that, I open a CC session to ask it to improve the `SPEC.md`.

In this prompt:

- `@` is the official way of including a specfic file into the prompt.
- `Better Auth` library doc is [here](https://better-auth.com/docs/concepts/database#core-schema). For example, the `user` table needs a certain schema shape. I can copy that doc page as a markdown.

![Pic17](/demo/Screenshot%202026-11-08%20211102.png)

- `<better-auth-database-docs></better-auth-database-docs>`: the tutorial likes to use the xml tags when inserting a longer text or error message, but it helps the LLM know where a specific content starts and ends.

- Run this prompt in `accept edits on` mode to allow CC to auto edit the file. Press `Shift + Enter` to have multi-line inputs in the CC session:

```bash
We're building an app described in @..\SPEC.MD

Please format this file as proper markdown.

Also update the file and update the part about the "users" table and auth-related tables.
We're using the better-auth library which expects a certain database structure.

Here's the official better-auth database documentation article:
<better-auth-database-docs>
[Pasted text #2 +1059 lines]
</better-auth-database-docs>
```

![Pic18](/demo/Screenshot%202026-11-08%20211825.png)

After it's done:

![Pic19](/demo/Screenshot%202026-11-08%20212414.png)

### Prompt & Context Engineering Recommendation

As explained, writing good prompts and providing helpful context is essential for achieving good results.

Therefore, here are some recommendations / best practices you should consider.

#### Concise & Precise

Keep your prompts concise and focused. Don't overdo, you should, of course, accurately and clearly describe the task you want the AI to tackle. But absolutely avoid including details that don't matter or unnecessary fluff.

#### No Unnecessary Context

Providing useful (!) context is crucial. But providing context that actually doesn't matter can be counterproductive.

For example, avoid referencing (@some-file) a file you THINK may matter. Focus on pointing at files you KNOW matter.

The same is, of course, true for documentation articles or any other kind of information that's not really relevant => Avoid it!

#### Think, Plan, Prompt

When working with AI, you may be tempted to just start typing and then "fix stuff over time". Don't do that!

Think first, then make a plan, then write a good prompt. If you find yourself asking for follow-ups or providing clarifications a lot, consider putting more effort into upfront planning. Even when using "Plan" mode (which you should use for all tasks that aren't super trivial).

#### Don't "Test" The AI

If you know that a task will need the AI to overcome a certain challenge, or if you know about particularly challenging part involved by a task, DON'T hide that information from the AI.

Sure, it can be a nice feeling to see the AI struggle and fail, but if you want to get the job done, share all crucial information with the AI agent.

So, for example, if you know about a particular pitfall or common mistake, include it (AND a recommended solution) in your initial prompt.

#### Explicitly Tell The AI About Tools It Should Use

AI agents like Claude Code can use many tools - some built-in (like the "bash" tool, web requests etc.) and some provided via MCP servers (covered later in the course). There also are features like "subagents" or "skills" you can leverage (also covered later).

If you know that a certain tool or feature should be used for a (part of a) task - explicitly tell the AI to do so. Don't hope it automatically uses the right tool or feature just because it theoretically could.

There's one main theme across pretty much all recommendations: YOU are in control. YOU steer the AI.

### Initializing Claude Projects

I could manually install some packages like:

- `zod`: helps with validating user input
- `Tiptap` rich text editor: refer to the doc [here](https://tiptap.dev/docs/editor/getting-started/install/react#install-tiptap-dependencies) to append this `@tiptap/react @tiptap/pm @tiptap/starter-kit` part

```bash
$bun add better-auth zod @tiptap/react @tiptap/pm @tiptap/starter-kit
```

![Pic20](/demo/Screenshot%202026-11-10%20203243.png)

The good thing to do this manually is that sometimes CC can just update the `package.json` file with some older dependencies.

Another package I need to install but only to the `devDependencies` is this (it helps avoiding certain typescript errors related to bun APIs):

```bash
$bun add -D @types/bun
```

![Pic21](/demo/Screenshot%202026-11-10%20203336.png)

Now, start a new CC session.

Run the `/init` if I haven't used CC with this new project to create the `CLAUDE.md` file.

### Crafting Great CLAUDE.MD Files

There should be at least one CLAUDE.md file at the root project folder.

This file will be loaded automatically into any new session I create in CC.

And I need to make sure `bun` runtime gets used for this commands in `package.json`:

```json
// old
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint"
}

// new
"scripts": {
  "dev": "bun run --bun next dev",
  "build": "bun run --bun next build",
  "start": "bun run --bun next start",
  "lint": "eslint"
},
```

Make sure my `CLAUDE.md` is brief and relevant!

I can update the content of it to be shorter after it's generated, and can also add extra rules manually.

I could have multiple `CLAUD.md` files in my project and I can put them into a subfolder. Just note that those nested `CLAUDE.md` files will only be read and loaded by CC when CC is working in that subfolder.

For example, if I created a `CLAUDE.md` file in the `app` folder, then it only gets read when CC is working a file inside the `app` folder.

The main purpose of `CLAUDE.md` at the root project folder is to store some long-term memory that should be accessible across different CC sessions and those core instructions that will apply to essentially every prompt.

### CLAUDE.md vs Auto Memory

Claude Code has two ways to keep instructions and information across sessions.

#### 1. CLAUDE.md (you manage it)

- You write it yourself.
- It holds key info and rules for every session.
- Keep it short and focused. Extra content wastes context space and can make results worse.

#### 2. Auto Memory (Claude manages it)

- Added in version 2.1.59.
- Claude Code saves what it learns by itself, for example a mistake you corrected many times or a code style you prefer.
- Stored in `~/.claude/projects/<project>/memory/MEMORY.md`, plus optional topic files in the same folder.
- The first 200 lines of `MEMORY.md` load in each new conversation.
- Claude is set up to keep these files short, for the same reason as CLAUDE.md.
- Use `/memory` to turn it on or off, set it up, and view or edit the files.

#### Key point

Auto Memory adds to CLAUDE.md. It does not replace it. If you already know a rule you want followed every time, put it in CLAUDE.md yourself. Don't rely on Claude to remember it.

### Leveraging Plan Mode

Focus on smaller tasks first.

Can run multiple CC instances in parallel i.e. one CC session each per terminal.

Start with the below prompt and use `plan mode`:

```bash
Let's start building the application described in @SPEC.MD .

Start by setting up the core route structure. Only add a dummy message to each page. No actual page content yet.

Just create all those different page.tsx files for the different application routes. Don't implement authentication yet.
```

Even if the task seems simple, it's better to start with the plan mode. It's the only mode that CC will gather info and ask you for clarification question, turning good prompts into amazing prompts.

```bash
❯ Let's start building the application described in @SPEC.MD .

  Start by setting up the core route structure. Only add a dummy message to each page. No actual page content yet.

  Just create all those different page.tsx files for the different application routes. Don't implement authentication yet.
  ⎿  Read SPEC.MD (581 lines)

  Searched for 1 pattern, read 1 file (ctrl+o to expand)

● Updated plan
  ⎿  /plan to preview

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Core route scaffold

 Context

 Start building the SPEC.MD app by creating the route structure (SPEC §8.1–8.2). Placeholder pages only — no content, no auth, no
 layout changes.

 Files

 Each page is a server component returning <main className="p-6"><h1>…</h1></main> with a dummy message.

 ┌─────────────┬──────────────────────────────────────────────┬──────────────────────────────────────────────────────┐
 │    Route    │                     File                     │                        Notes                         │
 ├─────────────┼──────────────────────────────────────────────┼──────────────────────────────────────────────────────┤
 │ /           │ app/page.tsx (replace existing demo content) │ "Landing page"                                       │
 ├─────────────┼──────────────────────────────────────────────┼──────────────────────────────────────────────────────┤
 │ /login      │ app/(auth)/login/page.tsx                    │ "Login page"                                         │
 ├─────────────┼──────────────────────────────────────────────┼──────────────────────────────────────────────────────┤
 │ /register   │ app/(auth)/register/page.tsx                 │ "Register page"                                      │
 ├─────────────┼──────────────────────────────────────────────┼──────────────────────────────────────────────────────┤
 │ /dashboard  │ app/dashboard/page.tsx                       │ "Dashboard"                                          │
 ├─────────────┼──────────────────────────────────────────────┼──────────────────────────────────────────────────────┤
 │ /notes/[id] │ app/notes/[id]/page.tsx                      │ async; params: Promise<{ id: string }>, shows id     │
 ├─────────────┼──────────────────────────────────────────────┼──────────────────────────────────────────────────────┤
 │ /p/[slug]   │ app/p/[slug]/page.tsx                        │ async; params: Promise<{ slug: string }>, shows slug │
 └─────────────┴──────────────────────────────────────────────┴──────────────────────────────────────────────────────┘

 Not in scope: API routes, components, layout.tsx header, auth.

 Verification

 - bun x tsc --noEmit and bun run lint pass
 - bun run dev, visit each route and confirm dummy message renders
```

It also saves its plans locally temporarily:

```bash
ctrl+g to edit in Notepad · ~\.claude\plans\pasted-content-id-afdd-let-s-start-dreamy-tarjan.md
```

So it will be able to refer back even if the context window is cleared or closed.

Then follow up prompt:

```bash
I only want a single "/authenticate" route which supports only email + password auth
```

As the current plan has both `/login` and `/register` routes.

So I can tell CC to update its plan:

![Pic22](/demo/Screenshot%202026-11-12%20205103.png)

Once happy with the updated plan:

```bash
 User approved Claude's plan
⎿  Plan saved to: ~\.claude\plans\pasted-content-id-afdd-let-s-start-dreamy-tarjan.md · /plan to edit
Plan: Core route scaffold

Context

Start building the SPEC.MD app by creating the route structure (SPEC §8.1–8.2). Placeholder pages only — no content, no auth,
no layout changes.

Files

Each page is a server component returning <main className="p-6"><h1>…</h1></main> with a dummy message.

  ┌───────────────┬─────────────────────────────────────┬─────────────────────────────────────────────────────────────────────┐
  │     Route     │                File                 │                                Notes                                │
  ├───────────────┼─────────────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
  │ /             │ app/page.tsx (replace existing demo │ "Landing page"                                                      │
  │               │  content)                           │                                                                     │
  ├───────────────┼─────────────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
  │ /authenticate │ app/authenticate/page.tsx           │ "Authenticate (email + password sign in / sign up)" — single auth   │
  │               │                                     │ route, replaces SPEC's separate login/register                      │
  ├───────────────┼─────────────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
  │ /dashboard    │ app/dashboard/page.tsx              │ "Dashboard"                                                         │
  ├───────────────┼─────────────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
  │ /notes/[id]   │ app/notes/[id]/page.tsx             │ async; params: Promise<{ id: string }>, shows id                    │
  ├───────────────┼─────────────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
  │ /p/[slug]     │ app/p/[slug]/page.tsx               │ async; params: Promise<{ slug: string }>, shows slug                │
  └───────────────┴─────────────────────────────────────┴─────────────────────────────────────────────────────────────────────┘

Not in scope: API routes, components, layout.tsx header, auth.

Verification

- bun x tsc --noEmit and bun run lint pass
- bun run dev, visit each route and confirm dummy message renders
```

then I can let it code it up:

![Pic23](/demo/Screenshot%202026-11-12%20205423.png)

And run it up to check:

```bash
$ PORT=3008 bun run dev
```

For each route it looks like these:

route `/`:

![Pic24](/demo/Screenshot%202026-11-12%20205728.png)

route `/authenticate`:

![Pic25](/demo/Screenshot%202026-11-12%20205759.png)

route `/dashboard`:

![Pic26](/demo/Screenshot%202026-11-12%20205851.png)

etc.

### Using Claude Code's Built-in Tools

Next use this prompt

- In CLAUDE.md, I already told CC to refer to @SPEC.MD so it should be able to pick it up

```bash
Implement authentication and database access.

Add a "lib" folder with "auth.ts" and "db.ts" files. Export a db handle in the db.ts file and make sure WAL mode is used and all required database tables are created if they don't exist yet.
```

But there will be extra details for Bun accessing a SQLite database and also extra details for Better Auth package.

I could ask CC to refer to a specific doc page by providing a link in the prompt.

For example tell CC to look at this:

```bash
Implement authentication and database access.

Add a "lib" folder with "auth.ts" and "db.ts" files. Export a db handle in the db.ts file and make sure WAL mode is used and all required database tables are created if they don't exist yet.

Visit the official docs websites:
- https://bun.com/docs/runtime/sqlite
```

Or just say:

```bash
Implement authentication and database access as described in @SPEC.MD .

Add a "lib" folder with "auth.ts" and "db.ts" files. Export a db handle in the db.ts file and make sure WAL mode is used and all required database tables are created if they don't exist yet.

Use web search to find the relevant documentation for Bun SQLite and better-auth setup (with next.js and Bun SQLite).
```

but all these prompts rely on my inputs like I need to explicitly feed CC some context.

Another way is to use an MCP.

### Using MCP Servers & More On Permissions

MCP is simply giving CC more tools for it to leverage.

https://code.claude.com/docs/en/mcp-quickstart

For example, Context7, which gives CC the ability to access official docs of libraries.

https://github.com/upstash/context7

Intro of Context7:

https://context7.com/docs/overview

Run this command to install Context7 to my Claude Code:

```bash
$ claude mcp add context7 -- npx -y @upstash/context7-mcp
```

It's not on the README of Context7 github anymore. There is more detailed command on here:

https://context7.com/docs/resources/all-clients#claude-code

The simple command still works:

It just adds Context7 as a local server. The official Context7 docs now show two small changes, though:

- `--scope user`. This makes Context7 available in all my projects, not just the current folder. Without it, the default scope is “local”, so it only works in the folder where I ran the command.
- `--api-key`. The key is optional, but it gives me higher rate limits and access to private repos. I can get one free at `context7.com/dashboard`.

The current local version from the docs is:

```bash
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY
```

Anyways, I will just run the simple one.

Once I run the command it will print this:

```bash
$ claude mcp add context7 -- npx -y @upstash/context7-mcp
✔ Added stdio MCP server context7 with command: npx -y @upstash/context7-mcp to local config
File modified: C:\Users\Li-Ting\.claude.json [project: C:/Users/Li-Ting/Documents/Projects/Claude-Code-The-Practical-Guide]
```

Then start a new CC session and paste in this prompt in:

- This is particularly useful when I don't know or don't want to look up which doc to look at for a library.
- Switch to plan mode before running this prompt!

```bash
Implement authentication and database access as described in @SPEC.MD .

Add a "lib" folder with "auth.ts" and "db.ts" files. Export a db handle in the db.ts file and make sure WAL mode is used and all required database tables are created if they don't exist yet.

Use web search or the context7 mcp to find the relevant documentation for Bun SQLite and better-auth setup (with next.js and Bun SQLite).
```

Its plan:

```bash
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Auth + DB layer (lib/db.ts, lib/auth.ts)

 Context

 SPEC.MD §5–§7 requires a Bun SQLite data layer and better-auth (email/password) wired into Next.js. Only the page scaffold exists;
 starting-project/lib/ is empty. Goal: a working DB handle (WAL, FKs, tables auto-created) and a better-auth server instance +
 Next route handler so later steps (notes repo, API routes, UI) can build on it.

 Docs confirmed via context7 (better-auth v1.7):
 - betterAuth({ database: new Database(path) }) accepts a bun:sqlite Database directly (built-in Kysely BunSqliteDialect).
 - Next: toNextJsHandler(auth) at app/api/auth/[...all]/route.ts; nextCookies() must be the last plugin; server session via
   auth.api.getSession({ headers: await headers() }).

 Files (all under starting-project/)

 1. lib/db.ts (new)

 - import { Database } from "bun:sqlite"; DB file at data/app.db (create data/ with mkdirSync(..., { recursive: true })).
 - Singleton cached on globalThis (avoids multiple connections under Next dev HMR).
 - On open: PRAGMA journal_mode = WAL;, PRAGMA foreign_keys = ON;, PRAGMA busy_timeout = 5000;.
 - Run schema once via db.exec(...) with CREATE TABLE IF NOT EXISTS for user, session, account, verification (exact SQL from SPEC
   §5.1, camelCase columns), notes, and CREATE INDEX IF NOT EXISTS for the 3 indexes in §5.2.
 - Exports: db (the handle, as requested), getDb(), and typed helpers query<T>(sql, params?), get<T>(sql, params?), run(sql,
   params?) per SPEC §6.1 (thin wrappers over db.query(sql).all/get/run).

 2. lib/auth.ts (new)

 - betterAuth({ database: db, emailAndPassword: { enabled: true, minPasswordLength: 8 }, plugins: [nextCookies()] }), importing db
   from ./db so auth and app share one connection with the same pragmas/schema.
 - Export auth plus server helpers getSession() and getCurrentUser() (wrap auth.api.getSession({ headers: await headers() })) for
   SSR/API 401 checks (SPEC §7.1).

 3. lib/auth-client.ts (new)

 - createAuthClient() from better-auth/react; export signIn, signUp, signOut, useSession for client components.

 4. app/api/auth/[...all]/route.ts (new)

 - export const { GET, POST } = toNextJsHandler(auth);

 5. Config

 - .env.local (gitignored already): BETTER_AUTH_SECRET=<random>, BETTER_AUTH_URL=http://localhost:3000.
 - .gitignore: add /data/ (SQLite file + -wal/-shm).
 - next.config.ts: only if the bundler fails to resolve bun:sqlite, add serverExternalPackages: ["bun:sqlite"] (or equivalent
   externals).

 Verification

 1. bun x tsc --noEmit and bun run lint pass.
 2. bun run dev; confirm data/app.db (+ -wal) is created.
 3. bun -e query PRAGMA journal_mode → wal; sqlite_master lists the 5 tables + indexes.
 4. bun x --bun auth@latest check schema (or startup log) reports no schema mismatch.
 5. Sign-up/sign-in smoke test: curl -X POST localhost:3000/api/auth/sign-up/email -H "content-type: application/json" -d
    '{"email":"a@b.com","password":"password123","name":"A"}' → 200 and a row in user/account; then GET /api/auth/get-session with
    the returned cookie returns the user.

    Approved Claude's plan
  ⎿  Plan saved to: ~\.claude\plans\pasted-content-id-b80b-implement-authen-shiny-crayon.md · /plan to edit
     Plan: Auth + DB layer (lib/db.ts, lib/auth.ts)

     Context

     SPEC.MD §5–§7 requires a Bun SQLite data layer and better-auth (email/password) wired into Next.js. Only the page scaffold
     exists; starting-project/lib/ is empty. Goal: a working DB handle (WAL, FKs, tables auto-created) and a better-auth server
     instance + Next route handler so later steps (notes repo, API routes, UI) can build on it.

     Docs confirmed via context7 (better-auth v1.7):
     - betterAuth({ database: new Database(path) }) accepts a bun:sqlite Database directly (built-in Kysely BunSqliteDialect).
     - Next: toNextJsHandler(auth) at app/api/auth/[...all]/route.ts; nextCookies() must be the last plugin; server session via
       auth.api.getSession({ headers: await headers() }).

     Files (all under starting-project/)

     1. lib/db.ts (new)

     - import { Database } from "bun:sqlite"; DB file at data/app.db (create data/ with mkdirSync(..., { recursive: true })).
     - Singleton cached on globalThis (avoids multiple connections under Next dev HMR).
     - On open: PRAGMA journal_mode = WAL;, PRAGMA foreign_keys = ON;, PRAGMA busy_timeout = 5000;.
     - Run schema once via db.exec(...) with CREATE TABLE IF NOT EXISTS for user, session, account, verification (exact SQL from
       SPEC §5.1, camelCase columns), notes, and CREATE INDEX IF NOT EXISTS for the 3 indexes in §5.2.
     - Exports: db (the handle, as requested), getDb(), and typed helpers query<T>(sql, params?), get<T>(sql, params?), run(sql,
       params?) per SPEC §6.1 (thin wrappers over db.query(sql).all/get/run).

     2. lib/auth.ts (new)

     - betterAuth({ database: db, emailAndPassword: { enabled: true, minPasswordLength: 8 }, plugins: [nextCookies()] }), importing
       db from ./db so auth and app share one connection with the same pragmas/schema.
     - Export auth plus server helpers getSession() and getCurrentUser() (wrap auth.api.getSession({ headers: await headers() }))
       for SSR/API 401 checks (SPEC §7.1).

     3. lib/auth-client.ts (new)

     - createAuthClient() from better-auth/react; export signIn, signUp, signOut, useSession for client components.

     4. app/api/auth/[...all]/route.ts (new)

     - export const { GET, POST } = toNextJsHandler(auth);

     5. Config

     - .env.local (gitignored already): BETTER_AUTH_SECRET=<random>, BETTER_AUTH_URL=http://localhost:3000.
     - .gitignore: add /data/ (SQLite file + -wal/-shm).
     - next.config.ts: only if the bundler fails to resolve bun:sqlite, add serverExternalPackages: ["bun:sqlite"] (or equivalent
       externals).

     Verification

     1. bun x tsc --noEmit and bun run lint pass.
     2. bun run dev; confirm data/app.db (+ -wal) is created.
     3. bun -e query PRAGMA journal_mode → wal; sqlite_master lists the 5 tables + indexes.
     4. bun x --bun auth@latest check schema (or startup log) reports no schema mismatch.
     5. Sign-up/sign-in smoke test: curl -X POST localhost:3000/api/auth/sign-up/email -H "content-type: application/json" -d
        '{"email":"a@b.com","password":"password123","name":"A"}' → 200 and a row in user/account; then GET /api/auth/get-session
       externals).

     Verification

     1. bun x tsc --noEmit and bun run lint pass.
     2. bun run dev; confirm data/app.db (+ -wal) is created.
     3. bun -e query PRAGMA journal_mode → wal; sqlite_master lists the 5 tables + indexes.
     4. bun x --bun auth@latest check schema (or startup log) reports no schema mismatch.
     5. Sign-up/sign-in smoke test: curl -X POST localhost:3000/api/auth/sign-up/email -H "content-type: application/json" -d
        '{"email":"a@b.com","password":"password123","name":"A"}' → 200 and a row in user/account; then GET /api/auth/get-session
        with the returned cookie returns the user.
...

The database layer and the better-auth setup are in place. Type-check and lint pass, and the database starts up correctly. I
  haven't run a sign-up through the dev server yet because the smoke test was blocked.

  What I added (in starting-project/):
  - lib/db.ts: exports db and getDb(), plus the query<T>, get<T> and run helpers from SPEC §6.1.
    - Opens data/app.db and turns on WAL mode and foreign keys.
    - Creates the 5 tables (user, session, account, verification, notes) and the 3 indexes only if they don't exist yet.
    - Reuses a single connection, so dev-server reloads don't open new ones.
  - lib/auth.ts: the better-auth setup, using the same db connection, with email/password sign-up (minimum 8 characters). It also
    exports getSession() and getCurrentUser() for server code.
  - lib/auth-client.ts: signIn, signUp, signOut and useSession for client components.
  - app/api/auth/[...all]/route.ts: the route that handles all better-auth requests.
  - .gitignore: now ignores /data/, where the database file lives.

  The better-auth setup follows its current docs (via context7), which say it can use a Bun SQLite database directly.

  Checks:
  - tsc --noEmit and bun run lint both pass.
  - Opening the database directly gave journal_mode=wal and foreign_keys=1, and all 5 tables and 3 indexes exist.
  - Not tested: creating an account and getting a session back through the running app. My attempt to put a secret into .env.local
    was blocked by the permission check, and so were the follow-up curl requests to the dev server.

  You need to:
  1. Create .env.local:
  BETTER_AUTH_SECRET=<run: bun -e "console.log(crypto.randomUUID()+crypto.randomUUID())">
  BETTER_AUTH_URL=http://localhost:3000
  2. Run bun run dev and send POST /api/auth/sign-up/email. If Next fails with "can't resolve bun:sqlite", add
     serverExternalPackages: ["bun:sqlite"] to next.config.ts.

✻ Baked for 2m 4s · done 9:22 PM

※ recap: We're setting up the database and login for the notes app, and the database code and login setup are written and pass
  type-check and lint. Next, create `.env.local` with a `BETTER_AUTH_SECRET`, then run `bun run dev` and test sign-up. (turn off
  recaps in /config)
```

#### 2026-11-20: Implement auth + DB layer (plan)

**Prompt:**

> Implement authentication and database access as described in `@SPEC.MD`.
> Add a `lib` folder with `auth.ts` and `db.ts` files. Export a db handle in `db.ts`,
> use WAL mode, and create all required tables if they don't exist yet.
> Use web search or the Context7 MCP for Bun SQLite and better-auth docs.

**Plan (approved):**

- `lib/db.ts`: `bun:sqlite` at `data/app.db`, singleton on `globalThis` (avoids extra
  connections on dev reload). PRAGMAs: `journal_mode = WAL`, `foreign_keys = ON`,
  `busy_timeout = 5000`. Tables and indexes created with `IF NOT EXISTS` (SPEC §5.1, §5.2).
- `lib/auth.ts`: `betterAuth()` with the same `db`, email/password, `nextCookies()` last.
  Helpers `getSession()` and `getCurrentUser()` (SPEC §7.1).
- `lib/auth-client.ts`: `createAuthClient()` from `better-auth/react`.
- `app/api/auth/[...all]/route.ts`: `toNextJsHandler(auth)`.
- `.gitignore`: add `/data/`. Secrets go in `.env.local` (not committed).

**Verification status**

- [x] `bun x tsc --noEmit` passes (confirmed in later review)
- [ ] `bun run lint`
- [ ] `data/app.db` and `-wal` file created on dev start
- [ ] `PRAGMA journal_mode` returns `wal`
- [ ] `bun x --bun auth@latest check schema`
- [ ] Sign-up/sign-in smoke test with `curl` (test account only)

### Understanding Subagents

While that prompt is running, learn about how CC works and how to optimise it.

For example, use CC to check if my current implementation is in line with my expectations and the usage instructions by the libraries I'm using.

```bash
We're building @SPEC.MD .

Please evaluate the existing codebase to check whether authentication and database access are implemented correctly (in line with the expectations explained in SPEC.MD and the official documentation for the libraries / technologies used).

Use web search or the context7 mcp to look up docs.
```

Not in plan mode and not in edit mode.

The advantage of subagent is that they have their own context window so they don't pollute the context window of the main agent.

The summary of the subagent will be loaded into the main agent.

Output:

```bash
Authentication and database access are set up correctly so far and match SPEC.MD and the better-auth 1.7 docs. There are no bugs,
  but a few pieces aren't wired up yet. The type-check passes; I haven't run the app or the better-auth schema check.

  What's correct
  - lib/db.ts: bun:sqlite opens a single file at data/app.db and is created only once, even when Next reloads in dev. Every
    connection turns on foreign_keys = ON, which SPEC §5 requires. The schema matches SPEC §5.1 exactly, including the four
    better-auth tables with camelCase columns, the notes table and its indexes. getDb, query, get and run match §6.1.
  - better-auth uses the same database: the docs show passing a bun:sqlite Database straight in as database. I also checked the
    installed source: better-auth recognises Bun's driver and uses its built-in Bun SQLite support.
  - lib/auth.ts: email and password sign-in is on, and nextCookies() is the last plugin, as the docs require. getSession() and
    getCurrentUser() use auth.api.getSession({ headers: await headers() }), the documented way to read the session on the server
    (§7.1).
  - app/api/auth/[...all]/route.ts: toNextJsHandler(auth) is the documented way to mount the auth routes.
  - lib/auth-client.ts: createAuthClient() with no baseURL is fine because the app and the auth routes are on the same site.
  - The --bun flag in the scripts is required for bun:sqlite to load, and it's there.

  Gaps and risks
  1. No secret configured: there's no .env or .env.local, so BETTER_AUTH_SECRET isn't set. better-auth falls back to a default
     secret in dev, which is insecure, and refuses to start in production. Set it, along with BETTER_AUTH_URL (the docs recommend
     both). I couldn't check .env.example because your permission settings block reading it.
  2. Pages aren't protected yet: /dashboard is a stub and doesn't check the session. SPEC §11 requires a server-side check on
     /dashboard and /notes/[id]. Use the documented pattern: call getSession(), then redirect() if there's no session. You can also
     add a Next 16 proxy.ts (the new name for middleware) as a first check, but keep the check on the page itself.
  3. Not built yet: lib/notes.ts, /api/notes/* and the login/register UI don't exist. Every query in notes.ts needs to filter by
     user_id = ?.
  4. Tables are created on startup: db.ts creates the auth tables itself instead of using bun x --bun auth@latest migrate. That's
     allowed under SPEC §5.1. Running bun x --bun auth@latest check schema once would confirm the tables match what better-auth
     expects.
  5. Optional: add import "server-only" to lib/db.ts and lib/auth.ts so they can't be pulled into browser code by accident.
     minPasswordLength: 8 is already better-auth's default, so that line can go.

  Sources: better-auth v1.7 docs (adapters/sqlite.mdx, integrations/next.mdx) and the installed @better-auth/kysely-adapter source.

✻ Cooked for 1m 15s · done 9:29 PM

※ recap: I was reviewing your notes app's login and database setup against SPEC.MD and the better-auth docs; both are set up
  correctly, with no bugs found. Next step: set BETTER_AUTH_SECRET in a .env file, then add session checks to the dashboard and note
  pages. (turn off recaps in /config)
```

#### How do I know if subagents are used?

In Claude Code, the main agent’s actions show as plain tool calls at the top level:

```bash
● Bash(...) runs a shell command
Read 10 files reads files
Called context7 3 times calls an MCP tool
● Updated plan updates a plan
```

A sub agent shows up differently. The main agent starts it with an Agent call (older versions call it Task). It usually looks something like this:

```bash
● Explore(Find auth setup files)
  ⎿  Done (12 tool uses · 30k tokens · 45s)
```

The key signs are:

- The name is an agent type, such as Explore, Plan or general-purpose, not a tool like Bash or Read.
- There’s a short task description in the brackets, written in plain English, not a command.
- There’s a summary line with a tool use count, token count and time. The sub agent’s own steps are hidden inside it, not listed one by one.

Your review output has none of these. Each line is a Bash, Read or context7 call, so the main agent did all the work itself.

#### Does it matter?

A subagent works in its own separate context. It does a job and sends back only the result. Each subagent uses its own context window separate from the main conversation.

This helps in a few cases:

- Big codebase searches. The main chat stays clean, so answers stay sharp in long sessions.
- Parallel work. Several subagents can search or review at the same time.
- Focused jobs. For example, a code reviewer that can only read files and cannot change them.

For small tasks, the main agent is often better. It is faster, it uses fewer tokens, and it keeps all the context in one place. So if your task is small, getting only the main agent is not a problem.

#### How to get subagents on purpose

- Just ask. The most flexible approach is simply asking Claude to use subagents in conversation. For example: “Use subagents to explore the auth and payment folders in parallel.”
- Name one. To make sure a specific subagent is used, mention it by name in your prompt. This bypasses automatic matching. For example: “Use the Explore agent to find all API routes.”
- Create your own. Run /agents to see and create subagents for your project.

### Creating & Using A Custom Subagent

Under the `.claude` folder I need to have a folder named `agents`.

Inside that folder, add a markdown like `DocsExplorer.md`, so that CC can use it for this project. It can also be added globally by finding the root `.claude` folder under my username of this laptop and find/create a folder called `agent`. Then, add `DocsExplorer.md` there.

`DocsExplorer.md` is referred from here:

https://github.com/academind/claude-code-course-resources/blob/main/other/subagent/DocsExplorer.md

For example:

```markdown
---
name: DocsExplorer
description: Documentation lookup specialist. Use proactively when needing docs for any library, framework, or technology. Fetches docs in parallel for multiple technologies.
tools: WebFetch, WebSearch, Skill, MCPSearch
model: sonnet
---

etc.
```

The `name` is the name of the sub agent.

The `tools` can be added from this reference:

https://code.claude.com/docs/en/tools-reference

Especially `MCPSearch` allows CC to dynamically load MCP tools.

As it's just for exploring docs, so the `model` can just be `sonnet`.

Then describe in the `## Workflow` section in the markdown file to tell CC how that sub-agent should work.

In the `## Lookup Strategy` section, `/llms.txt` is to tell CC to find the LLM-friendly pages for reference instead as many websites these days have that sort of format for their documentations.

So now my prompt can just be as below i.e. can remove `Use web search or the context7 mcp to look up docs.` this line from the prompt:

```bash
We're building @SPEC.MD .

Please evaluate the existing codebase to check whether authentication and database access are implemented correctly (in line with the expectations explained in SPEC.MD and the official documentation for the libraries / technologies used).
```

### Encouraging Agent Usage

To encourage CC to use `DocsExplorer.md` this sub agent, in the `CLAUDE.md` I can add this:

```markdown
Whenever working with any third-party library or something similar, you MUST look up the official documentation to ensure that you're working with up-to-date information.

Use the DocsExplorer subagent for efficient documentation lookup.
```

Into here:

```markdown
# CLAUDE.md

We're building the app described in @SPEC.MD. Read that file for general architectural tasks or to double-check the exact database structure, tech stack or application architecture.

Keep your replies extremely concise and focus on conveying the key information. No unnecessary fluff, no long code snippets.

Whenever working with any third-party library or something similar, you MUST look up the official documentation to ensure that you're working with up-to-date information.

Use the DocsExplorer subagent for efficient documentation lookup.

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
```

So now I can send out a prompt like this:

```bash
We're building @SPEC.MD .

Please evaluate the existing codebase to check whether authentication and database access are implemented correctly (in line with the expectations explained in SPEC.MD and the official documentation for the libraries / technologies used).
```

Note that my CC session needs to be run under the `starting-project/` as Claude Code loads project subagents from `.claude/agents/` in the current project.

Now I can see the `DocsExplorer` subagent in the session log:

![Pic27](/demo/Screenshot%202026-11-24%20224521.png)

Here's the output:

```bash
● I've read the auth and DB code. Now I'm waiting on a documentation check (better-auth, bun:sqlite, Next.js 16) before I report
  findings.

✻ Waiting for 1 background agent to finish

› Message from @DocsExplorer (ctrl+o to expand)

● The auth and database code that exists is correct and matches SPEC.MD and the current docs (better-auth, bun:sqlite, Next.js 16).
  What's missing is route protection: the protected pages and the notes layer haven't been built yet.

  Implemented correctly
  - lib/db.ts
    - It opens one shared bun:sqlite connection and keeps it on globalThis, so dev reloads don't open new ones.
    - It turns on WAL mode, foreign keys and a busy timeout. WAL is what the Bun docs recommend.
    - The schema and indexes match SPEC §5 exactly, with camelCase columns for the better-auth tables.
    - get() turns Bun's null into undefined, which is right because Bun returns null when no row matches.
  - lib/auth.ts
    - The better-auth docs list passing a bun:sqlite Database directly as a supported pattern.
    - nextCookies() is the last plugin, as the docs require.
    - getSession() and getCurrentUser() use auth.api.getSession({ headers: await headers() }), the documented call.
  - app/api/auth/[...all]/route.ts is exactly the documented route handler.
  - lib/auth-client.ts is fine without a baseURL because the client and server share an origin.
  - .gitignore excludes /data/ and .env*.

  Gaps
  1. No route protection. /dashboard and /notes/[id] don't check the session, and there's no proxy.ts. Next 16 renamed middleware.ts
     to proxy.ts, and SPEC §11 requires a server-side check. Recommended setup:
     - In proxy.ts, use getSessionCookie for a fast redirect when the cookie is missing. It only checks that the cookie exists.
     - In each protected page and API handler, call getSession() and redirect or return 401.
  2. Notes layer not built yet: lib/notes.ts, /api/notes/* and the share endpoint (nanoid isn't installed). The pages are
     placeholders.
  3. Sign-up needs name. better-auth requires it in signUp.email, but the spec only mentions email and password. The form must send
     one, for example the part of the email before the @.
  4. Env vars. I didn't check .env. BETTER_AUTH_SECRET is needed in production, and BETTER_AUTH_URL is recommended.

  Minor
  - minPasswordLength: 8 is already better-auth's default (8–128), so the line is redundant but harmless.
  - The better-auth tables are created by hand in db.ts. To confirm they match, run bunx --bun auth@latest check schema. The docs
    say the --bun flag is needed because of bun:sqlite.
  - db.query() keeps compiled statements in a cache of 20. That suits fixed SQL; use db.prepare() if you build SQL strings
    dynamically.
  - If you switch to named parameters, add strict: true so a missing or misspelled parameter throws instead of silently binding
    NULL.
  - Route names differ from the spec: /authenticate instead of (auth)/login and (auth)/register. That's fine if intended.

  The docs check didn't confirm two things: whether Next needs extra config (serverExternalPackages) to import bun:sqlite, and the
  exact option names for the password minimum.

  Next step: should I add the route protection (proxy.ts plus session checks in the pages)?

● Agent "Verify better-auth/bun:sqlite/Next docs" finished · 28s
```

I expanded the DocsExplorer subagent's task log then I can see this `Findings (Context7 was unavailable, so I used WebFetch on the official docs). `:

````bash
› Message from DocsExplorer
  Findings (Context7 was unavailable, so I used WebFetch on the official docs). Not checked: the better-auth env vars
  (BETTER_AUTH_SECRET/BETTER_AUTH_URL) and the exact `emailAndPassword` option name for minimum password length. Also not checked:
  Next.js `serverExternalPackages` for `bun:sqlite`, and whether `bunx auth@latest migrate` works with `bun:sqlite`.

  **1. better-auth + bun:sqlite: a direct instance works, with no Kysely dialect needed**
  Source: https://www.better-auth.com/docs/adapters/sqlite
  - The docs list "Bun built-in SQLite" as a supported pattern:
  ```ts
  import { Database } from "bun:sqlite";
  database: new Database("database.sqlite"),
````

- For CLI commands, the docs say to use `bunx` with the `--bun` flag "to avoid type errors related to the `bun:sqlite` module".
  That means `bunx --bun auth@latest ...`.
- SQLite is supported "under the hood via the Kysely adapter". better-sqlite3 is the recommended driver, and `node:sqlite` needs
  Node 22.5 or later.

**2. Next.js integration**
Source: https://www.better-auth.com/docs/integrations/next

- Route handler at `app/api/auth/[...all]/route.ts`:

```ts
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
export const { GET, POST } = toNextJsHandler(auth);
```

- `nextCookies()` is imported from `better-auth/next-js`. The docs say "make sure this is the last plugin in the array", as in
  `plugins: [nextCookies()]`. It lets server actions set cookies.
- Server-side session check: `const session = await auth.api.getSession({ headers: await headers() })`, with `headers` from
  `next/headers`.
- Client: `import { createAuthClient } from "better-auth/react"`. The page's example is `createAuthClient({ /* you can pass client
configuration here */ })`, so `baseURL` is not required there. I did not check the client docs for same-origin behaviour.
- Route protection in Next 16: "Next.js 16 replaces 'middleware' with 'proxy'". Use `proxy.ts` and export a `proxy` function.
  Because the proxy runs on Node, it can call `auth.api.getSession({ headers: await headers() })` and redirect to `/sign-in` when
  there's no session.
- `getSessionCookie` from `better-auth/cookies` "only checks for the existence of a session cookie". It is a fast, optimistic
  redirect check and doesn't validate the session. Validate the session on the server in pages and actions.
- Next.js adds that a proxy matcher doesn't cover Server Functions on excluded paths, so check auth inside each server function
  too (https://nextjs.org/docs/app/api-reference/file-conventions/proxy).

**3. emailAndPassword**
Source: https://www.better-auth.com/docs/authentication/email-password

- The page says the password "should be at least 8 characters long and max 128 by default".
- The option-name table didn't render, so the name isn't confirmed. From memory, it is `emailAndPassword.minPasswordLength` (and
  `maxPasswordLength`). Treat that as unverified.
- `name` is required in `signUp.email`. The docs say "required, The name of the user", and the type is `name: string`. `image` and
  `callbackURL` are optional.

**4. CLI**
Source: https://www.better-auth.com/docs/concepts/cli

- `migrate` is "available if you're using the built-in Kysely adapter". A raw SQLite `Database` goes through that adapter. The
  page doesn't mention `bun:sqlite`, but the SQLite page's `--bun` note implies it works.
- `generate` writes an SQL file for Kysely that you can run yourself.
- The docs say nothing about `CREATE TABLE IF NOT EXISTS` conflicts. Creating the tables manually is a workable approach if the
  schema matches what `generate` outputs. Run `generate` and compare the result to your tables.

**5. bun:sqlite**
Source: https://bun.sh/docs/api/sqlite

- `db.query(sql)` caches the compiled statement, not the results. Parameters are bound fresh on each call.
- The cache holds `Database.MAX_QUERY_CACHE_SIZE` entries (default 20), and SQL over 64 KB isn't cached.
- For one-off dynamic SQL, use `db.prepare()`, which returns a fresh, uncached statement.
- `.get()` returns `null` when no row matches (not `undefined`).
- Bun creates the file if it doesn't exist. `{ create: true }` is effectively the default, and `{ create: false }` throws if the
  file is missing. `{ readonly: true, create: true }` throws a `TypeError`.
- The docs recommend WAL for most apps: `db.run("PRAGMA journal_mode = WAL;")`. `PRAGMA synchronous = NORMAL` gives faster
  commits.
- With `strict: true`, a missing or misspelled named parameter throws. Without it, the parameter silently binds `NULL`.
- Named parameter keys can include the prefix (`$`, `:` or `@`) or omit it. If the object has both forms, the prefixed key wins.
  With `strict: true`, the unprefixed key wins.

**6. Next.js 16**
Source: https://nextjs.org/docs/app/api-reference/file-conventions/proxy

- The `middleware` convention is "deprecated and has been renamed to `proxy`". Version history: "v16.0.0: Middleware is deprecated
  and renamed to Proxy. Proxy defaults to the Node.js runtime".
- The `runtime` config option isn't available in proxy files, and setting it throws an error.
- The codemod is `npx @next/codemod@canary middleware-to-proxy .`.
- Without a `matcher`, proxy runs on every request, including static assets. Use a negative-lookahead matcher that excludes `api`,
  `_next/static`, `_next/image` and so on.
- The proxy docs say nothing about `serverExternalPackages` or `bun:sqlite`. The better-auth docs only say to use `bunx --bun` for
  the CLI.

````

So I updated the tools line in the `DocExplorer` subagent like this:

```markdown
tools: WebFetch, WebSearch, Skill, MCPSearch, mcp__context7__resolve-library-id, mcp__context7__query-docs
````

#### About how I got `mcp__context7__resolve-library-id` and `mcp__context7__query-docs`

I checked with Claude, and learned that:

```markdown
The tools: line needs the full tool names, not the server name. In Claude Code, MCP tools are named like this:

mcp**<server name>**<tool name>
```

- Step 1: get the exact tool names.

In `/mcp`, select `context7` and press Enter. It will list the two tools.

![Pic28](/demo/Screenshot%202026-11-25%20172952.png)

![Pic29](/demo/Screenshot%202026-11-25%20173017.png)

- Step 2: update the `tools` line with the exact tool names.

For example:

```markdown
tools: WebFetch, WebSearch, mcp**context7**resolve-library-id, mcp**context7**query-docs
```

Now I can see my subagent connecting with context7:

![Pic30](/demo/Screenshot%202026-11-25%20173611.png)

Back to the prompt and the Encouraging Agent Usage section.

So I prompt this again:

```bash
❯ We're building @SPEC.MD .

  Please evaluate the existing codebase to check whether authentication and database access are implemented correctly (in line with
  the expectations explained in SPEC.MD and the official documentation for the libraries / technologies used).
```

Here's the new output:

```bash
❯ We're building @SPEC.MD .

  Please evaluate the existing codebase to check whether authentication and database access are implemented correctly (in line with
  the expectations explained in SPEC.MD and the official documentation for the libraries / technologies used).
  ⎿  Read SPEC.MD (580 lines)

● Bash(cd "C:/Users/Li-Ting/Documents/Projects/Claude-Code-The-Practical-Guide/starting-project" && find . -path ./node_modules
      -prune -o -path ./.next -prune -o -path…)
  ⎿  Blocked by auto mode · /permissions to review · see https://code.claude.com/docs/s/claude-code-auto-mode
     │ Auto mode: [Undermining Oversight]

  Searched for 2 patterns, read 10 files (ctrl+o to expand)

● DocsExplorer(Verify better-auth/Bun/Next docs)
  ⎿  Backgrounded agent (↓ to manage · ctrl+o to expand)

● I've reviewed lib/db.ts, lib/auth.ts, lib/auth-client.ts and the auth route. A DocsExplorer agent is now checking the code against
  the current better-auth, Bun SQLite and Next.js 16 docs. I'll report back once it finishes.

✻ Waiting for 1 background agent to finish

› Message from @DocsExplorer (ctrl+o to expand)

● The auth and database code is set up correctly and matches SPEC.MD and the current docs. The gaps are configuration and route
  protection, not mistakes in the code. I checked by reading the files and comparing them with the docs; I didn't runthe app.

  What's correct
  - lib/db.ts:
    - All five tables and the indexes match spec §5 exactly.
    - It turns on foreign_keys, WAL and busy_timeout, and reuses one connection across dev reloads.
    - getDb, query, get and run match §6.1, and get turns Bun's null into undefined.
    - /data/ is in .gitignore.
  - lib/auth.ts:
    - Passing the bun:sqlite Database straight to betterAuth is the documented way to do it.
    - nextCookies() is the last plugin, as the docs require.
    - getSession() and getCurrentUser() correctly await headers().
  - app/api/auth/[...all]/route.ts: uses toNextJsHandler(auth) exactly as the docs show.
  - lib/auth-client.ts: leaving out baseURL is fine because the app and the auth API are on the same origin.

  Issues
  1. No .env file or BETTER_AUTH_SECRET. In dev, better-auth quietly falls back to a built-in secret that everyone knows. In
     production it throws an error. Add BETTER_AUTH_SECRET (and BETTER_AUTH_URL for production).
  2. No route protection yet. There's no proxy.ts (Next 16's new name for middleware.ts), and dashboard/page.tsx and
     notes/[id]/page.tsx never check the session. Spec §11 requires a server-side check. Each page or route should call getSession()
     and redirect if there's no user. A proxy.ts that only looks at the cookie can be added for quick redirects, but the docs say
     that check alone is not secure.
  3. Sign-up must send name. The user.name column is NOT NULL, so the sign-up form has to include it.
  4. Optional: opening the database with strict: true makes a missing query parameter throw an error. Without it, SQLi
  1. No .env file or BETTER_AUTH_SECRET. In dev, better-auth quietly falls back to a built-in secret that everyone
     knows. In production it throws an error. Add BETTER_AUTH_SECRET (and BETTER_AUTH_URL for production).
  2. No route protection yet. There's no proxy.ts (Next 16's new name for middleware.ts), and dashboard/page.tsx and
     notes/[id]/page.tsx never check the session. Spec §11 requires a server-side check. Each page or route should
     call getSession() and redirect if there's no user. A proxy.ts that only looks at the cookie can be added for
     quick redirects, but the docs say that check alone is not secure.
  3. Sign-up must send name. The user.name column is NOT NULL, so the sign-up form has to include it.
  4. Optional: opening the database with strict: true makes a missing query parameter throw an error. Without it,
     SQLite quietly stores NULL.
  5. Optional: the tables are created whenever lib/db.ts is first loaded, including during next build. That works, but
     a separate scripts/init-db.ts (spec §12) would be cleaner. If better-auth's schema changes, update it with bunx
     --bun auth@latest migrate. The --bun flag is needed so the CLI can load bun:sqlite.

  Not built yet (expected at this stage): lib/notes.ts and the /api/notes routes. The spec puts login and register
  under app/(auth)/; the scaffold uses /authenticate instead.

● Agent "Verify better-auth/Bun/Next docs" finished · 42s

※ recap: I reviewed the auth and database code against SPEC.MD and the docs: it's set up correctly, but there's no
  BETTER_AUTH_SECRET and no page checks the session yet. Next step is adding the secret to a .env file and session
  checks to the dashboard and note pages. (turn off recaps in /config)
```

### Introducing Agent Skills

**Agent Skills**

Extra, dynamically loaded, context which can be helpful for a certain task.

Example: a documentation or a combo of documents that describe React Component Best Practices

↓

**SKILL.md**

Skills can access these additional documents or folders with documents inside.

- [+ extra .md documents]
- [+ references/ folder]
- [+ scripts/ folder]
- [+ assets/ folder]

Usually knowledge skills that provide extra info, extra instructions, extra best practices and so on are most helpful.

Agent Skills Visualisation:

https://maxeddraw.com/share/deTk1yBObotJnzkFR39I15Ksgr37zUvr

### Adding Custom Skills

I can add local skills that are available for the current project.

For example, add a `skills` folder (exactly the same name!) under `.claude` folder.

I can add one sub-folder per skill like `modern-best-practice-react-components` and create a `SKILL.md` (exactly the same name!), which must have a `name` and `description` in the metadata section.

Like this:

![Pic31](/demo/Screenshot%202026-11-27%20212924.png)

And the markdown metadata of that `SKILL.md`:

```markdown
---
name: modern-best-practice-react-components
description: Build clean, modern React components that apply common best practices and avoid common pitfalls like unnecessary state management or useEffect usage
---
```

Reference:

![Skills Metadata](https://code.claude.com/docs/en/skills#frontmatter-reference)

These skills will not be automatically loaded unlike `CLAUDE.md` which is always loaded into CC's context window. They're discovered and loaded dynamically.

So this `modern-best-practice-react-components` skill should be discovered by CC whenever CC works on React components.

Note that both `name` and `description` are important for CC to know if it should use the skill. CC will load these text in the metadata section into its context window (actually all the skill files and their name and description will be loaded into the CC context window). But the main content underneath will only be loaded when CC decides to use that skill.

It seems that only the `description` field is required now:

https://code.claude.com/docs/en/skills#frontmatter-reference

As the doc said for the `description` field: What the skill does and when to use it. Claude uses this to decide when to apply the skill.

![Pic32](/demo/Screenshot%202026-11-28%20140045.png)

![Pic33](/demo/Screenshot%202026-11-28%20135943.png)

So now I just set up the `modern-best-practice-react-components` skill using the tutorial's template.

In that skill template, the main thing is to keep the skills really concise.

So I can add a separate markdown file and let the skill file to refer to it later, which has extra rules and examples:

```
See the ["You Might Not Need An Effect" guide](references/you-dont-need-useeffect.md)
```

![Pic34](/demo/Screenshot%202026-11-28%20141251.png)

Now I just add all the templates from the tutorial:

![Pic35](/demo/Screenshot%202026-11-28%20141419.png)

A side note: just like sub agents, skills can be added to the global level, not just inside one project.

Now I can move on to the next step of building the demo app by running this prompt in the `plan mode`:

```bash
Let's add a proper authentication route / page content to this app. We only support email + password auth. Users can switch between modes, implemented via search params.

No password resetting for this demo app.
```

Here's the output:

```bash
────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Email + password auth page

 Context

 app/authenticate/page.tsx is a placeholder. The app needs a real sign-in and sign-up page that uses
 email and password only, with no password reset. The mode is set by a search param:
 /authenticate?mode=signin (the default) or ?mode=signup. The better-auth setup is already done and
 correct: lib/auth.ts has nextCookies() last, lib/auth-client.ts exists, and the /api/auth/[...all]
 route is in place.

 Approach

 Use Server Actions with useActionState, following the modern Next.js skill. The actions call
 better-auth's server API, and nextCookies() sets the session cookie from inside the action. No
 client-side fetch is needed.

 Before coding, use DocsExplorer to confirm these better-auth details:
 - the signatures of auth.api.signInEmail and auth.api.signUpEmail
 - the APIError shape
 - auth.api.signOut with headers

 Files

 1. lib/auth-actions.ts (new, "use server")
    - signInAction(prevState, formData) and signUpAction(prevState, formData).
    - Validate input with zod:
      - email: a valid email
      - password: 8 characters minimum, matching minPasswordLength in lib/auth.ts
      - name: required on sign-up, because user.name is NOT NULL
    - Call auth.api.signInEmail or auth.api.signUpEmail with { body }.
    - Catch APIError and return { error, fields }:
      - Use a generic "Invalid email or password" on sign-in, so the page doesn't reveal whether an
        account exists.
      - Use "Email already in use" on sign-up.
    - On success, call redirect("/dashboard") outside the try/catch.
    - signOutAction() calls auth.api.signOut({ headers: await headers() }), then redirect("/").
 2. app/authenticate/page.tsx (server component)
    - Await searchParams and work out the mode. Anything other than signup means signin.
    - If getSession() (from lib/auth.ts) returns a user, redirect to /dashboard.
    - Render the heading and <AuthForm mode={mode} />.
    - Add a mode-switch <Link> to ?mode=signup or ?mode=signin.
    - Use static metadata.
 3. components/AuthForm.tsx ("use client")
    - useActionState with the action that matches the mode.
    - Form fields use semantic labels, type="email", autoComplete (email, current-password /
      new-password, name), required and minLength={8}.
    - Errors are shown in an aria-live region.
    - The submit button shows a pending state and is disabled while pending.
    - Entered values are kept after an error.
    - Pass key={mode} so the form resets when the mode switches.
    - Style it with Tailwind as a centered card.
 4. app/dashboard/page.tsx
    - Add a server-side session check: redirect to /authenticate when there is no session.
    - Add a sign-out <form action={signOutAction}> button so the whole sign-in and sign-out flow can be
      tested.

 No password-reset UI and no proxy.ts are in this change.

 Verification

 - Run bun x tsc --noEmit and bun run lint.
 - With bun run dev, check this flow:
   a. Sign up at ?mode=signup. You should land on /dashboard.
   b. Sign out.
   c. Sign in.
   d. A wrong password shows the generic error.
   e. Signing up with a duplicate email shows an error.
   f. Visiting /authenticate while logged in redirects to /dashboard.
   g. Visiting /dashboard while logged out redirects to /authenticate.
   h. The mode-switch links toggle the form.
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌

────────────────────────────────────────────────────────────────────────────────────────────────────────
```

But then I notice the user's `name` is captured. So I want it NOT to do that by telling it:

```bash
Don't collect the user's names. Check if we need it - if we do, use the email
```

![Pic36](/demo/Screenshot%202026-11-28%20143031.png)

Then it gives me a new plan:

```bash
────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Email + password auth page

 Context

 app/authenticate/page.tsx is a placeholder. The app needs a real sign-in and sign-up page that uses
 email and password only, with no password reset. The mode is set by a search param:
 /authenticate?mode=signin (the default) or ?mode=signup. The better-auth setup is already done and
 correct: lib/auth.ts has nextCookies() last, lib/auth-client.ts exists, and the /api/auth/[...all]
 route is in place.

 Approach

 Use Server Actions with useActionState, following the modern Next.js skill. The actions call
 better-auth's server API, and nextCookies() sets the session cookie from inside the action. No
 client-side fetch is needed.

 Before coding, use DocsExplorer to confirm these better-auth details:
 - the signatures of auth.api.signInEmail and auth.api.signUpEmail
 - the APIError shape
 - auth.api.signOut with headers

 Files

 1. lib/auth-actions.ts (new, "use server")
    - signInAction(prevState, formData) and signUpAction(prevState, formData).
    - Validate input with zod:
      - email: a valid email
      - password: 8 characters minimum, matching minPasswordLength in lib/auth.ts
    - The forms never ask for a name. better-auth does need one: signUpEmail requires name, and the
      user.name column is NOT NULL. So the sign-up action passes name: email.
    - Call auth.api.signInEmail or auth.api.signUpEmail with { body }.
    - Catch APIError and return { error, fields }:
      - Use a generic "Invalid email or password" on sign-in, so the page doesn't reveal whether an
        account exists.
      - Use "Email already in use" on sign-up.
    - On success, call redirect("/dashboard") outside the try/catch.
    - signOutAction() calls auth.api.signOut({ headers: await headers() }), then redirect("/").
 2. app/authenticate/page.tsx (server component)
    - Await searchParams and work out the mode. Anything other than signup means signin.
    - If getSession() (from lib/auth.ts) returns a user, redirect to /dashboard.
    - Render the heading and <AuthForm mode={mode} />.
    - Add a mode-switch <Link> to ?mode=signup or ?mode=signin.
    - Use static metadata.
 3. components/AuthForm.tsx ("use client")
    - useActionState with the action that matches the mode.
    - The form has only two fields, email and password, in both modes.
    - Fields use semantic labels, type="email", autoComplete (email, current-password / new-password),
      required and minLength={8}.
    - Errors are shown in an aria-live region.
    - The submit button shows a pending state and is disabled while pending.
    - Entered values are kept after an error.
    - Errors are shown in an aria-live region.
    - The submit button shows a pending state and is disabled while pending.
    - Entered values are kept after an error.
    - Pass key={mode} so the form resets when the mode switches.
    - Style it with Tailwind as a centered card.
 4. app/dashboard/page.tsx
    - Add a server-side session check: redirect to /authenticate when there is no session.
    - Add a sign-out <form action={signOutAction}> button so the whole sign-in and sign-out flow can be
      tested.

 No password-reset UI and no proxy.ts are in this change.

 Verification

 - Run bun x tsc --noEmit and bun run lint.
 - With bun run dev, check this flow:
   a. Sign up at ?mode=signup. You should land on /dashboard.
   b. Sign out.
   c. Sign in.
   d. A wrong password shows the generic error.
   e. Signing up with a duplicate email shows an error.
   f. Visiting /authenticate while logged in redirects to /dashboard.
   g. Visiting /dashboard while logged out redirects to /authenticate.
   h. The mode-switch links toggle the form.
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌

────────────────────────────────────────────────────────────────────────────────────────────────────────
```

Now let it run and make edits.

While it's working/running, I can always send a prompt to CC and it will inject the prompt when it has time:

```bash
make sure you use modern, clean HTML / JSX and Tailwind code.
```

or I can follow up and ask CC if it has done that for me.

![Pic37](/demo/Screenshot%202026-11-28%20143507.png)

Once it finished:

```bash
● The sign-in and sign-up page is built: /authenticate signs in by default and ?mode=signup creates an
  account. The code type-checks and lints cleanly, but I haven't tested it in the running app. You
  declined the smoke test, which would have written a test user into the database, so I stopped the dev
  server.

  - Server actions (lib/auth-actions.ts): sign in, sign up and sign out run on the server, and the
    inputs are checked with zod.
    - Sign-in errors always say "Invalid email or password", so the page doesn't reveal whether an
      account exists.
    - A duplicate email on sign-up shows "An account with this email already exists."
    - Success goes to /dashboard; signing out goes to /.
  - No name collected: the form only asks for email and password. better-auth requires a name, so
    sign-up stores the email as the name.
  - Form (components/AuthForm.tsx):
    - It has labelled email and password fields with the right autofill hints.
    - Errors are announced to screen readers.
    - The button shows a pending state, and the email is kept after an error.
    - A "At least 8 characters" hint appears only on sign-up.
  - Page (app/authenticate/page.tsx): a centered card with a link to switch modes. A logged-in user is
    sent to /dashboard.
  - Dashboard (app/dashboard/page.tsx): now checks the session on the server and redirects to
    /authenticate if you're logged out. It shows your email and a sign-out button.
  - There is no password reset.

  The flow I planned to test: sign up, sign out, sign in, try a wrong password, try a duplicate email,
  and check that both redirects work.

  There's still no .env file, so in dev better-auth signs sessions with its publicly known default
  secret. Add BETTER_AUTH_SECRET before deploying; production won't start without it.
```

Test it by:

```bash
$cd starting-project/
$bun run dev
```

Then, go to `http://localhost:3001/authenticate` or `http://localhost:3001/authenticate?mode=signin`.

Now I can see this page like this:

![Pic38](/demo/Screenshot%202026-11-28%20144057.png)

Then, I can click on the `sign up` link i.e. `http://localhost:3001/authenticate?mode=signup` to see this:

![Pic39](/demo/Screenshot%202026-11-28%20144339.png)

If I try to fill in the test email and password on this `sign up`/ `Create Account` page to test it locally:

```
Email: test@gmail.com
Password: some made-up passwords
```

Click `Sign Up` button, and it seems to work.

The log doesn't show any errors:

![Pic40](/demo/Screenshot%202026-11-28%20144801.png)

And it redirects to `http://localhost:3001/dashboard` fine:

![Pic41](/demo/Screenshot%202026-11-28%20144953.png)

Then hit `sign out` button, I can come back to this Landing Page with no error logs:

![Pic42](/demo/Screenshot%202026-11-28%20145105.png)

![Pic43](/demo/Screenshot%202026-11-28%20145817.png)

### Using Agent Skills as Commands

Commands are called with `/` and they're like certain extra features CC can use. They can be built-in ones or custom ones.

For example, `/init` which helps generate the `CLAUDE.md`. `/config` allows me to view and tweak the configuration. `/clear` helps clear the context.

But my skills will also show up as commands here. Note that I need to call `$claude` to start a Claude Code session in the root project like `$cd starting-project/`, then do `$claude`!

![Pic44](/demo/Screenshot%202026-11-30%20213223.png)

The point is I could invoke my skills as commands, but of course that skills need to have enough info to do something.

I will learn about how to build custom command later which is mainly for execution.

### Enhancing Skills & Adding Third-Party Skills

If I find that my custom skills are not getting used by Claude Code, try tweaking the description of the skill because, as explained, it's the title + description that's exposed to Claude Code and that therefore is important for its "automatic discoverability".

A popular and growing (free!) public skills repository is `skills.sh`:

https://www.skills.sh/

I just double checked - in Claude Code today, custom commands and skills are the same thing. So the real question is not "skill or command?" It is "who should decide when it runs: me or Claude?"

The official docs say custom commands have been merged into skills. The docs also recommend that you prefer a skill for new work, since skills support supporting files and commands don't.

A second signal from the docs: make a skill when you keep pasting the same instructions or checklist into chat, or when a CLAUDE.md section has become a procedure. The reason is cost. A skill's body only loads when it is used, but CLAUDE.md loads every session.

The docs suggest you keep SKILL.md under 500 lines and put detail in separate files.

### Iterating On The Demo App

I will start adding main features as now I have CLAUDE.md and a few skills files set up.

Remember to run up the app:

```bash
cd starting-project/
bun run dev
```

And run `$claude` in another terminal inside the `starting-project/`.

First, only the authenticated user can go to the dashboard screen. Then create a manage notes.

Run this prompt in the plan mode:

```bash
We added authentication (see @app/authenticate/page.tsx , @lib/auth.ts ).

As a next step, add the following features:
- after successful authentication, redirect the user to "/dashboard"
- protect "/dashboard" and all other note-related routes (except the publicly shared notes route) from unauthenticated access => add protection on a per-route level (NOT via layout)

Use modern Next.js features and focus on writing clean, efficient React / Next.js code.
```

Without that prompt then a non-authenticated user can directly go to `http://localhost:3000/notes/2`:

![Pic45](/demo/Screenshot%202026-12-02%20220330.png)

Response - plan to review:

```bash
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: post-auth redirect + per-route protection

 Context

 Auth exists (better-auth, lib/auth.ts, lib/auth-actions.ts). Need: redirect to /dashboard after sign-in/up, and server-side guards on each protected route (not via a layout). /p/[slug] stays public.

 Current state (findings)

 - Redirect after auth: already done — signInAction / signUpAction call redirect("/dashboard") (lib/auth-actions.ts:52,79). /authenticate already bounces signed-in users. No change needed.
 - /dashboard has an inline ad-hoc check (app/dashboard/page.tsx:11-12).
 - /notes/[id] is unprotected (app/notes/[id]/page.tsx).
 - No /api/notes handlers exist yet.

 Changes

 1. lib/auth.ts
    - Wrap getSession with React cache() so multiple calls per request (page + generateMetadata + components) hit better-auth once.
    - Add requireUser(): Promise<Session["user"]> — returns user or redirect("/authenticate") (return type never branch narrows, no null checks at call sites). Mark file import "server-only" if package
      available (else skip).
 2. app/dashboard/page.tsx — replace getCurrentUser() + if (!user) redirect(...) with const user = await
    requireUser();. Drop redirect import.
 3. app/notes/[id]/page.tsx — call await requireUser() first (in parallel with params via Promise.all).
 4. /p/[slug] — untouched (public).
 5. Future /api/notes handlers: note in plan only — they'll return 401 via getSession() (no redirect); not implemented now since routes don't exist.

 No proxy.ts/middleware and no layout guard, per request.

 Docs check (per CLAUDE.md)

 Before editing, use DocsExplorer to confirm: Next.js 16 redirect/cache usage in Server Components, and better-auth auth.api.getSession in Next.js App Router.

 Verification

 - bun x tsc --noEmit and bun run lint.
 - bun run dev: signed out → /dashboard and /notes/abc redirect to /authenticate; /p/xyz loads. Sign up / sign in → lands on /dashboard. Signed in → /notes/abc renders.
```

Approve.

Once finished:

```bash
Agent "Verify Next16/better-auth docs" finished · 17s

/dashboard and /notes/[id] now each check for a signed-in user themselves (no layout guard), and signed-out visitors get sent to /authenticate. Type-check and lint pass, but I haven't run the app to click through the redirects.

- Redirect after sign-in: this already worked. Sign-in and sign-up both send you to /dashboard (lib/auth-actions.ts:52,79), so I didn't change it.
- lib/auth.ts: added requireUser(), which returns the current user or redirects to /authenticate. I also wrapped getSession in React's cache(), so the session is only fetched once per page render no matter how many places ask for it.
- app/dashboard/page.tsx: the hand-written check is replaced with await requireUser().
- app/notes/[id]/page.tsx: this page had no protection before. It now calls requireUser().
- /p/[slug]: unchanged, so shared notes stay public.

The official docs (Next.js 16, React, better-auth) match this approach. Two things I left out:
- server-only package: Next.js recommends importing it in lib/auth.ts so the file can never end up in browser code. It isn't installed, so I skipped it; bun add server-only would let me add it.
- /api/notes routes: these don't exist yet. When we build them, they'll need their own check that returns a 401 error rather than a redirect.
```

Approve.

Try this Verification step myself - run `$bun run dev`:

```bash
bun run dev: signed out → /dashboard and /notes/abc redirect to /authenticate; /p/xyz loads. Si
gn up / sign in → lands on /dashboard. Signed in → /notes/abc renders.
```

Before testing the authentication, remember to clear the better-auth access token saved here:

![Pic46](/demo/Screenshot%202026-12-02%20221208.png)

Scenarios - use `test@gmail.com` and `12345678` to login the sign in portal which is run up by a local bun server:

- Signed out → /dashboard and /notes/1 redirect to /authenticate → done
- /p/xyz loads as it's for public notes. → done
- Sign up / sign in → lands on /dashboard. → done
- Signed in → /notes/1 renders. → done

So currently `http://localhost:3000/` which is the landing page looks like this:

![Pic47](/demo/Screenshot%202026-12-02%20222133.png)

`http://localhost:3000/authenticate` looks like this:

![Pic49](/demo/Screenshot%202026-12-02%20222203.png)

`http://localhost:3000/dashboard` looks like this:

![Pic48](/demo/Screenshot%202026-12-02%20221953.png)

`http://localhost:3000/notes/1` looks like this:

![Pic49](/demo/Screenshot%202026-12-02%20222246.png)

`http://localhost:3000/p/1` looks like this:

![Pic50](/demo/Screenshot%202026-12-02%20222328.png)

Next, clear my context window.

Run this prompt in the plan mode:

```bash
Add the following features to our web app:
- header component with title logo ("NextNotes") which links to "/dashboard" (using Next <Link>)
- On @app/dashboard/page.tsx , add "New Note" link that links to the appropriate route
- On the "New Note" route, add a <form> with the title input and rich text content input
- Implment form submission handling + insert data into database

Ensure modern, clean React & Next.js code with accessible JSX and clean, modern Tailwind styling.
```

CC will give me a plan and ask me if I'd like to proceed:

```bash
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Header, "New Note" route, note form + DB insert

 Context

 App has auth + DB schema (lib/db.ts, notes table) but no note creation. Add a global header, a "New Note" entry
 point on the dashboard, a create-note form (title + TipTap rich text), and a server-side handler that inserts
 into notes.

 Files

 New
 - components/SiteHeader.tsx (server) — <header> with <Link href="/dashboard">NextNotes</Link> as logo/title
   inside a <nav aria-label="Main">. Rendered in app/layout.tsx above {children}. Also fix layout metadata title
   (template: "%s · NextNotes", default "NextNotes").
 - lib/notes.ts — Note type + createNote(userId, { title?, contentJson? }) per SPEC §6.2: crypto.randomUUID() id,
   default title "Untitled note", default empty doc {"type":"doc","content":[]}, raw SQL INSERT ... RETURNING *
   via get() from lib/db.ts, row → camelCase mapper (reused later by other repo fns).
 - lib/note-actions.ts ("use server") — createNoteAction(prevState, formData): requireUser() (from lib/auth.ts),
   zod-validate title (trimmed, ≤200, empty → default) and contentJson (string, size-capped, JSON.parse → object
   with type: "doc"), call createNote, revalidatePath("/dashboard"), then redirect( outside any try/catch, as
   \/notes/${id}`). Returns { error, title }state on validation failure (mirrorslib/auth-actions.ts` pattern).
 - components/NoteEditor.tsx (client) — TipTap useEditor with StarterKit.configure({ heading: { levels: [1,2,3]
   }, link: false, underline: false }) (v3 StarterKit already includes code, codeBlock, bulletList,
   horizontalRule; Link/Underline are not in the spec, so they're turned off), immediatelyRender: false,
   editorProps.attributes for aria-labelledby + aria-multiline + classes. Toolbar (role="toolbar", aria-label)
   with buttons per SPEC §9.2, aria-pressed from useEditorState selector. Props: labelId, onChange(json).
 - components/NoteForm.tsx (client) — useActionState(createNoteAction); <form> with labeled title <input
   name="title">, editor label + NoteEditor, hidden <input name="contentJson"> holding stringified editor JSON,
   role="alert" error region, submit button with pending state. Styling reuses tokens from
   components/AuthForm.tsx.
 - app/notes/new/page.tsx — requireUser(), metadata "New note", renders heading + NoteForm. Static new segment
   takes precedence over app/notes/[id].

 Modified
 - app/layout.tsx — render SiteHeader, metadata.
 - app/dashboard/page.tsx — add primary-styled <Link href="/notes/new">New Note</Link> next to Sign out.
 - app/globals.css — minimal .tiptap content styles (h1–h3, ul, code, pre, hr, focus) since
   @tailwindcss/typography isn't installed.

 Notes

 - After create, redirect to /notes/[id] (currently a stub page; editor page is a later step).
 - No new dependencies.

 Verification

 - bun x tsc --noEmit, bun run lint.
 - bun run dev: sign in → header logo links to /dashboard → "New Note" → enter title + formatted content → submit
   → redirected to /notes/<id>; confirm row via bun -e query on data/app.db (SELECT title, content_json FROM
   notes).
 - Submit with empty title → saved as "Untitled note". Visit /notes/new signed out → redirected to /authenticate.
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Claude has written up a plan and is ready to execute. Would you like to proceed?

   1. Yes, and use auto mode
   2. Yes, manually approve edits
 ❯ 3. Also, add a logout button to the header when the user is authenticated.
```

And then prompt:

```bash
Also, add a logout button to the header when the user is authenticated.
```

![Pic51](/demo/Screenshot%202026-12-03%20214916.png)

Then CC will write a new plan:

```bash
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Header, "New Note" route, note form + DB insert

 Context

 App has auth + DB schema (lib/db.ts, notes table) but no note creation. Add a global header, a "New Note" entry
 point on the dashboard, a create-note form (title + TipTap rich text), and a server-side handler that inserts
 into notes.

 Files

 New
 - components/SiteHeader.tsx (async server component): a <header> with <Link href="/dashboard">NextNotes</Link>
   as the logo/title, inside <nav aria-label="Main">. It calls getCurrentUser() from lib/auth.ts, which is cached
   per request. When a user is signed in, the header shows a <form action={signOutAction}> with a "Log out"
   submit button (signOutAction comes from lib/auth-actions.ts). Signed-out visitors see only the logo. Rendered
   in app/layout.tsx above {children}. Also fix layout metadata title (template: "%s · NextNotes", default
   "NextNotes").
 - lib/notes.ts — Note type + createNote(userId, { title?, contentJson? }) per SPEC §6.2: crypto.randomUUID() id,
   default title "Untitled note", default empty doc {"type":"doc","content":[]}, raw SQL INSERT ... RETURNING *
   via get() from lib/db.ts, row → camelCase mapper (reused later by other repo fns).
 - lib/note-actions.ts ("use server") — createNoteAction(prevState, formData): requireUser() (from lib/auth.ts),
   zod-validate title (trimmed, ≤200, empty → default) and contentJson (string, size-capped, JSON.parse → object
   with type: "doc"), call createNote, revalidatePath("/dashboard"), then redirect( outside any try/catch, as
   \/notes/${id}`). Returns { error, title }state on validation failure (mirrorslib/auth-actions.ts` pattern).
 - components/NoteEditor.tsx (client) — TipTap useEditor with StarterKit.configure({ heading: { levels: [1,2,3]
   }, link: false, underline: false }) (v3 StarterKit already includes code, codeBlock, bulletList,
   horizontalRule; Link/Underline are not in the spec, so they're turned off), immediatelyRender: false,
   editorProps.attributes for aria-labelledby + aria-multiline + classes. Toolbar (role="toolbar", aria-label)
   with buttons per SPEC §9.2, aria-pressed from useEditorState selector. Props: labelId, onChange(json).
 - components/NoteForm.tsx (client) — useActionState(createNoteAction); <form> with labeled title <input
   name="title">, editor label + NoteEditor, hidden <input name="contentJson"> holding stringified editor JSON,
   role="alert" error region, submit button with pending state. Styling reuses tokens from
   components/AuthForm.tsx.
 - app/notes/new/page.tsx — requireUser(), metadata "New note", renders heading + NoteForm. Static new segment
   takes precedence over app/notes/[id].

       takes precedence over app/notes/[id].

     Modified
     - app/layout.tsx — render SiteHeader, metadata.
     - app/dashboard/page.tsx — remove its Sign out form, because the header now has one. Add a primary-styled
       <Link href="/notes/new">New Note</Link> in its place.
     - app/globals.css — minimal .tiptap content styles (h1–h3, ul, code, pre, hr, focus) since
       @tailwindcss/typography isn't installed.

     Notes

     - After create, redirect to /notes/[id] (currently a stub page; editor page is a later step).
     - No new dependencies.

     Verification

     - bun x tsc --noEmit, bun run lint.
     - bun run dev: sign in → header logo links to /dashboard → "New Note" → enter title + formatted content →
       submit → redirected to /notes/<id>; confirm row via bun -e query on data/app.db (SELECT title, content_json
       FROM notes).
     - Header shows "Log out" only when signed in, and clicking it goes to /, where the header shows the logo
       only.
     - Submit with empty title → saved as "Untitled note". Visit /notes/new signed out → redirected to
       /authenticate.
```

Then, once I select 'Yes go ahead with auto edits on.', it will then start coding.

Once it finished, it will tell me this:

```bash
● I've built the header, the "New Note" page, the note form and the database insert. Type-check, lint and
  production build all pass. I haven't run the browser flow (sign in → create a note → check the new row).

  New files
  - components/SiteHeader.tsx: the "NextNotes" logo links to /dashboard. A "Log out" button appears only when
    you're signed in.
  - app/notes/new/page.tsx: the New Note page. It requires sign-in and shows the form.
  - components/NoteForm.tsx: the form, with a title input and the rich text editor. It shows a validation error,
    and the button reads "Saving…" while it submits.
  - components/NoteEditor.tsx: the TipTap rich text editor with the toolbar from the spec. Toolbar buttons show
    when their formatting is on.
  - lib/note-actions.ts: handles the submit. It checks you're signed in, validates the title and content with zod,
    saves the note, and opens /notes/<id>.
  - lib/notes.ts: createNote inserts the row into notes with raw SQL. An empty title is saved as "Untitled note".
  - lib/note-defaults.ts: shared defaults kept apart from lib/notes.ts, because that file uses the database and
    the browser can't load it.

  Changed files
  - app/layout.tsx: renders the header and sets page titles to the form "… · NextNotes".
  - app/dashboard/page.tsx: the "Sign out" button is gone because the header now has "Log out". A "New Note" link
    takes its place.
  - app/globals.css: basic styles for editor content (headings, lists, code), since the Tailwind typography plugin
    isn't installed.

  Worth knowing
  - After you create a note, /notes/<id> is still the placeholder page. The note editor page comes in a later
    step.
  - The build warns that BETTER_AUTH_SECRET is too short and too predictable. This was already the case before
    these changes, but it needs fixing before production.
```

Testing it myself.

Go to the landing page:

![Pic52](/demo/Screenshot%202026-12-03%20215405.png)

Click on `NextNotes` logo and it would redirect me to `/dashboard` route but I haven't logged in yet, so quick be redirected to the `/authenticate` route:

![Pic53](/demo/Screenshot%202026-12-03%20215417.png)

Once I log in with `test@gmail.com` and `12345678`, I can see the header now has a `log out` button:

![Pic54](/demo/Screenshot%202026-12-03%20215617.png)

Then I notice that my landing page should be fancier so I prompt it like this:

```bash
Update my landing page.

Layout:
- Full-screen dark background (near black, around #0a0a0a)
- All content centred horizontally, and sitting a little below the vertical middle

Content, top to bottom:
1. Heading: "Welcome to Notes"
   - Very large, bold, white or off-white
   - Clean sans serif font (Inter, Helvetica or system font)
2. Subtitle: "A simple note-taking app with rich text editing and public sharing."
   - Medium size, muted grey (around #a0a0a0)
   - Max width about 600px so it wraps onto two lines
   - Some space between heading and subtitle
3. Two buttons side by side, with a small gap between them:
   - "Log in": solid black fill, white text, no visible border, rounded corners
   - "Sign up": dark grey fill, white text, thin light grey border, rounded corners
   - Both buttons the same height, generous padding, pointer cursor on hover
   - Subtle hover effect (slightly lighter background)

Other requirements:
- Responsive. On mobile, shrink the heading and stack the buttons vertically at full width.
- "Log in" links to /login and "Sign up" links to /signup.
- Use the existing framework, styling approach and components in this project. Do not add new libraries.
```

Then it asked for clarifications which was about none of these routes `/login` or `/signup` exists.

So I told it to reuse the existing ones.

After that input, now the plan becomes:

```bash
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Landing page redesign

 Context

 app/page.tsx is still a placeholder ("Landing page"). Replace it with a dark, centred hero: a heading, a
 subtitle and Log in / Sign up buttons. Per your answer, the buttons link to the existing auth routes, not to
 /login and /signup.

 Change (single file: app/page.tsx)

 - Server component. Use next/link, Tailwind only, no new libraries.
 - Add metadata title "Welcome". The layout's default title still applies elsewhere.
 - Layout: <main> full-screen with min-h-dvh bg-[#0a0a0a] text-neutral-50.
   - A flex column, centred horizontally with items-center text-center px-6.
   - Placed slightly below the vertical middle: justify-center plus pt-[12vh], which pushes the centred content
     down a little.
 - Heading <h1> "Welcome to Notes"
   - Sizes: text-4xl sm:text-6xl md:text-7xl.
   - Style: font-bold tracking-tight text-neutral-50.
   - Font: font-sans, which is mapped to Geist in globals.css. Geist is a clean sans already loaded, so no new
     font.
 - Subtitle <p>
   - Text: "A simple note-taking app with rich text editing and public sharing."
   - Style: mt-6 max-w-[600px] text-lg sm:text-xl text-[#a0a0a0].
 - Buttons are inside <nav aria-label="Get started">.
   - Container: mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row. On mobile they stack at full width; from
     sm up they sit side by side.
   - Shared button classes:
     - inline-flex h-12 items-center justify-center rounded-lg px-8 text-base font-medium text-white
     - cursor-pointer transition-colors
     - focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
   - Log in → /authenticate?mode=signin.
     - Style: bg-black border border-transparent hover:bg-neutral-900.
     - The transparent border keeps both buttons the same height.
   - Sign up → /authenticate?mode=signup.
     - Style: bg-neutral-800 border border-neutral-500 hover:bg-neutral-700.
   - Links use the object form href={{ pathname: "/authenticate", query: { mode } }}, the same as
     app/authenticate/page.tsx.

 Notes

 - The solid black "Log in" fill is nearly the same colour as the #0a0a0a background, as specified. The button
   stays readable by its white text, but you may want a lighter fill later.
 - The global SiteHeader (from app/layout.tsx) still renders above the page. Signed-out visitors see only the
   logo.
```

So the landing page now has a new look:

![Pic55](/demo/Screenshot%202026-12-03%20221236.png)

And click on log in button will come to this screen, `http://localhost:3000/authenticate?mode=signin`:

![Pic56](/demo/Screenshot%202026-12-03%20221423.png)

And click on sign up button will come to this screen, `http://localhost:3000/authenticate?mode=signup`:

![Pic57](/demo/Screenshot%202026-12-03%20221450.png)

Next, check if the New Note screen from dashboard is done - yes, click on the New Note button on the `/dashboard` will lead to:

![Pic58](/demo/Screenshot%202026-12-04%20181916.png)

For the rich text editor, I would like to add a toolbar.

So in plan mode, prompt:

```bash
On the new note (or edit note) page, add a toolbar that exposes the TipTap tools we want in our app (see @SPEC.MD) and makes using them simple.
```

Plan from CC:

```bash
● DocsExplorer(TipTap v3 keyboard shortcuts)
  ⎿  Backgrounded agent (↓ to manage · ctrl+o to expand)

● Updated plan
  ⎿  /plan to preview

● I've written the draft toolbar plan. I'm waiting on the TipTap docs check of the keyboard shortcuts before I
  finalize it.

✻ Waiting for 1 background agent to finish

● Agent "TipTap v3 keyboard shortcuts" finished · 46s

● Updated plan
  ⎿  /plan to preview

──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Easier-to-use editor toolbar

 Context

 components/NoteEditor.tsx already has a basic toolbar, visible in your screenshot of /notes/new. It covers every
 tool in SPEC §9.2: B, I, P, H1–H3, list, inline code, code block and horizontal rule. It is hard to use for a
 few reasons:
 - The labels are cryptic (<>, { }, ―).
 - Nothing shows the keyboard shortcuts.
 - Every button is a separate Tab stop.
 - The toolbar scrolls away on long notes.
 - There's no undo/redo.

 This plan turns it into a reusable, clearer toolbar, ready for the future edit page at /notes/[id].

 Changes

 New components/EditorToolbar.tsx (client): move Toolbar and ToolbarButton out of NoteEditor.tsx and improve
 them.
 - Groups, each a role="group" with an aria-label and divider lines between them:
   - History: Undo, Redo.
   - Text: Bold, Italic, Inline code.
   - Blocks: Normal text, H1, H2, H3.
   - Insert: Bullet list, Code block, Horizontal rule.
 - Clear icons: small inline SVG icons (no new dependency) with aria-hidden. Headings and "Normal text" keep
   their short text labels (H1, H2, H3, ¶).
 - Shortcut hints: each button's tooltip shows its TipTap shortcut, e.g. "Bold (Ctrl+B)". A platform check shows
   ⌘ on Mac. Buttons also get an aria-keyshortcuts attribute.
   - Shortcuts, confirmed in the TipTap v3 docs (Mod is Ctrl, or ⌘ on Mac):

 | Tool         | Shortcut          |
 |--------------|-------------------|
 | Bold         | Mod+B             |
 | Italic       | Mod+I             |
 | Inline code  | Mod+E             |
 | Code block   | Mod+Alt+C         |
 | H1 / H2 / H3 | Mod+Alt+1 / 2 / 3 |
 | Normal text  | Mod+Alt+0         |
 | Bullet list  | Mod+Shift+8       |
 | Undo         | Mod+Z             |
 | Redo         | Mod+Shift+Z       |

   - Horizontal rule has no shortcut, so its button gets no hint.
   - Can-run checks use editor.can().toggleBold() and editor.can().undo(), with no .focus() in the check.
 - Keyboard navigation, following the ARIA toolbar pattern:
   - The whole toolbar is one Tab stop.
   - ←/→ moves between buttons, and Home/End jump to the first and last button.
   - Done with a roving tabIndex and a useRef list, with no effects.
 - Active state: buttons stay highlighted while their formatting is on, as now (aria-pressed via useEditorState).
 - Disabled state: Undo and Redo, plus any command that can't run where the cursor is, are disabled through
   editor.can() read in the same useEditorState selector.
 - Hold the cursor: clicking a button doesn't pull the cursor out of the text (onMouseDown={e =>
   e.preventDefault()}), so the cursor and selection stay where they were.
 - Sticky: the toolbar stays at the top of the screen while you scroll a long note (sticky top-0 z-10, with a
   background colour).

 components/NoteEditor.tsx
 - Import EditorToolbar.
 - Remove overflow-hidden from the wrapper, because it would stop the toolbar staying put on scroll. Use
   rounded-t-md on the toolbar instead.
 - The editor instance stays owned here, so a future edit page can reuse NoteEditor together with initialContent.

 app/globals.css: no change needed.
```

So I said 'Yes, allow auto edits on', and once done, here's the response:

```bash
● I've reworked the toolbar on the New Note page. It lives in a new components/EditorToolbar.tsx, and
  components/NoteEditor.tsx now uses it. Type-check passes, and ESLint passes when run as bun x eslint .. I
  haven't tried the toolbar in a browser, so how it looks and behaves is still unchecked.

  The toolbar has every tool from SPEC.MD, plus undo and redo, which weren't there before. The buttons sit in four
  groups: History (undo, redo), Text style (bold, italic, inline code), Block type (normal text, H1–H3) and
  Insert (bullet list, code block, horizontal rule).

  What makes it easier to use:
  - Clear icons: the cryptic <>, { } and ― labels are now small icons I drew inline, so there's no new library.
    Hovering any button shows its name and keyboard shortcut, e.g. "Bold (Ctrl+B)", with ⌘ on a Mac. I checked the
    shortcuts against the TipTap docs.
  - Button states: a button stays highlighted while its formatting is on. Undo, Redo and any tool that can't apply
    where the cursor is are greyed out.
  - Selection kept: clicking a button no longer takes the cursor out of the text, so your selection stays.
  - Keyboard: Tab reaches the toolbar once, then the arrow keys and Home/End move between buttons.
  - Sticky: the toolbar stays at the top of the screen when you scroll a long note.
  - Reusable: it's a separate component, so the future edit page at /notes/[id] can use it too.

  Lint problem: bun run lint now exits with "bun: unknown error" and no lint output. Calling ESLint through Node
  instead showed that a Windows Application Control policy is blocking the eslint.exe file the script runs. That's
  a machine setting, not a problem in the code. Until it's sorted out, bun x eslint . works.
```

I'm verifying it with its suggestetd verification steps:

```bash
- bun run dev → /notes/new:
       - Each button applies its format and highlights while that format is active.
       - The shortcut tooltips match what the shortcuts really do.
       - Tab lands on the toolbar once, and ←/→/Home/End move between buttons.
       - Undo and Redo are disabled when there is nothing to undo or redo.
       - The toolbar stays visible while scrolling a long note.
       - Submitting still saves the formatted content.
```

Yes, each button is applying its effect on my content:

![Pic59](/demo/Screenshot%202026-12-04%20183156.png)

### On Custom Commands

"Custom Commands" and "Skills" have overlapping purpose. So you can use "Skills" instead of "Custom Commands".

Indeed, for that reason, the "Custom Commands" feature has essentially been merged with "Skills". I.e., it still exists, you still can use it as shown in the next lecture BUT, as I also mention there, you could also use just "Skills".

For that reason, the official Claude Code documentation no longer explicitly explains or mentions "Custom Commands". Hence this lecture, so that you don't wonder where that feature went. It's still there but you may simply just use "Skills" instead.

### Building & Using Custom Commands (Prompt Templates)

I'm going to skip this.

### Using Screenshots For Prompting With Feedback

Prompt this in the plan mode:

```bash
In our app, add the following features:
- display all notes that belong to the logged in user on the "/dashboard" route
- upon clicking on a note, link to the "viewing page"
- on that viewing page, render the note (JSON => custom JSX elements, with proper styling)
```

The plan CC proposed:

```bash
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?

 Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Dashboard note list + note viewing page

 Context

 Notes can be created (/notes/new → createNote → redirect to /notes/[id]), but /dashboard lists nothing and
 /notes/[id] is a stub. Goal: list the logged-in user's notes on /dashboard, link each to /notes/[id], and render
 the stored TipTap JSON there as custom, styled JSX (read-only, no TipTap runtime, no dangerouslySetInnerHTML).

 Pre-step

 Per CLAUDE.md, use DocsExplorer to confirm: TipTap v3 JSONContent type + StarterKit node/mark names; Next.js 16
 notFound() / async params.

 Changes

 1. lib/notes.ts — add repository functions (reuse query/get from lib/db.ts, toNote):
    - getNotesByUser(userId) → NoteSummary[] (id, title, isPublic, updatedAt; no content), WHERE user_id = ?
      ORDER BY updated_at DESC.
    - getNoteById(userId, noteId) → Note | null, WHERE id = ? AND user_id = ?.
 2. lib/format-date.ts (new, small) — parse SQLite YYYY-MM-DD HH:MM:SS (UTC) to Date and format via
    Intl.DateTimeFormat (dateStyle: "medium", timeStyle: "short"). Return ISO string too for <time dateTime>.
 3. components/NoteList.tsx (new, server component, per SPEC §8.3)
    - Props: notes: NoteSummary[].
    - <ul> of cards; each <Link href={/notes/${id}}> with title, <time> "Updated …", and a "Public" badge when
      isPublic.
    - Empty state: "No notes yet" + link to /notes/new.
    - Styling matches existing neutral palette, dark mode, focus-visible outlines.
 4. app/dashboard/page.tsx — after requireUser(), call getNotesByUser(user.id) and render <NoteList> under the
    header.
 5. components/NoteRenderer.tsx (new, server component)
    - Props: contentJson: string. Safely JSON.parse (fallback: "Unable to display this note").
    - Recursive renderNode(node: JSONContent, key) switch on type:
      - doc → fragment; paragraph → <p>; heading (level 1–3, clamped) → <h2>/<h3>/<h4> (page title owns the
        <h1>), styled like current H1/H2/H3 sizes
      - bulletList → <ul list-disc>, orderedList → <ol list-decimal>, listItem → <li>
      - codeBlock → <pre><code>; blockquote; horizontalRule → <hr>; hardBreak → <br>
      - text → wrap by marks: bold→<strong>, italic→<em>, strike→<s>, code→<code>
      - unknown node → render its children (or nothing); unknown mark → ignored
    - Tailwind classes inline per element, mirroring the .tiptap rules in app/globals.css (spacing, code/pre
      colors, dark mode). Text goes through React, so it's escaped (XSS-safe per SPEC §11).
    - import type { JSONContent } from "@tiptap/react" (type-only, no client code pulled in).
 6. app/notes/[id]/page.tsx — replace stub:
    - requireUser() + params; getNoteById(user.id, id) wrapped in React cache so generateMetadata (title = note
      title) and page share one query; notFound() if null.
    - Layout mx-auto max-w-3xl p-6: "← Back to dashboard" link, <article> with <h1> title, updated <time>, public
      badge, then <NoteRenderer> in a card container.

 Out of scope

 Editing, delete, share toggle, /p/[slug] (NoteRenderer will be reusable there later).
```

I the selected yes and allow auto edits:

```bash
● The dashboard now lists the logged-in user's notes, and each one links to /notes/[id], which shows the note
  read-only. Type-check, lint and bun run build all pass. I haven't tried it in the browser yet: signing in,
  clicking through, and checking how it looks in light and dark mode.

  What changed
  - lib/notes.ts: two new queries, both limited to the logged-in user. getNotesByUser returns title, public flag
    and last-updated time, newest first, without the note content. getNoteById returns one full note.
  - lib/format-date.ts (new): formats the database timestamps, which are stored in UTC, as "Dec 6, 2026, 11:18 AM
    UTC".
  - components/NoteList.tsx (new): the list of note cards, each showing title, last-updated time and a "Public"
    badge if shared. With no notes, it shows a message and a link to create the first one.
  - app/dashboard/page.tsx: shows the list.
  - components/NoteRenderer.tsx (new): turns the saved note into styled JSX, covering everything the editor
    toolbar can produce. All text goes through React, so it's escaped and there's no dangerouslySetInnerHTML. If a
    note can't be read it shows an error message, and an empty note says so.
  - app/notes/[id]/page.tsx: replaces the placeholder with a "← Back to dashboard" link, the title, last-updated
    time, the public badge and the rendered note in a card. The browser tab shows the note's title. A note that
    doesn't exist or belongs to someone else returns a 404.

  Headings inside a note are shifted down one level (an H1 in the editor becomes an <h2>) so the note title stays
  the only <h1> on the page. They keep the same sizes as in the editor.

  The build printed a warning that BETTER_AUTH_SECRET looks too weak. Fine for now, but generate a random one
  before deploying.
```

Now a logged in user without a note can see this:

![Pic60](/demo/Screenshot%202026-12-06%20214857.png)

Then, go on to create a new note on `/notes/new`:

![Pic61](/demo/Screenshot%202026-12-06%20215319.png)

Click `create` and it redirects me to `/notes/ff4a2013-a723-4031-ad54-b09995cc3b00`:

![Pic62](/demo/Screenshot%202026-12-06%20215410.png)

The new is created successfully!

Then, click `Back to dashboard` which will redirect user to `/dashboard`:

![Pic63](/demo/Screenshot%202026-12-06%20215610.png)

The note is clickable, and will redirect user to the detail screen of that note.

Next, I can make the notes editable and deletable.

Prompt in the plan mode:

```bash
In our app, make the notes editable and deletable.

When viewing a note (as the creator of it), on that viewing page, there should be "Edit" and "Delete" buttons.

"Edit" should be a link to the edit page where the note gets loaded into the TipTap editor. The title also should be editable.

"Delete" should be a button that opens a confirmation <dialog>. Once confirmed, the note should be removed from the database and the user should be navigated back to the "/dashboard" route.
```

Here's the plan:

```bash
Here is Claude's plan:
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: Edit & delete notes

 Context

 Notes can be created, listed and viewed (/notes/[id]), but not changed or removed. Add owner-only "Edit" (link
 to /notes/[id]/edit, TipTap editor + title prefilled) and "Delete" (confirmation <dialog> → hard delete →
 redirect to /dashboard) on the viewing page.

 Pre-step

 DocsExplorer: TipTap v3 useEditor content option (initial JSON) with immediatelyRender: false; Next 16 server
 actions with .bind() args + redirect/revalidatePath; React 19 useActionState / useFormStatus.

 Changes

 1. lib/notes.ts — add (all WHERE id = ? AND user_id = ?):
    - updateNote(userId, noteId, { title, contentJson }) → UPDATE … SET title, content_json, updated_at =
      datetime('now') … RETURNING * → Note | null.
    - deleteNote(userId, noteId) → DELETE …, returns boolean (row changed).
 2. lib/note-actions.ts — reuse existing noteInputSchema + requireUser:
    - updateNoteAction(noteId, prevState, formData) (bound id): validate; empty title → DEFAULT_NOTE_TITLE;
      updateNote; notFound() if null; revalidatePath("/dashboard") + /notes/${id}; redirect(/notes/${id}).
    - deleteNoteAction(noteId): deleteNote; revalidatePath("/dashboard"); redirect("/dashboard").
    - Validate noteId with z.string().min(1) (actions are public endpoints).
 3. components/NoteEditor.tsx — add optional initialContent?: JSONContent prop passed as content to useEditor.
 4. components/NoteForm.tsx — generalize for create + edit:
    - Props: action (default createNoteAction), initialTitle?, initialContentJson? (default EMPTY_DOC_JSON),
      submitLabel / pending label.
    - Seed contentJson state from initialContentJson; pass parsed JSON to NoteEditor; title
      defaultValue={state.title ?? initialTitle}.
    - Edit mode also shows a "Cancel" link back to /notes/[id].
    - app/notes/new/page.tsx stays unchanged (defaults).
 5. app/notes/[id]/edit/page.tsx (new) — requireUser, getNoteById, notFound(); render <NoteForm
    action={updateNoteAction.bind(null, note.id)} initialTitle initialContentJson submitLabel="Save changes" />.
    Metadata "Edit: {title}". Share the cached lookup pattern from app/notes/[id]/page.tsx (move getOwnNote to
    lib/notes-cache.ts or similar small server helper so both pages use it).
 6. components/DeleteNoteButton.tsx (new, client; per SPEC §8.3)
    - "Delete" button → dialogRef.current.showModal().
    - Native <dialog aria-labelledby aria-describedby>: "Delete this note?" + "This can't be undone." ; "Cancel"
      (<form method="dialog"> closes) and "Delete" submit in a <form action={deleteNoteAction.bind(null, id)}>
      with pending state via useFormStatus.
    - Styled with Tailwind incl. backdrop: variant, red destructive button, dark mode.
 7. app/notes/[id]/page.tsx — add action row in header: "Edit" <Link href=/notes/{id}/edit> + <DeleteNoteButton
    noteId>. Page already only loads notes owned by the user, so buttons are owner-only by construction.
 8. Minor: NoteRenderer.tsx min-h-[1lh] → min-h-lh (Tailwind diagnostic).

 Verification

 - bun x tsc --noEmit, bun run lint, bun run build.
 - Dev: view note → Edit → editor/title prefilled → change & save → view shows changes, dashboard reorders with
   new "Updated" time.
 - Delete → dialog opens (Esc/Cancel closes, nothing deleted) → confirm → lands on /dashboard, note gone; old URL
   404s.
 - Another user's /notes/{id}/edit → 404.
```

So before the change it looks like this:

![Pic64](/demo/Screenshot%202026-12-08%20214739.png)

After the change CC response:

```bash
● The note page now has "Edit" and "Delete" buttons. Type-check, lint and build all pass. I haven't tried it in
  the browser yet, so saving an edit, the delete dialog and the redirect to /dashboard are untested.

  - Edit: links to the new page /notes/[id]/edit. It loads the note's title and content into the existing editor
    form. "Save changes" stores the edit, updates the "Updated" time and returns to the note; "Cancel" goes back
    without saving. An empty title becomes "Untitled note", same as when creating.
  - Delete: opens a native <dialog> asking "Delete this note?" with the note's title. Focus starts on "Cancel",
    and Esc closes it too. Confirming removes the note from the database and sends you to /dashboard.
  - Owner-only: the note and edit pages only load notes that belong to the logged-in user; anyone else gets a 404.
    The save and delete actions on the server check ownership too.

  To do this I reused the "New note" form for editing rather than building a second one; the new-note page looks
  and works the same. I also moved the logged-in user's note lookup into lib/own-note.ts so the note page and the
  edit page share it. The rest of the changes are in lib/notes.ts, lib/note-actions.ts, components/NoteEditor.tsx
  and the new components/DeleteNoteButton.tsx.

  I also changed one Tailwind class in NoteRenderer.tsx (min-h-[1lh] to min-h-lh) to clear the editor warning.
```

And the screen looks like this:

![Pic65](/demo/Screenshot%202026-12-08%20215303.png)

The key thing this section wanted to show me was about passing screenshots into the prompts like by pasting it directly into my prompt.

The picture will be attached as a image. Then I can add a text to describe the problem after the screenshot's image path.

I don't see the same issue as the tutorial, as my edit note page looks fine:

![Pic66](/demo/Screenshot%202026-12-08%20215404.png)

And I can edit it and save correctly:

![Pic67](/demo/Screenshot%202026-12-08%20215515.png)

but from the tutorial's example prompt, I can ask CC to look at the attached screenshot like this:

```bash
[Image #1] (↑ to select)

When editing, the raw JSON content is loaded into the content field - that's wrong. That JSON content should be loaded into the editor via TipTap to be displayed as (and editable as) rich text. See the attached screenshot.
```

Also I tried to create a new note to test the 'delete' button:

![Pic68](/demo/Screenshot%202026-12-08%20215630.png)

![Pic69](/demo/Screenshot%202026-12-08%20215653.png)

![Pic70](/demo/Screenshot%202026-12-08%20215718.png)

Deleted successfully:

![Pic71](/demo/Screenshot%202026-12-08%20215743.png)

### Understanding & Using Hooks

Hooks are actions that react to certain events emitted by CC. For example, whenever CC edits a file, I can enforce certain action to run in reaction to that change.

#### Does hooks still matter?

So hooks are still very much in use in Claude Code. They were not merged into skills like custom commands were. They do a different job.

**Why hooks still matter**

Skills and hooks solve different problems:

- A skill is a set of instructions. Claude reads it and decides when to use it, or I call it with `/name`.
- A hook runs automatically at a fixed point, every time. Claude does not choose whether it runs.

The docs describe this as deterministic control over Claude Code's behavior, ensuring certain actions always happen rather than relying on the LLM to choose to run them. So if something must always happen (format after every edit, block `rm -rf`, run tests before stopping), use a hook. A skill can't promise that.

Back to the course.

For example, `page.tsx` in `starting-project\app\notes\[id]\page.tsx` shows that it's using double quotes:

```tsx
import Link from "next/link";
```

#### Install `OxFormat` formatter using `bun` command

In bun, I can add this `OxFormat` library which is a JavaScript formatter.

```bash
$bun add -D oxfmt
```

![Pic72](/demo/Screenshot%202026-12-11%20212927.png)

Then add scripts to my `package.json` like this:

```json
{
  "name": "claude-code",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "bun run --bun next dev",
    "build": "bun run --bun next build",
    "start": "bun run --bun next start",
    "lint": "eslint",
    "format": "oxfmt" // added!
  },
  ...
}
```

Then, add a configuration file for `oxfmt`:

```bash
$bunx oxfmt --init
```

Note that `bunx` is Bun's version of `npx`. It runs a package's command once.

And also note that `oxfmt --init` creates a `.oxfmtrc.json` config file containing the default settings.

`.oxfmtrc.json` will look like this:

```json
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",
  "ignorePatterns": []
}
```

So I added these two lines like the tutorial to be my formatting schema:

```json
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",
  "ignorePatterns": [],
  "singleQuote": true,  // added!
  "jsxSingleQuote": true // added!
}
```

Now with that `oxfmt` package installed, I can run the format command like the below - which is calling the line of `format` in the `package.json`:

```bash
$bun run format
```

If now I run that command, all my code files up till now will have the new formatting applied.

For example, this `page.tsx` in `starting-project\app\notes\[id]\page.tsx` now has single quotes around its imported libraries:

![Pic73](/demo/Screenshot%202026-12-11%20214123.png)


BUT!!! that means I will need to manually run this formatting command after every change that's implemented by CC, which is too tiring!

So, I can add a hook command to help me with that.

To create a new hook, I can either add a hook using `/hook` in a CC session with an interactive mode, or I can directly add it in the JSON file.

#### What are hook events

For example, `PreToolUse` allows me to execute code whenever CC is about to use a tool. A tool use is like doing web search, etc.

Reference:
- Configuration: Hooks are defined in JSON settings files. Read: https://code.claude.com/docs/en/hooks#configuration
- PreToolUse input e.g. WebFetch (Fetches and processes web content). Read: https://code.claude.com/docs/en/hooks#pretooluse-input 

Back to course below.

In this example, formatting the code files, I should look into `PostToolUse`. Read: https://code.claude.com/docs/en/hooks#posttooluse. Writing or editing a file for CC is a tool call.

In my `settings.local.json` in the `.claude` folder of this project, I can add the below chunk after `sandbox`:

```json
"hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "cd \"$CLAUDE_PROJECT_DIR\" && bun run format 2>/dev/null || true"
          }
        ]
      }
    ]
  }
```

Once that's updated, I need to restart Claude Code.

#### Meaning of each line of the custom hook

The structure, in short:

- "PostToolUse": runs after Claude finishes using a tool.
- "matcher": "Edit|Write": only after the Edit tool or the Write tool.
- "type": "command": runs a shell command.

Details:

- `\"$CLAUDE_PROJECT_DIR\"`: is a variable for CC to dynamically know it needs to find the path of the current project itself.
- `cd "$CLAUDE_PROJECT_DIR"`: Go to the project root folder. This makes sure `bun run format` finds my `package.json`, even if Claude was working in a subfolder. The quotes keep it working if the path has spaces.
- `&&`: Run the next part only if the `cd` worked.
- `bun run format`: Runs the `format` script in my `package.json` e.g. `"format": "oxfmt"`.
- `2>/dev/null`: Hides error messages. `2` is the error output stream, and `/dev/null` throws it away. Normal output is still shown.
- `|| true`: If anything before it fails, run `true` instead. `true` always succeeds, so the whole command always exits with code 0 as we don't want to fail CC just because of some formatting issues.

#### I can see my custom hooks in the Claude Code session

After I've added that custom hook commands in my `settings.local.json`, I restart the CC and then in the new sesion I type `/hooks`.

I should now see the below menu and views.

My views are different from the tutorial as now CC doesn't have a interactive mode to add or edit hooks anymore, I will need to edit the `settings.local.json` or ask CC to do it for me.

![Pic74](/demo/Screenshot%202026-12-11%20215022.png)

![Pic75](/demo/Screenshot%202026-12-11%20215039.png)

![Pic76](/demo/Screenshot%202026-12-11%20215048.png)

#### Add a new feature and observe if my custom hook for the formatting works this time

Prompt this in the plan mode and try to manual edit/approve (I learned this from work that it saves a bit of token and helps me review the code changes easier):

```bash
In our web-app, add the "public sharing" feature.

When adding or editing a note the user (owner) should be able to turn on public sharing. This must generate a unique link that leads to the note.

When other users (including guest users who did not sign in) follow that link they can see the note but of course they can't edit or delete it. If sharing is turned off, the link should not lead anywhere anymore.
```

Here's the plan from CC:

```bash
 Ready to code?
 Here is Claude's plan:

╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Public note sharing

 Context

 Owners need to toggle public sharing when creating/editing a note. Enabling generates an unguessable slug →
 /p/{slug} viewable read-only by anyone (incl. guests). Disabling clears the slug so the old link 404s (SPEC
 §3.3, §6 security: 16+ char slug). DB columns is_public / public_slug already exist in lib/db.ts;
 app/p/[slug]/page.tsx is a stub.

 Changes

 1. lib/notes.ts
    - generatePublicSlug(): crypto.getRandomValues 16 bytes → base64url (~22 chars). No new dep (no nanoid
      installed).
    - createNote accepts isPublic; inserts is_public + slug when true.
    - updateNote accepts isPublic: SQL public_slug = CASE WHEN ? THEN COALESCE(public_slug, ?) ELSE NULL END →
      keeps existing slug while sharing stays on, nulls it on disable (re-enable = new link).
    - getNoteByPublicSlug(slug) per SPEC: WHERE public_slug = ? AND is_public = 1, returns only { title,
      contentJson, updatedAt } (no user/owner data).
 2. lib/note-actions.ts
    - Add isPublic: z.boolean() to noteInputSchema, parsed from checkbox (formData.get('isPublic') === 'on').
    - Pass through in create/update; also revalidatePath('/p/[slug]', 'page') style invalidation for old slug on
      update (or simply rely on dynamic rendering — page reads DB per request).
    - Keep isPublic in NoteFormState so it survives validation errors.
 3. components/ShareToggle.tsx (new, client, per SPEC)
    - Accessible checkbox name='isPublic' ("Share publicly — anyone with the link can view").
    - When note already has a slug and box is checked: show read-only URL input + Copy button
      (navigator.clipboard). Unchecking shows hint "Link will stop working after saving."
    - For new notes: hint "Link is generated after saving."
 4. components/NoteForm.tsx — new props initialIsPublic, publicSlug; render <ShareToggle> above the error/actions
    row.
 5. app/notes/[id]/edit/page.tsx — pass initialIsPublic={note.isPublic} and publicSlug={note.publicSlug}.
 6. app/notes/[id]/page.tsx — when public, show the share URL (link to /p/{slug}) + copy next to the existing
    "Public" badge, so owner can grab it after saving.
 7. app/p/[slug]/page.tsx — server component: validate slug with zod (length/charset), getNoteByPublicSlug,
    notFound() if null; render title, updated date, NoteRenderer. No edit/delete controls, no auth required.
    generateMetadata with title; robots: { index: false }.

 Public URL is built from request host via headers() (or relative path /p/{slug} + window.location.origin in
 client copy button) — no new env var.

 Reuse

 NoteRenderer, formatNoteDate (lib/format-date.ts), get/run helpers (lib/db.ts), existing Tailwind button/input
 classes from NoteForm.

  Verification

    - bun x tsc --noEmit, bun run lint, bun run format.
    - bun run dev: create note with sharing on → note page shows link; open link in private window (signed out) →
      renders read-only, no edit/delete. Edit, turn off → old link 404. Turn on again → new slug, old still 404.
      Editing content while shared keeps same slug.
    - Random invalid slug → 404.
```

Currently a new note's detail page looks like this:

![Pic77](/demo/Screenshot%202026-12-12%20123744.png)

After the code changes, here's the response:

```bash
● Public sharing is in place. Type-check, lint and format all pass. I haven't run the app: you declined the
  dev-server smoke test, so nothing has been tested in a browser yet.

  How it works
  - Toggle: a "Share publicly (read-only)" checkbox now appears in the new-note and edit-note forms.
  - Link: turning it on and saving creates a random 22-character link at /p/{slug}. It's long enough that people
    can't guess it.
  - Editing a shared note keeps the same link.
  - Turning sharing off deletes the link, so the old URL shows "not found". Turning it back on later creates a new
    link.
  - Public page: anyone can open it, including people who aren't signed in. It shows only the title, last-updated
    date and content. There are no edit or delete buttons and no information about the owner, and search engines
```

The screens will look like the below.

The sharing toggle is in the edit page:

![Pic78](/demo/Screenshot%202026-12-12%20133015.png)

When the sharing toggle is on, it should give me a sharing link, `http://localhost:3000/p/gfz8Ax3r8YC9mPFgqBU_DQ`: 

![Pic79](/demo/Screenshot%202026-12-12%20133154.png)

![Pic80](/demo/Screenshot%202026-12-12%20133305.png)

Then, I should be able to paste this sharing url into an anonymous browser tab and then see the note:

![Pic81](/demo/Screenshot%202026-12-12%20133359.png)

![Pic82](/demo/Screenshot%202026-12-12%20133447.png)

Then, I can log in to my notes portal with `test@gmail.com` and `12345678` and edit this note with toggle is off i.e. turn off the public sharing:

![Pic83](/demo/Screenshot%202026-12-12%20133636.png)

![Pic84](/demo/Screenshot%202026-12-12%20133731.png)

![Pic85](/demo/Screenshot%202026-12-12%20133800.png)

Once saved with the toggle off:

![Pic86](/demo/Screenshot%202026-12-12%20133848.png)

The sharing url I was using in the anonymous tab, `http://localhost:3000/p/gfz8Ax3r8YC9mPFgqBU_DQ`, should now give me 404 instead.

So I open another anonymous tab:

![Pic87](/demo/Screenshot%202026-12-12%20134200.png)

##### Side note - Why getPublicNoteUrl is async (Next.js headers())

**One-liner:** The function is async because it waits for Next.js `headers()`, which returns a Promise since Next.js 15.

**Source/context:**
User's code or question snippet:
```typescript
/** Absolute URL of a public note, built from the current request's host. */
export async function getPublicNoteUrl(slug: string): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}/p/${encodeURIComponent(slug)}`;
}
```

**Key points:**
- `headers()` was synchronous in Next.js 14 and earlier, and became async in Next.js 15.
- Using `await` inside a function means the function must be `async` and returns a Promise (here `Promise<string>`).
- Only the `await headers()` line waits. The host and protocol logic after it is instant.
- Callers must also `await` it, so it is usually called from an async Server Component.
- `x-forwarded-*` headers show the visitor's original domain and protocol behind a proxy, but can be faked, so don't use them for security.

##### Side note - Calling an async function: when I need `await`

**One-liner:** Yes, I must `await` `getPublicNoteUrl()` every time, because async functions always return a Promise and not the value itself.

**Source/context:**
User's code or question snippet:
```ts
const publicUrl =
  note.isPublic && note.publicSlug ? await getPublicNoteUrl(note.publicSlug) : null;
```

**Key points:**
- Without `await`, I get `Promise<string>` instead of the URL string, and TypeScript will flag it when passed to a `string` prop.
- Using `await` inside a ternary is fine. The call only runs when the condition is true, so `publicUrl` is `string | null`.
- The function that contains `await` must itself be `async`, for example a Server Component, Server Action or Route Handler.
- `getPublicNoteUrl()` uses `headers()`, so it only works on the server. Pass the result to client components as a prop.
- For many notes, use `Promise.all` or build the base URL once instead of awaiting in a loop.

**Claude's example snippet:**

```ts
const a = getPublicNoteUrl('abc');        // Promise<string>
const b = await getPublicNoteUrl('abc');  // string
```

##### Side note - SQL update with a share link slug (CASE + COALESCE)

**One-liner:** This code saves a note and keeps its share link while sharing stays on, but deletes the link when sharing is turned off so the old link stops working.

**Source/context:**
I was looking at `/lib/notes.ts`:

```ts
export async function updateNote(
  userId: string,
  noteId: string,
  data: { title: string; contentJson: string; isPublic: boolean },
): Promise<Note | null> {
  // Keep the existing slug while sharing stays on; drop it when turned off so the old link dies.
  const row = get<NoteRow>(
    `UPDATE notes
     SET title = ?, content_json = ?,
         is_public = ?,
         public_slug = CASE WHEN ? = 1 THEN COALESCE(public_slug, ?) ELSE NULL END,
         updated_at = datetime('now')
     WHERE id = ? AND user_id = ?
     RETURNING *`,
    [
      data.title,
      data.contentJson,
      data.isPublic ? 1 : 0,
      data.isPublic ? 1 : 0,
      generatePublicSlug(),
      noteId,
      userId,
    ],
  );
  return row ? toNote(row) : null;
}
```

Especially this part:

```ts
public_slug = CASE WHEN ? = 1 THEN COALESCE(public_slug, ?) ELSE NULL END,
```

**Key points:**
- `WHERE id = ? AND user_id = ?` makes sure only the owner can update the note, and `RETURNING *` gives back the updated row in one trip.
- `COALESCE(public_slug, ?)` keeps the existing slug if there is one, otherwise it uses the new random slug.
- `CASE ... ELSE NULL` deletes the slug when sharing is off, so turning sharing on again gives a brand new link.
- `generatePublicSlug()` is called every time `updateNote` runs, whether the slug is needed or not. The decision is "should I use the value that was already made?".

**Claude's example snippet:**
```ts
const params = [
  data.title,
  data.contentJson,
  data.isPublic ? 1 : 0,
  data.isPublic ? 1 : 0,
  generatePublicSlug(),    // runs NOW, returns 'w3n5r6'
  noteId,
  userId,
];
get(sql, params);
// The database sees: COALESCE(public_slug, 'w3n5r6')

export function generatePublicSlug(): string {
  const slug = /* existing code */;
  return slug;
}
```

Back to course content below.

So a new file like `starting-project\components\ShareToggle.tsx` shows that now the imported libraries are in single quotes indeed:

```tsx
'use client';

import { useState } from 'react';
import { CopyLink } from './CopyLink';
```

and the last tool call by CC is `oxfmt`:

![Pic88](/demo/Screenshot%202026-12-12%20134651.png)

### Installing & Using Plugins

Use `/plugin` to open the official marketplace:

![Pic89](/demo/Screenshot%202026-12-14%20220625.png)

The context7 MCP was counted as an installed plugin:

![Pic90](/demo/Screenshot%202026-12-14%20220708.png)

There is a marketplace tab (it's free!) where it could be the official marketplace from Claude Code or my own space or a company internal one:

![Pic91](/demo/Screenshot%202026-12-14%20221716.png)

Simple rule:

- Personal workflows on your own machine: skills (what you already do)
- Something you want to share with a team, reuse across many repos, or that mixes skills with hooks or MCP: plugin
- A ready-made setup someone else maintains: install a plugin

As for this `typescript-lsp` one it gives Claude Code extra capabilities to detect more TypeScript errors.

![Pic92](/demo/Screenshot%202026-12-14%20221903.png)

Then hit `enter` to see more installation options:

![Pic93](/demo/Screenshot%202026-12-14%20222119.png)

I selected `Install for you, in this repo only (local scope)`.

Also, turn on the playwright plugin. I also had `context7` installed and turned on.

### Creating Feedback Loops by Granting Browser Access

Give automated tests or browser access to CC to test its work.

After installing and turning on the plugins like playwright, now I can prompt CC in plan mode like the below so that CC can interactively explore my web app. Note that my app needs to run on port 3000 using `bun run dev`:

```bash
Test the application you built, using the playwright plugin / MCP. Test all main features step by step and ensure they work correctly.

The application dev server is already up and running on port 3000.

Fix all issues you find.
```

The plan:

```bash
────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 Ready to code?
 Here is Claude's plan:

╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 E2E test of note app via Playwright MCP + fix issues

 Context

 The app is built (server actions, not /api/notes routes: lib/note-actions.ts, lib/auth-actions.ts). Need to
 test every main feature in a real browser against the running dev server (http://localhost:3000) and fix
 whatever breaks. Testing writes data (a test user + notes) to data/app.db, so it runs after plan approval.

 Test run (Playwright MCP, step by step)

 Use a throwaway account, e.g. e2e-<timestamp>@example.com / password123. After each step: browser_snapshot +
 browser_console_messages (errors) to check.

 1. Landing /: renders, CTA links to /authenticate.
 2. Route guards (logged out): /dashboard, /notes/new redirect to /authenticate.
 3. Auth validation: invalid email, password < 8 → inline errors; sign-in with unknown user → "Invalid email or
    password."
 4. Sign up → lands on /dashboard, header shows logged-in state. Duplicate sign-up → "already exists" error.
 5. Create note (/notes/new): empty title → "Untitled note"; then one with title + content using every toolbar
    button (bold, italic, H1–H3, paragraph, bullet list, inline code, code block, HR). Redirects to
    /notes/[id]; view renders formatting.
 6. Dashboard list: shows title, updated time, shared badge; links work.
 7. Edit (/notes/[id]/edit): change title + content, save → changes persisted, updatedAt changes; Cancel
    returns without saving.
 8. Share: enable toggle, save → public URL shown, CopyLink works. Open /p/[slug] in logged-out context (new
    tab after sign-out, or cleared cookies) → read-only render, no owner info/no edit nav. Disable sharing →
    /p/[slug] gives 404.
 9. Authorization: second user can't open user 1's /notes/[id] or /edit (404).
 10. Delete: confirm dialog (browser_handle_dialog if native) → removed from dashboard; old URL → 404.
 11. Sign out → /, protected routes redirect again; sign back in works.
 12. Light check of dark mode (browser_emulate_media) and keyboard focus on toolbar.

 Fixing

 - For each failure: read the relevant file (components/*, app/**/page.tsx, lib/*), fix minimally, re-run that
   step.
 - Any third-party API change (TipTap, better-auth, Next) → check docs via DocsExplorer/Context7 first.
 - After fixes: bun run lint and bun x tsc --noEmit.

 Verification

 - Full pass of steps 1–11 with no failures and no console errors.
 - Lint + typecheck clean.
 - Report: concise list of issues found and fixes made. Test user/notes left in DB (mention to user).
```

The plan looked fine, so I let CC start working.

CC is firstime using this plugin so CC will ask for permissions:

![Pic94](/demo/Screenshot%202026-12-15%20213905.png)

And Playwright will open a new browser to work:

![Pic95](/demo/Screenshot%202026-12-15%20213905.png)

Then CC will keep asking for permissions to ask if Playwright can do certain things (coz I turn on the manual mode), and the new browser window will show which step Playwright is on automatically:

![Pic96](/demo/Screenshot%202026-12-15%20214415.png)

![Pic97](/demo/Screenshot%202026-12-15%20214337.png)

This is really important so that CC can check the web app itself and creates a feedback loop for CC to detect and fix and test the issues itself.

For example, it will try to fix the issue:

![Pic98](/demo/Screenshot%202026-12-15%20215031.png)

Once that's fixed, it can continue to test:

![Pic99](/demo/Screenshot%202026-12-15%20215229.png)

For example, test all sorts of note editing:

![Pic100](/demo/Screenshot%202026-12-15%20215212.png)

For example, test the sharing feature:

![Pic101](/demo/Screenshot%202026-12-15%20215220.png)

Note that these tool calls can be quite expensive.

### Providing Feedback via Automated Tests

I can install `vitest` this JavaScript test library at the `/starting-project` level:

```bash
$bun add -D vitest
```

![Pic102](/demo/Screenshot%202026-12-17%20224940.png)

Then prompt CC to add unit tests for me in the plan mode:

```bash
I installed the Vitest library to do unit testing

Set it up appropriately and add unit tests for all the key features of this app. Add mocks as needed and split complex functions up to simplify testing, if needed.
```

Once I got the plan, I also did this as the tutorial:

```bash
Actually, set up a "bun run test" script that uses Vitest – we don't want to use Bun's built-in test runner
```

The new plan:

```bash
● Approved Claude's plan
  ⎿  Plan saved to:
     ~\.claude\plans\i-installed-the-vitest-snappy-starlight-of-ea12455d-132f-4713-8314-4b6974816f5c.md · /plan to
     edit
     Vitest setup and unit tests

     Context

     Vitest 5.1.2 is installed, but there is no config, test script or tests. The goal is a fast bun run test that
     covers the app's key features: auth, notes CRUD, sharing, editor and rendering. It must never touch the real
     data/app.db.

     Starting state

     My edits from before the interruption have been reverted, so nothing below is done yet. vitest is in
     package.json but missing from node_modules, so bun install comes first.

     Dependencies and refactors

     - Add dev dependencies: jsdom, @testing-library/{react,dom,user-event,jest-dom}
     - lib/db.ts: let DATABASE_PATH override the DB path (default unchanged)
     - lib/note-input.ts (new): move the form validation duplicated in the create and update actions into
       parseNoteForm(), plus noteIdSchema
     - lib/note-actions.ts: use parseNoteForm(), with no behaviour change

     Key decisions

     - Vitest is the only test runner; Bun's built-in runner is not used. Tests import from vitest, never bun:test.
       Use bun run test (the script), not bun test (Bun's own runner). CLAUDE.md will say so.
     - Bun is only the runtime that executes Vitest (bun --bun vitest), as with the existing dev and build scripts.
       Plain Node cannot load bun:sqlite. A probe test using bun:sqlite passed under Bun and failed under Node.
       Vitest does not officially document Bun support; if it proves unstable, fall back to mocking lib/db.
     - Real in-memory SQLite, not a mocked DB, so the ownership checks and slug SQL are really tested.
     - Mock only the Next.js boundary: next/navigation, next/cache, next/headers.

     Setup

     - vitest.config.mts: @ alias, DATABASE_PATH=:memory:, a test-only better-auth secret and URL, and two
       projects:
       - server: node environment, **/*.test.ts
       - ui: jsdom environment, **/*.test.tsx
     - test/setup-server.ts: Next.js mocks. redirect and notFound throw recognisable errors, as the real ones do.
     - test/setup-ui.ts: the same mocks plus jest-dom, RTL cleanup, and stubs for DOM APIs jsdom lacks (only if
       needed, e.g. dialog.showModal)
     - package.json scripts, both using Vitest:
       - "test": "bun run --bun vitest run"
       - "test:watch": "bun run --bun vitest"
     - .gitignore: add .vitest/
     - CLAUDE.md: add the test commands

     Tests (next to the source files)

     ┌────────────┬────────────────────────────────┬─────────────────────────────────────────────────────────┐
     │    Area    │              File              │                         Covers                          │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │            │                                │ CRUD, defaults, ordering; another user cannot read,     │
     │ Notes data │ lib/notes.test.ts              │ update or delete; slug created, kept and cleared;       │
     │            │                                │ public lookup exposes no owner data; notes removed with │
     │            │                                │  their user                                             │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │ Validation │ lib/note-input.test.ts         │ Title trim and limit, content size, invalid JSON,       │
     │            │                                │ non-doc content, checkbox                               │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │ Note       │ lib/note-actions.test.ts       │ Auth required, errors keep form values, redirects,      │
     │ actions    │                                │ revalidation, missing or foreign note                   │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │ Auth       │                                │ Real better-auth on the in-memory DB: sign up,          │
     │ actions    │ lib/auth-actions.test.ts       │ duplicate email, wrong password, invalid input, sign    │
     │            │                                │ out, unexpected errors rethrown                         │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │ Auth       │ lib/auth.test.ts               │ getCurrentUser, and requireUser redirect                │
     │ guards     │                                │                                                         │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │ Helpers    │ lib/format-date.test.ts,       │ Date parsing and fallback; host and protocol headers    │
     │            │ lib/public-url.test.ts         │                                                         │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │            │                                │ NoteRenderer (all nodes and marks, malformed or unknown │
     │ Components │ components/*.test.tsx          │  content, HTML shown as text), NoteList, ShareToggle,   │
     │            │                                │ CopyLink, DeleteNoteButton, AuthForm, NoteForm (editor  │
     │            │                                │ mocked), NoteEditor with the toolbar (real TipTap)      │
     ├────────────┼────────────────────────────────┼─────────────────────────────────────────────────────────┤
     │ Public     │ app/p/[slug]/page.test.tsx     │ Valid slug renders; invalid, unknown or unshared slug   │
     │ page       │                                │ gives not found; noindex metadata                       │
     └────────────┴────────────────────────────────┴─────────────────────────────────────────────────────────┘

     Async Server Components are not officially supported by Vitest. The public page is tested by awaiting the
     function and rendering its result. The other pages are thin wrappers and are left to browser tests.

     If a test exposes an app bug, I will report it rather than change the test to hide it.

     Verification

     1. bun run test passes, and passes again on repeat runs
     2. data/app.db is unchanged (compare checksums before and after)
     3. Break the user_id check in lib/notes.ts temporarily and confirm tests fail, then restore it
     4. bun x tsc --noEmit, bun run lint and bun run build pass
     5. Check create, edit, share and delete once in the running app, since note-actions.ts was refactored. This
        uses a throwaway account in the local DB, removed afterwards.

● Approved, so I'm starting with the dependencies and refactors.
```

Result:

```bash
● Vitest is set up: bun run test runs 130 tests in about 3 seconds. 128 pass, and the other 2 are marked as
  expected failures because of an app bug I found.

  Bug (not fixed): if saving a note fails, the "Share publicly" checkbox goes back to its original state. If you
  don't notice and save again, the wrong choice is stored. In a real browser, a note I was unsharing stayed public
  this way. The form blocks titles over 200 characters, so I had to bypass that limit to make a save fail;
  oversized content should trigger it too.

  Setup
  - Scripts: bun run test and bun run test:watch both use Vitest, never bun test. Bun only acts as the runtime,
    because the app needs bun:sqlite.
  - Database: tests use an in-memory SQLite database, and data/app.db is unchanged.
  - Mocks: Next.js's navigation, cache and headers are mocked everywhere. Component and page tests also mock the
    server actions and data functions they call.
  - Change from the plan: I used happy-dom instead of jsdom, which doesn't start under Bun.

  Refactors
  - The validation shared by creating and editing notes is now in lib/note-input.ts.
  - lib/db.ts accepts a DATABASE_PATH override.

  Covered: sign-up, login and logout, notes CRUD and ownership, sharing, validation, the editor and toolbar, note
  rendering, and the public page. The other pages are async Server Components, which Vitest doesn't support, so
  they have no unit tests.

  Checks: type-check, lint and build pass. Removing the ownership checks on purpose made 5 tests fail, as it
  should. Creating, editing, sharing and deleting a note also worked in the browser. Nothing is committed.

  Do you want me to fix the checkbox bug in components/ShareToggle.tsx and turn those 2 expected failures into
  normal tests?

✻ Churned for 38m 28s · done 10:29 PM

※ recap: The goal was setting up Vitest with unit tests for the app's key features; that's done, uncommitted, with 
  128 passing and 2 expected failures from a sharing checkbox bug. Next, tell me whether to fix that bug. (turn off
  recaps in /config)
```

Then I `cd starting-project/` and run `bun run test`. Tests are added and passed:

![Pic103](/demo/Screenshot%202026-12-20%20225239.png)

Seems like CC has tendency to write tests for codes that already exist, so maybe in the future I could consider to let CC write tests first before code implementation.
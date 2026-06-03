# duo-course

A reusable skill package for generating Duolingo-like, self-contained static course apps from a learner topic.

This repository is designed to be consumed by an AI coding agent that supports skill folders with a `SKILL.md` entrypoint and local reference/template files.

## What this repo contains

- `SKILL.md`: Main skill behavior, workflow, safety, and output contract.
- `references/`: Authoring specs for design system, page patterns, components, diagrams, charts, and course data shape.
- `templates/`: HTML/CSS/JS starter templates used when generating course packages.
- `example/`: Example generated course package(s).

## Installation

### Option 1: Clone for development

1. Clone the repository:
   git clone https://github.com/mfajri11/duo-course.git
2. Enter the project:
   cd duo-course

You can now edit `SKILL.md`, `references/`, and `templates/` directly.

### Option 2: Install as a local skill (macOS/Linux)

If your agent loads skills from `~/.agents/skills`, install with a symlink:

1. Clone the repository somewhere on disk.
2. Create the destination folder if needed:
   mkdir -p ~/.agents/skills
3. Link this repo into your skills directory:
   ln -s "$(pwd)" ~/.agents/skills/duo-course

To verify:

- The file `~/.agents/skills/duo-course/SKILL.md` should exist.
- Restart the client/agent host so it reloads skills.

### Option 3: Install by copying files

Use this if symlinks are not supported in your environment:

1. Create target directory:
   mkdir -p ~/.agents/skills/duo-course
2. Copy all repository files into that folder.
3. Restart the client/agent host.

## Usage

1. Ensure the skill is discoverable by your agent runtime.
2. Invoke the skill with a learning topic request (for example, ask for a bite-sized course on a specific subject).
3. The skill should:
   - gather learner context,
   - propose course angles,
   - generate a multi-page static course package.

By default, generated output is expected in:

- `generated-courses/<course-slug>/`

## Development notes

- Keep `SKILL.md` as the canonical workflow and contract.
- Update `references/` when changing UI rules, content structure, or data schema.
- Update `templates/` when changing default generated file scaffolding.
- Keep examples in `example/` aligned with the latest conventions.

## Compatibility

This repository is plain Markdown/HTML/CSS/JS content and has no build step.
Any platform that can host and read local skill files should work.

# AI Collaboration Log

## Tools Used
- ChatGPT (AI-assisted engineering)

## Prompt Examples

### Prompt 1: Build the weather dashboard
**What I asked:**
Create a responsive weather dashboard using vanilla HTML, CSS, and JavaScript that shows current weather, a 5-day forecast, and handles invalid city searches.

**What worked:**
The AI generated a solid app structure with a search form, weather cards, and a responsive layout.

**What I changed:**
I refactored the code to separate utility helpers into a module, added test coverage, and improved error handling.

### Prompt 2: Add README and AI log
**What I asked:**
Generate a project README and AI collaboration log for the repository, including setup, usage, and prompt details.

**What worked:**
The AI provided a clear documentation structure and helped capture the workflow.

**What I changed:**
I adapted the content to match the actual file names, running instructions, and the project’s feature set.

## Bugs Found in AI Code
1. The original code used a static hourly index for humidity and feels-like values, which could display incorrect current metrics. I fixed it by looking up the hourly values using the current weather timestamp.
2. The app was not modular enough for testing, so I refactored reusable helpers into `weather-utils.mjs`.

## Key Learnings
- Good AI prompts help generate a functional project quickly, but verification and targeted refactoring are essential.
- Breaking logic into reusable modules makes testing easier and improves maintainability.
- Always add user-facing error handling for invalid input and API failures.

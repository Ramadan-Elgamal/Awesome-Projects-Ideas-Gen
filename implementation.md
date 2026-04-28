Viewed blueprint.md:3-13

### Chunk 1: Build the Static Hero and Input Form UI
* **Objective:** Create the core landing page layout, hero section, and the static form for capturing user tech stack, skill level, and focus.
* **Files to Touch:** `app/page.tsx`, `components/GeneratorForm.tsx`
* **The Logic:** In `page.tsx`, set up the main layout with a deep canvas background (`#0D0D12`). Add the Hero section with the headline "What do you want to build today?". Create a client component `GeneratorForm.tsx` containing a text input for 'Tech Stack', a select dropdown for 'Skill Level' (Beginner, Intermediate, Advanced), and a text input for 'Focus / Interests'. Style with Tailwind v4 using surface elevations (`#1A1A24`), crisp 4px border radii, and the Cyan accent (`#00F0FF`) for the primary "Generate" button.
* **The Test:** Open `http://localhost:3000` in the browser. You should see the dark-themed page, the hero text, and the correctly styled form. The inputs and button should have visual hover/focus states, though submitting should currently do nothing.

### Chunk 2: Implement the Gemini API Server Action
* **Objective:** Create a secure backend server action to communicate with the Gemini API and enforce a structured JSON response.
* **Files to Touch:** `app/actions/generateIdea.ts`
* **The Logic:** Create an asynchronous Next.js server action `generateIdea(formData: FormData)`. Extract the stack, skill, and focus values. Construct a system prompt instructing Gemini to act as a pragmatic developer mentor and generate a project idea based on those inputs. Enforce the output to be strictly JSON containing `title`, `description`, and `audience`. Initialize the Google Generative AI SDK using your environment variables, send the prompt, parse the JSON string response into a JavaScript object, and return it.
* **The Test:** Temporarily wire the `GeneratorForm` to call this server action with hardcoded mock data on submit. Use `console.log` on the result. Verify in your terminal that a correctly formatted JSON object is returned from the Gemini API.

### Chunk 3: Build the Idea Display UI Component
* **Objective:** Create the component that visually presents the generated AI idea to the user.
* **Files to Touch:** `components/IdeaDisplay.tsx`
* **The Logic:** Create a component that accepts the parsed JSON idea data as props. Display the `title` prominently, followed by the `description` and `audience`. Include a row of monospace tags (using `font-mono`) to display the user's selected tech stack. Add static placeholder buttons for the Action Bar ("Regenerate", "Bookmark", "Export to Markdown"). Style the container with subtle 1px borders (`border-white/10`) and surface elevation to match the design system.
* **The Test:** Render `<IdeaDisplay />` directly in `app/page.tsx` passing mock JSON data. Verify it renders correctly, matches the dark-first aesthetic defined in the blueprint, and that the monospace typography looks accurate.

### Chunk 4: Integrate Form State and Conditional Rendering
* **Objective:** Wire the form submission to the server action, handle the loading state, and conditionally display the generated result.
* **Files to Touch:** `components/GeneratorForm.tsx`, `app/page.tsx`
* **The Logic:** Add React state (e.g., `useState`) to manage `isLoading`, `error`, and `ideaData`. Update the `onSubmit` handler to prevent default behavior and execute the `generateIdea` server action. While awaiting the response, update the submit button to a pulsing/loading state. Upon success, store the result in state. Conditionally render the `IdeaDisplay` component below the form if `ideaData` exists. Implement basic error handling to show a muted slate (`#8A8A93`) error message if the LLM times out.
* **The Test:** Open the browser, fill out the form with real inputs (e.g., "Next.js", "Beginner", "Productivity"), and click "Generate". The button should show a loading indicator, and after a few seconds, the actual AI-generated project idea should successfully render on the screen.
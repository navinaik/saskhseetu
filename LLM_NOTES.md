# LLM Notes

## Example Prompts Used

1. Read the Arbix AI assignment PDF and build the full Django plus React app according to the backend, validation, logging, testing, and frontend requirements.
2. Match the supplied SaakhSetu UI references with a green-and-white agri-fintech SaaS visual style, including sidebar, cards, gauge, forms, tables, analytics, and settings screens.
3. Generate a hero farmer image for an agricultural fintech app: Indian farmer in a white shirt and turban, holding a tablet in a lush field with mountains and open space for text.
4. Generate a serene farming landscape for login and signup screens with terraced fields, farmhouse, tractor, and soft green hills.
5. Create a loan assessment illustration with a green clipboard, calculator, crops, and farm hills for the assessment form side panel.

## Correction After Reviewing Tool Output

The initial frontend dependency install failed because the sandbox could not resolve `registry.npmjs.org`. I reran the same install with explicit network escalation, then verified the frontend with `npm run build`. I also inspected generated images before wiring them into the app to make sure they were not UI screenshots and did not contain logos or text.

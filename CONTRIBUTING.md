# Contributing to Chlorofile

> Developed by [Syed Muhammad Tayyab](https://syed-m-tayyab-portfolio.netlify.app/)

Thanks for wanting to improve Chlorofile! 🌿

## Workflow
1. **Fork** the repo and create a branch: `git checkout -b feat/your-idea`
2. Make your change in `src/`, then run `npm install` and `npm run build`.
3. Test on desktop **and** a phone-sized viewport, and with *reduced motion* turned on.
4. Commit with a clear message, such as `feat: ...` or `fix: ...`.
5. Push and open a **Pull Request** using the template.

## Guidelines
- Three.js is the only runtime library. Please keep it that way.
- Plants, apps and words live in `src/main.js`, the growing 3D plant in `src/plant3d.js`.
- Give a source for any new plant care or pet safety claim in your pull request.
- Never edit the root `index.html` by hand. Run `npm run build` and commit the result.
- Compress images before adding them, and credit the photographer.
- Use LF line endings (enforced by `.gitattributes`).

## Reporting bugs
Open an issue with the **Bug report** template and include your browser, device and steps to reproduce.

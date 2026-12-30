# Experiment 10 — Publish project on GitHub
This experiment is the repository preparation and version-control step.

## Checklist
- [ ] Keep source code in clearly named folders.
- [ ] Add a README with project purpose, installation, and run instructions.
- [ ] Add `.gitignore` to exclude `node_modules`, `.env`, and generated files.
- [ ] Do not upload credentials or private database URLs.

## Commands
```bash
git init
git add .
git commit -m "Add FSD Workshop-I experiments and assignments"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/FSD-Workshop-I.git
git push -u origin main
```
If the remote already exists, use `git remote -v` to check it; do not add it again.

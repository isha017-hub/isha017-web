# FSD Workshop-I — Experiments & Assignments

This repository contains the 12 experiments and 5 assignments for **FSD Workshop-I (25VA351)**.

## Contents
- `Experiments/Experiment-01` to `Experiment-12`: syllabus experiments and value-added experiments.
- `Assignments/Assignment-01` to `Assignment-05`: the five assignment sheets supplied for this work.

## Requirements
- Node.js (LTS recommended) and npm
- MongoDB Community Server locally or a MongoDB Atlas database for MongoDB tasks
- Docker Desktop for Experiment 11 and the Docker part of Experiment 12
- A modern browser for frontend assignments

## Run a Node project
Open the required project folder in the terminal, then run:
```bash
npm install
npm start
```
Read the folder-level README for its port, endpoints, and setup. Projects are intentionally separated so dependencies and data do not conflict.

## MongoDB setup
For projects using MongoDB, copy `.env.example` to `.env` and set `MONGO_URI`. Never commit a real database password or secret to GitHub.

## Notes
- Experiments 7 and 8 include database setup and CRUD scripts.
- Experiment 10 documents how to publish a project with a clean README and `.gitignore`.
- Experiment 12 includes a React + Express + MongoDB student management starter and Docker configuration.
- Assignment 2 is designed to be operated from its web page; its buttons call the Express API using `fetch()`.

## Suggested GitHub upload
Create one GitHub repository named `FSD-Workshop-I`, extract this folder, then push the complete folder contents to the `main` branch.

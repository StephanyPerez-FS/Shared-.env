# node-secrets-shared-file

**Purpose:** Demonstrate using a committed secrets file (e.g., `secrets.json`). This works
but is **insecure** because secrets are copied to the repo and its history.

## Run
```bash
npm install
npm start
# open http://127.0.0.1:3000
```

## Notes
- This may trigger GitHub secret scanning or warnings when pushed.
- Use only for the assignment demonstration.

# BranchUp / PATHFLOW — sanitized portfolio snapshot

This public repository is a sanitized portfolio snapshot of BranchUp and PATHFLOW. It does not grant redistribution rights to the original organization repositories or presentation assets. Reuse still requires an independent check of team permission, licensing, personal information, and third-party materials.

## Sanitization policy

Excluded or blocked extreme-risk material includes env/secret files, credentials, model weights/checkpoints, datasets/data folders, medical/private documents, vector DB/FAISS/Chroma artifacts, generated dependency/build folders, large binary archives/media, private keys/certificates, and private production host/IP literals.

## Project-specific redactions

- branchup/.git/ removed
- branchup/.env.production removed
- branchup/dummy-windows-demo/src/data/ removed
- branchup private production host/IP fallback redacted to localhost
- pathflow/.git/ removed

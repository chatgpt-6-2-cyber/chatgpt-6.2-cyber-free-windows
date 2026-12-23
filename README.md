# ChatGPT 6.2 Cyber Free Desktop — Win10/11 Security Audit Workspace

<img width="1280" height="720" alt="images1" src="https://github.com/user-attachments/assets/d1772d3a-2960-40e1-a216-72dd0ce124c4" />

A dedicated **TypeScript** desktop workspace and streaming client designed for authorized defensive workflows on **OpenAI GPT-6.2 Cyber** — focused on binary auditing, firmware triage, root-cause remediation, and reproducible patch verification on Windows x64.

<img width="1248" height="832" alt="images2" src="https://github.com/user-attachments/assets/56d1f502-c1a4-4493-b1bc-dc7accfe4957" />


## Authorized Binary Auditing and Patch Verification Workflows

Built around the GPT-6.2 security-focused reasoning tier, this desktop companion keeps review prompts, SBOM snapshots, and remediation diffs structured across local project folders.

- **Binary & Firmware Review**: Track disassembly notes, symbol inventories, and dependency CVEs even when upstream source archives are unavailable.
- **Remediation Diff Guard**: Generate minimal defensive patches paired with regression checklist notes and severity classifications.
- **Reasoning Budget Selector**: Toggle `medium`, `high`, and `extra-high` analysis depths per audit session.
- **Compliance Scoping**: Every workspace manifest declares authorized scope boundaries and target artifact hashes before dispatching requests.

<img width="1024" height="1024" alt="images3" src="https://github.com/user-attachments/assets/696e1fb4-f33e-47e9-8997-e2d5ecd080a6" />

## TypeScript Scope Validator and Audit Request Builder

The bundled TypeScript module (`files/src/`) enforces explicit scope declarations, validates target binary metadata, and formats streaming API requests strictly for defensive security reviews.

<img width="1280" height="720" alt="images4" src="https://github.com/user-attachments/assets/53ef4a9c-4b3a-4b7d-ad35-d9abd928e901" />

### Quick Start

```bash
npm install
npm run check
node dist/cli.js --profile firmware-audit --severity high
```

### Audit Profiles

| Profile ID | Target Artifact | Reasoning Effort | Max Output |
| :--- | :--- | :--- | :--- |
| `firmware-audit` | Embedded images & bootloaders | `extra-high` | 65,536 tokens |
| `binary-triage` | Compiled x64 PE / ELF libraries | `high` | 49,152 tokens |
| `patch-verify` | Unified diff & CVE regression check | `high` | 32,768 tokens |
| `sbom-review` | Dependency manifests & licenses | `medium` | 32,768 tokens |

### License

MIT License.
<img width="1280" height="720" alt="images5" src="https://github.com/user-attachments/assets/accfbb97-429c-4a7c-925c-abbec0341f60" />

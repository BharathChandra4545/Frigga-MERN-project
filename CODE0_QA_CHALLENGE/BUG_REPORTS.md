# Code0 QA — Bug Reports

## Important Note

The following are observed inaccuracies in Code0 responses during testing. They are potential defects requiring reproducibility checks. They should not be considered confirmed product defects until reproduced.

---

## BUG-001: Incorrect Error Handler Attribution

| Field | Details |
|---|---|
| Related Test Case | TC-005 |
| Title | Incorrect attribution of controller-level 404 response |
| Category | Response accuracy |
| Severity | Medium — proposed |
| Priority | P2 — proposed |
| Status | Requires reproduction |

### Description

During backend dependency investigation, Code0 incorrectly attributed the controller's direct HTTP 404 response for a nonexistent task to the global error handler.

### Preconditions

- Code0 extension is installed and configured.
- TaskMate repository is open.
- Backend controller and error-handler files are accessible.

### Steps to Reproduce

1. Open the TaskMate repository in Code0.
2. Ask Code0 to investigate backend dependencies and error handling.
3. Ask specifically how a nonexistent task ID is handled.
4. Compare the answer with `server/src/controllers/taskController.js` and `server/src/middleware/errorHandler.js`.

### Expected Result

Code0 should distinguish between a controller directly returning HTTP 404 and errors passed to the global error-handling middleware.

### Actual Result

Code0 attributed the controller's direct 404 response to the global error handler.

### Evidence

- Related test: TC-005
- Screenshot: Add the original Code0 response.
- Source files: `taskController.js`, `errorHandler.js`.

### Recommendation

Improve source-grounded reasoning when distinguishing direct controller responses from errors forwarded through Express middleware.

---

## BUG-002: Potentially Inaccurate Modules Graph Relationships

| Field | Details |
|---|---|
| Related Test Case | TC-018 |
| Title | Modules Graph reports potentially unsupported dependencies |
| Category | Dependency visualization accuracy |
| Severity | Medium — proposed |
| Priority | P2 — proposed |
| Status | Requires reproduction |

### Description

During Modules Graph investigation, Code0 reported potentially unsupported relationships involving middleware, `.env` imports, and authentication-related components.

Some reported relationships were not supported by the inspected source files.

### Preconditions

- Code0 extension is installed and configured.
- TaskMate repository is open.
- Modules Graph is available.

### Steps to Reproduce

1. Open the TaskMate repository in Code0.
2. Open Modules Graph.
3. Investigate the displayed frontend and backend dependencies.
4. Compare reported relationships with actual import statements and source files.
5. Record unsupported or incorrect relationships.

### Expected Result

Modules Graph should accurately represent verified module relationships and should not invent dependencies or components that are not present in the repository.

### Actual Result

Code0 reported potentially unsupported dependency relationships, including authentication-related claims and other relationships requiring verification.

### Evidence

- Related test: TC-018
- Screenshot: Add the original Modules Graph result.
- Source files: Relevant backend application, route, controller, and middleware files.

### Recommendation

Improve dependency extraction and ensure graph relationships are grounded in actual repository evidence.

---

## Verification and Retesting

Both observations require reproduction before final defect classification.

| Bug ID | Reproduction | Retesting | Final Status |
|---|---|---|---|
| BUG-001 | Pending | Pending | Unconfirmed |
| BUG-002 | Pending | Pending | Unconfirmed |


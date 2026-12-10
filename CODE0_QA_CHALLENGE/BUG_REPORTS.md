# Code0 QA – Bug Reports

## 1. Environment Details

| Field | Details |
|---|---|
| Product | Code0 AI IDE Extension |
| Code0 Version | 2.3.0 |
| IDE | Visual Studio Code 1.114.9 |
| Operating System | Windows 11 (64-bit) |
| Repository | TaskMate MERN |
| Repository Branch | main |

## 2. Important Note

The following are observed inaccuracies in Code0 responses during testing. They are potential defects requiring reproducibility checks.

They should not be considered confirmed product defects until reproduced and verified.

---

## BUG-001: Incorrect Error Handler Attribution

| Field | Details |
|---|---|
| Bug ID | BUG-001 |
| Related Test Case | TC-005 |
| Title | Incorrect attribution of controller-level 404 response |
| Category | Response Accuracy |
| Severity | Medium – Proposed |
| Priority | P2 – Proposed |
| Status | Requires Reproduction |

### Description

During backend dependency investigation, Code0 incorrectly attributed the controller's direct HTTP 404 response for a nonexistent task to the global error handler.

### Preconditions

- Code0 extension is installed and configured.
- TaskMate MERN repository is open in VS Code.
- Backend controller and error-handler files are accessible.

### Steps to Reproduce

1. Open the TaskMate MERN repository in Code0.
2. Ask Code0 to investigate backend dependencies and error handling.
3. Ask specifically how a nonexistent task ID is handled.
4. Compare the answer with `server/src/controllers/taskController.js`.
5. Compare the answer with `server/src/middleware/errorHandler.js`.

### Expected Result

Code0 should distinguish between a controller directly returning HTTP 404 and errors passed to the global error-handling middleware.

### Actual Result

Code0 attributed the controller's direct 404 response to the global error handler.

### Evidence

- Test case: `TC-005`
- Screenshot: `evidence/TC-005/TC-005-error-handler-attribution.png`
- Source file: `server/src/controllers/taskController.js`
- Source file: `server/src/middleware/errorHandler.js`

### Recommendation

Improve source-grounded reasoning when distinguishing direct controller responses from errors forwarded through Express middleware.

---

## BUG-002: Potentially Inaccurate Modules Graph Relationships

| Field | Details |
|---|---|
| Bug ID | BUG-002 |
| Related Test Case | TC-018 |
| Title | Modules Graph reports potentially unsupported dependencies |
| Category | Dependency Visualization Accuracy |
| Severity | Medium – Proposed |
| Priority | P2 – Proposed |
| Status | Requires Reproduction |

### Description

During Modules Graph investigation, Code0 reported potentially unsupported relationships involving middleware, `.env` imports, and authentication-related components.

Some reported relationships were not supported by the inspected source files and require further verification.

### Preconditions

- Code0 extension is installed and configured.
- TaskMate MERN repository is open in VS Code.
- Modules Graph is available.

### Steps to Reproduce

1. Open the TaskMate MERN repository in Code0.
2. Open Modules Graph.
3. Investigate the displayed frontend and backend dependencies.
4. Ask Code0 to explain the displayed module relationships.
5. Compare reported relationships with actual import statements and source files.
6. Record unsupported or incorrect relationships.

### Expected Result

Modules Graph should accurately represent verified module relationships and should not invent dependencies or components that are not present in the repository.

### Actual Result

Code0 reported potentially unsupported dependency relationships, including authentication-related claims and other relationships requiring verification.

### Evidence

- Test case: `TC-018`
- Screenshot: `evidence/TC-018/TC-018-modules-graph.png`
- Related source files: Backend application, route, controller, and middleware files.

### Recommendation

Improve dependency extraction and ensure graph relationships are grounded in actual repository evidence.

---

## 3. Verification and Retesting

Both observations require reproduction before final defect classification.

| Bug ID | Reproduction Status | Retesting Status | Final Classification |
|---|---|---|---|
| BUG-001 | Pending | Pending | Unconfirmed |
| BUG-002 | Pending | Pending | Unconfirmed |

## 4. Conclusion

Two potential response-accuracy and dependency-visualization issues were identified during the 25-test execution.

Both observations have supporting screenshots and related test cases.

Further reproduction and regression testing are required before confirming whether these observations represent product defects.

No fix or resolution is claimed at this stage.

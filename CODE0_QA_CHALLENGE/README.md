# Code0 — Software Test Engineer Intern QA Challenge

## 1. Project Overview

This repository contains my Software Test Engineer Intern challenge work for **Code0**, an AI-native engineering workspace developed by Frigga Cloud.

The objective was to evaluate Code0's ability to understand a software repository, investigate source code, trace dependencies, answer technical questions, and handle incomplete or ambiguous information.

## 2. Application Tested

| Item | Details |
|---|---|
| Product | Code0 / CodeZero AI IDE |
| Extension version | 2.3.0 |
| IDE | Visual Studio Code |
| Operating System | Windows 11 64-bit |
| Repository | TaskMate MERN |
| Repository URL | https://github.com/BharathChandra4545/Frigga-MERN-project |

## 3. Testing Scope

The testing activities covered:

- Installation and configuration exploration.
- Repository structure analysis.
- File and function investigation.
- Cross-file workflow tracing.
- API, route, controller, and model investigation.
- Dependency and graph visualization.
- Git Tree navigation.
- Repeated-question consistency.
- Missing-file and hallucination handling.
- Ambiguous-question handling.
- Error recovery and evidence reporting.

## 4. Test Results

A total of 25 test cases were executed.

| Result | Count |
|---|---:|
| Pass | 22 |
| Fail | 2 |
| Pass with observations | 1 |
| Total | 25 |

Strict pass rate: **88%**

See [QA Test Execution Summary](QA_TEST_EXECUTION_SUMMARY.md) for individual results.

## 5. Observed Issues

Two response-accuracy issues were identified:

1. TC-005: Incorrect attribution of a controller-level 404 response to the global error handler.
2. TC-018: Potentially unsupported dependency relationships in Modules Graph.

These observations require reproducibility checks before they can be classified as confirmed product defects.

See [Bug Reports](BUG_REPORTS.md) for details.

## 6. Project Structure

```text
CODE0_QA_CHALLENGE/
│
├── README.md
├── CODE0_QA_TEST_PLAN.md
├── QA_TEST_EXECUTION_SUMMARY.md
├── BUG_REPORTS.md
│
└── evidence/
    ├── TC-005/
    ├── TC-018/
    ├── TC-019/
    ├── TC-020/
    └── TC-025/
```

## 7. Evidence

Screenshots should be organized by test case ID in the `evidence/` directory.

Evidence should include relevant Code0 responses, graph visualizations, repository navigation, and observed inaccuracies.

## 8. Current Testing Limitations

- The results reflect the recorded Code0 interactions.
- The two observed inaccuracies have not yet been confirmed through repeat reproduction.
- Runtime application behavior was not independently verified by every source-code investigation.
- Regression testing and final evidence collection remain outstanding.

## 9. Conclusion

Code0 demonstrated useful capabilities for repository exploration, source-code investigation, cross-file reasoning, and evidence-based technical explanations.

The testing also identified areas requiring further verification, particularly error-handler attribution and dependency graph accuracy.

This QA exercise provided an assessment of Code0's strengths, limitations, and opportunities for improvement from a developer's perspective.

---

**Prepared as part of the Frigga Cloud Software Test Engineer Intern challenge.**
# AI-Assisted Workflow Comparison

## Introduction

I used GitHub Copilot to build a Settings Form in two different ways. The purpose was to understand how prompt quality affects AI-generated code.

## Round 1 – Vague Prompt

In the first round, I gave Copilot a simple prompt to create a Settings Form using HTML, CSS and JavaScript.

The form included Name, Email, a notification checkbox and a Save button. I tested the form by submitting empty fields and valid details. Basic browser validation worked successfully.

## Round 2 – Precise Prompt

In the second round, I gave Copilot detailed requirements. I asked it to include required-field validation, email validation, clear error messages, accessibility and responsive design.

I also asked Copilot to create validation tests and run them. Four validation tests passed successfully.

## Comparison

The first prompt was simple and quick, but it provided fewer instructions. The second prompt gave Copilot a clearer understanding of the expected result.

The second implementation included additional validation, error handling and a separate test file. This made it easier to verify the form's behaviour.

## Correctness and Edge Cases

I checked empty fields, whitespace-only values, invalid email addresses and valid inputs. The second implementation included tests for these cases.

## Accessibility

I reviewed the use of labels, error messages and keyboard-friendly controls to make the form easier to use.

## AI Review and Mistakes

I reviewed the generated files and checked whether the implementation matched the requirements. I also verified that the tests passed and checked the code for formatting issues.

## Conclusion

I learned that detailed prompts help produce more complete results. AI-generated code should always be reviewed and tested before using it.
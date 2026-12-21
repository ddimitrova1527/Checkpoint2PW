# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**

## Flaky banner check after login

The "banner is visible" assertion intermittently failed after login.
A `waitForTimeout(500)` was masking it.

**Root cause (why it failed):**
The test didn't wait for login to complete. The banner renders only
after the login response and navigation finish, so the assertion raced the app.
A fixed sleep only hides the race.

**Fix (what I changed and why this is the right fix):**
Synchronize on the real event (navigation to /dashboard, or the login API
response), started before the click so it can't be missed, then assert the banner.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**
Running only the "Submitted" test failed with `locator.fill: value: expected
string, got undefined` for the search value.

**Root cause (why it failed):**
The test read 'createdTitle', a module-global variable populated by the first
test. Playwright can run tests in separate workers, so the second test did not
have the first test's value. It could pass only when both tests happened to
run in the same worker.

**Fix (what I changed and why this is the right fix):**
The second test now creates its own unique request before searching for it.
This removes shared mutable state and makes the test independently runnable
without relying on test order or worker reuse.

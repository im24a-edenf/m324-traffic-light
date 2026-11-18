# Traffic Light – M324 Setup Jenkins 02

Node.js sample app for the Jenkins commit pipeline (LU04b / LU04c).

## Run

```
npm install
node app.js red      # DON'T WALK!
node app.js orange   # ATTENTION!
node app.js green    # WALK!
node app.js          # OUT OF ORDER
```

## Test

```
npm test
```

6 unit tests (red, orange, green, no color, unknown color, case sensitivity).

## Files

| File | Exercise |
|---|---|
| `app.js`, `trafficlight.js`, `trafficlight.test.js` | Ex 1 – app + 3 extra tests |
| `pipeline-ex04.groovy` | Ex 2–4 – pipeline script to paste into Jenkins (checkout, install, test) |
| `Jenkinsfile1` | Ex 5 – same pipeline as SCM file (no checkout stage needed) |

## Jenkins steps (Ex 2–5)

**Ex 2 – Node plugin**
1. Manage Jenkins → Plugins → Available → install **NodeJS**.
2. Manage Jenkins → Tools → NodeJS installations → Add: name `nodejs`, install automatically (current LTS).
3. New Item → Pipeline `node-test`, script:
   ```groovy
   pipeline {
       agent any
       tools { nodejs 'nodejs' }
       stages { stage('Node') { steps { sh 'node -v'; sh 'npm -v' } } }
   }
   ```
4. Build Now → console shows the Node/npm versions.

**Ex 3 – Checkout pipeline**
1. Push this folder to a public GitHub repo (`node_modules` and `package-lock.json` are ignored).
2. New Item → Pipeline `checkout`, script with only the `Checkout` stage from `pipeline-ex04.groovy` → Build.

**Ex 4 – Development-cycle pipeline**
1. Extend the pipeline with the `Install` and `Test` stages (= `pipeline-ex04.groovy`) → Build → all stages green, 6 tests passed.

**Ex 5 – Pipeline in a code file**
1. `Jenkinsfile1` is in the repo.
2. New Item → Pipeline `scm-pipeline` → Definition: *Pipeline script from SCM* → SCM: Git → repo URL → branch `*/main` → Script Path: `Jenkinsfile1`.
3. Build Now → Jenkins checks out the repo, reads `Jenkinsfile1`, runs Install + Test.

## Troubleshooting

- `npm: not found` → NodeJS tool is not configured, or the name in `tools { nodejs '...' }` does not match the name in Tools.
- `couldn't find remote ref refs/heads/main` → the repo uses `master`; change the branch.
- `jest: not found` → `npm install` stage did not run, or it failed before the test stage.

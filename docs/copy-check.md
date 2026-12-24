# Copy check

A GitHub robot looks for copies of AdShield every day and opens an [issue](https://github.com/vensemble/adshield/issues?q=label%3Apossible-copy) when it finds one.

## How it works

1. **Search.** It takes:
   - all public repositories with "adshield" in their name, and all forks of this one
   - repositories that were changed in the last day and a half and have "ad" or "ads" in their name, mention an ad blocker, or are browser extensions, whatever their name is. A new copy is among them on the day it is uploaded
   - repositories in which the code search of GitHub finds function names of AdShield
2. **Compare.** It reads their JavaScript, TypeScript, CSS and HTML and measures how much of the code of AdShield is found there. The code is only read in memory, never saved or run.
3. **Report.** From **90%** on, it opens one issue with the label `possible-copy` and assigns it to the owner of this repository. Everything from 20% on is listed in the summary of each run.

The percentage is the share of **our** code found in the other repository, so extra files do not hide a copy. Comments, spaces, quotes and punctuation do not count. All releases are compared, so copies of old versions are found as well. Filter lists and data made from them are left out, because many projects use the same ones.

## What to do with an issue

A copy is not a violation by itself: the license allows it under the conditions in [NOTICE.md](../NOTICE.md) and [TRADEMARKS.md](../TRADEMARKS.md). The issue shows what the robot could check:

| In the issue | What to look for |
|---|---|
| GPL license text kept | The license has to stay in every copy |
| Link to this project kept | NOTICE.md asks for it |
| Uses the name AdShield in its manifest | A modified version needs a name of its own |

Look at the repository yourself before you write to its author. Issues are public, so keep the tone friendly. Close the issue when it is settled: the same repository is not reported again.

## Run it yourself

- On GitHub: **Actions → Copy check → Run workflow**. To look further back, enter more days: this takes longer
- On your computer: `python tests/copy_check.py`. It only prints the report and needs nothing but Python. Old releases are compared only in a git clone

The limit is `THRESHOLD` in [copy-check.yml](../.github/workflows/copy-check.yml).

## What it cannot find

- copies that do not look like an ad blocker or an extension: nothing about it in the name, description, topics or language
- forks of other projects into which our code was copied
- private repositories, other hosting sites and extension stores
- code that was minified or had most of its names changed
- copies that exist only as a zip file, or outside of the default branch

GitHub pauses scheduled runs after 60 days without activity in a repository. The Actions tab then shows a button that turns them on again.

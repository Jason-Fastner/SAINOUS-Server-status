#!/bin/bash
set -e

# Generate categories and systems in config
mkdir -p config/_default
cat << 'CONFIG' > config/_default/params.toml
categories = [
  { name = "Category 1" },
  { name = "Category 2" },
  { name = "Category 3" },
  { name = "Category 4" },
  { name = "Category 5" },
  { name = "Category 6" },
  { name = "Category 7" },
  { name = "Category 8" },
  { name = "Category 9" },
  { name = "Category 10" }
]

[[systems]]
name = "System 1"
category = "Category 1"
[[systems]]
name = "System 2"
category = "Category 1"
[[systems]]
name = "System 3"
category = "Category 2"
[[systems]]
name = "System 4"
category = "Category 2"
[[systems]]
name = "System 5"
category = "Category 3"
[[systems]]
name = "System 6"
category = "Category 3"
[[systems]]
name = "System 7"
category = "Category 4"
[[systems]]
name = "System 8"
category = "Category 4"
[[systems]]
name = "System 9"
category = "Category 5"
[[systems]]
name = "System 10"
category = "Category 5"
CONFIG

mkdir -p content/issue
# Generate 1000 issues
for i in {1..2000}; do
  cat << ISSUE > content/issue/issue-$i.md
---
title: Issue $i
date: 2023-10-01T12:00:00Z
resolved: false
severity: "notice"
affected:
  - "System $(( (i % 10) + 1 ))"
section: "issue"
---
Issue $i description
ISSUE
done

# Run hugo and time it
echo "Running baseline benchmark..."
time hugo --quiet

# Clean up
rm -rf content/issue/
rm -rf config/_default/
rm -rf public/

# Comment Anti-Patterns to Eliminate

1. **Dead Code Blocks**:
   ```typescript
   // const oldPrice = calculateOldPrice();
   // if (oldPrice > 100) return false;
   ```
   *Action*: Delete entirely. Git history preserves past code.
2. **Redundant Paraphrasing**:
   ```typescript
   // set name to user name
   this.name = user.name;
   ```
   *Action*: Delete.
3. **Cryptic TODOs without tickets**:
   ```typescript
   // TODO: fix this later
   ```
   *Action*: Convert to actionable description or remove.

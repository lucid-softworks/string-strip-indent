# `@lucid-softworks/string-strip-indent`

Remove common indentation from multiline text.

```ts
import { stripIndent } from "@lucid-softworks/string-strip-indent";

stripIndent("  first\n    nested"); // "first\n  nested"
```

See the exported types and tests for exact edge-case behavior.

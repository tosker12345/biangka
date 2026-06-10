
import { serviceDictionary } from "akanjs/dictionary";

import type { DslkfjewlkrewrEndpoint } from "./dslkfjewlkrewr.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<DslkfjewlkrewrEndpoint>((fn) => ({}))
  .translate({});

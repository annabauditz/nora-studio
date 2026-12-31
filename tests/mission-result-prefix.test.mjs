import assert from "node:assert/strict";
import { validResultPrefix } from "./mission-result-prefix.mjs";
const cases = [[null,2,[]],[["a","b"],2,["a","b"]],[["a"," ","c"],3,["a"]],[[null,"b"],2,[]],[["a",{}],2,["a"]],[["a","b","c"],2,["a","b"]],[["a"],0,[]],[["a",42],2,["a"]]];
for (const [v,n,e] of cases) assert.deepEqual(validResultPrefix(v,n),e);
console.log("8/8 passed");

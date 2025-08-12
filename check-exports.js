import * as sdk from "@hyperlane-xyz/sdk";
console.log("Protocol-related exports:");
console.log(
  Object.keys(sdk).filter((k) => k.toLowerCase().includes("protocol"))
);
console.log("\nAll exports:");
console.log(Object.keys(sdk));

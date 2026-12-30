/** Wallet of Satoshi's Zap signer pubkey. Its LNURL server silently ignores `a` tags with extra ":" or kinds outside 30000-39999. */
export const WOS_NOSTR_PUBKEY = "be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479";

/**
 * The keys that widely used wallet services sign Zap receipts with, one for all of their users.
 * Each is the `nostrPubkey` that the service's Lightning addresses answered with in December 2026.
 */
export const KNOWN_WALLET_SIGNERS: ReadonlySet<string> = new Set([
  WOS_NOSTR_PUBKEY,
  "79f00d3f5a19ec806189fcab03c1be4ff81d18ee4f653c88fac41fe03570f432", // getalby.com
  "f81611363554b64306467234d7396ec88455707633f54738f6c4683535098cd3", // primal.net
  "f819a63879ab06d51eafe069a0417f49ef58b374254011ad7b5cadc1159fa63d", // coinos.io
  "8fe53b37518e3dbe9bab26d912292001d8b882de9456b7b08b615f912dc8bf4a", // blink.sv
  "8b7cd4981e30ed2dd6b5ef1f816763453b282b3e44f41ef2a3da77ff5ef8d141", // strike.me
  "abd32a8bc530142cc04a23f9c07239dbbc6664f4f7eeceb8092c0e3530f94e9d", // zeuspay.com
  "beeb48407a6f087ea8f76dc384a5d88c67ced9bd9fb0cdba90930210df3d92e7", // minibits.cash
  "00e43ba66facdb5bd6abe821b049af419f7762090a6c575fa3ef3513da5850ee", // wallet.yakihonne.com
  "8576fd19bfe693cba6f0aee33b8427334306846ec61b65e2d617209e1c021046", // npub.cash
  "6538925ebfb661f418d8c7d074bee2e8afd778701dd89070c2da936d571e55c3", // fountain.fm
]);

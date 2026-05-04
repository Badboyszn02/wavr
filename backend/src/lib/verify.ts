import { secp256k1 } from "@noble/curves/secp256k1";
import { keccak_256 } from "@noble/hashes/sha3";

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.startsWith("0x") ? hex.slice(2) : hex;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToHex(bytes: Uint8Array): string {
  return "0x" + Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function ethMessageHash(msg: string): Uint8Array {
  const prefix = `\x19Ethereum Signed Message:\n${msg.length}`;
  const data = new TextEncoder().encode(prefix + msg);
  return keccak_256(data);
}

function addressFromPubKey(pub: Uint8Array): string {
  const hash = keccak_256(pub.slice(1));
  return bytesToHex(hash.slice(-20));
}

export function verifyWalletSignature(
  walletAddress: string,
  message: string,
  signature: string,
): boolean {
  try {
    const sig = hexToBytes(signature);
    if (sig.length !== 65) return false;
    const r = sig.slice(0, 32);
    const s = sig.slice(32, 64);
    let v = sig[64];
    if (v >= 27) v -= 27;
    if (v !== 0 && v !== 1) return false;

    const hash = ethMessageHash(message);
    const sigObj = secp256k1.Signature.fromCompact(
      new Uint8Array([...r, ...s]),
    ).addRecoveryBit(v);
    const recovered = sigObj.recoverPublicKey(hash).toRawBytes(false);
    const recoveredAddr = addressFromPubKey(recovered).toLowerCase();
    return recoveredAddr === walletAddress.toLowerCase();
  } catch {
    return false;
  }
}

import { createHmac } from "crypto";

export default function signature(secret, params) {
  return createHmac("sha256", secret).update(params).digest("hex");
}

import { getUploadAuthParams } from "@imagekit/next/server";

export function signature() {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY as string;
  const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_KEY as string;

  const { token, expire, signature } = getUploadAuthParams({
    privateKey,
    publicKey,
  });

  return { token, expire, signature, publicKey };
}

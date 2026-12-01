"use server";

import { ImageKit } from "@imagekit/nodejs";

export async function deleteImage(imageID: string) {
  const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  });

  await client.files.delete(imageID!);
}

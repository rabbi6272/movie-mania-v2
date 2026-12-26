import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/utils/firebaseConfig";

const AVATAR_SIZE = 256;

// Crop to a centred square and shrink, so the photo fits in a Firestore document
async function toAvatarDataURL(file: File) {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error("Could not read that image. Please try a JPG or PNG.");
  });
  const side = Math.min(image.width, image.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = AVATAR_SIZE;
  const context = canvas.getContext("2d");
  // JPEG has no transparency: without this, clear areas turn black
  context.fillStyle = "white";
  context.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);
  context.drawImage(
    image,
    (image.width - side) / 2,
    (image.height - side) / 2,
    side,
    side,
    0,
    0,
    AVATAR_SIZE,
    AVATAR_SIZE,
  );
  image.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}

// Get the user's uploaded avatar, or null if they have none
export async function getAvatar(userID: string): Promise<string | null> {
  const snapshot = await getDoc(doc(db, "profiles", userID));
  return snapshot.data()?.avatar ?? null;
}

// Upload or replace the user's avatar
export async function saveAvatar(userID: string, file: File) {
  const avatar = await toAvatarDataURL(file);
  try {
    await setDoc(doc(db, "profiles", userID), { avatar });
  } catch (error) {
    console.error(error);
    throw new Error("Could not save your photo. Please try again.");
  }
  return avatar;
}

// Remove the user's uploaded avatar
export async function deleteAvatar(userID: string) {
  try {
    await deleteDoc(doc(db, "profiles", userID));
  } catch (error) {
    console.error(error);
    throw new Error("Could not remove your photo. Please try again.");
  }
}

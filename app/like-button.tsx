"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import styles from "./page.module.css";

type Props = {
  captionId: number;
  photoId: number;
  isLoggedIn: boolean;
  initiallyLiked: boolean;
};

export default function LikeButton({
  captionId,
  photoId,
  isLoggedIn,
  initiallyLiked,
}: Props) {
  const [liked, setLiked] = useState(initiallyLiked);
  const [pending, setPending] = useState(false);

  if (!isLoggedIn) {
    return (
      <Link href="/login" className={styles.likeButton}>
        Log in to like
      </Link>
    );
  }

  const toggleLike = async () => {
    setPending(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setPending(false);
      return;
    }

    // A like is for this one caption; the photo is kept for per-photo totals.
    const { error } = liked
      ? await supabase
          .from("likes")
          .delete()
          .eq("user_id", user.id)
          .eq("caption_id", captionId)
      : await supabase.from("likes").insert({
          user_id: user.id,
          photo_id: photoId,
          caption_id: captionId,
        });
    if (!error) setLiked(!liked);

    setPending(false);
  };

  return (
    <button
      onClick={toggleLike}
      disabled={pending}
      className={styles.likeButton}
    >
      {liked ? "♥ Liked" : "♡ Like"}
    </button>
  );
}

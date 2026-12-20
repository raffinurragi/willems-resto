"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Pembungkus <Image> untuk SEMUA foto website.
 * Tambahkan ?slots=1 di URL untuk menampilkan nama file di setiap foto
 * (membantu mencari file mana yang perlu diganti).
 */
export default function Photo({ src, alt, ...props }) {
  const [slots, setSlots] = useState(false);
  useEffect(() => {
    setSlots(new URLSearchParams(window.location.search).get("slots") === "1");
  }, []);

  return (
    <>
      <Image src={src} alt={alt} {...props} />
      {slots && (
        <span className="pointer-events-none absolute bottom-1 left-1 z-30 max-w-[95%] truncate bg-black/80 px-2 py-1 font-mono text-[10px] text-gold">
          {String(src).replace("/images/", "")}
        </span>
      )}
    </>
  );
}

"use client";

import { useEffect } from "react";

/**
 * Komponen ini secara global mencegah scroll wheel mouse mengubah nilai
 * pada semua elemen <input type="number"> di seluruh aplikasi, sehingga
 * ketika pengguna scroll halaman, nilai input tidak akan berubah secara tidak sengaja.
 */
export default function DisableNumberInputScroll() {
  useEffect(() => {
    let cleanupActiveInput: (() => void) | undefined;

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement) || target.type !== "number") {
        return;
      }

      cleanupActiveInput?.();

      const handleWheel = (wheelEvent: WheelEvent) => {
        wheelEvent.preventDefault();
        target.blur();
      };

      const handleBlur = () => {
        target.removeEventListener("wheel", handleWheel);
        target.removeEventListener("blur", handleBlur);
        cleanupActiveInput = undefined;
      };

      target.addEventListener("wheel", handleWheel, { passive: false });
      target.addEventListener("blur", handleBlur);
      cleanupActiveInput = handleBlur;
    };

    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      cleanupActiveInput?.();
    };
  }, []);

  return null;
}

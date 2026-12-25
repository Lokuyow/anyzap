import defaultIcon from "../assets/nostr-icon.svg";
import { h, httpUrl } from "../dom.ts";

export function avatar(size: number): HTMLImageElement {
  const image = h("img", {
    class: "avatar",
    src: defaultIcon,
    alt: "",
    width: size,
    height: size,
    loading: "lazy",
    referrerPolicy: "no-referrer",
  });
  image.addEventListener("error", () => {
    if (image.src !== defaultIcon) image.src = defaultIcon;
  });
  return image;
}

export function setAvatar(image: HTMLImageElement, picture: string | undefined): void {
  image.src = httpUrl(picture) ?? defaultIcon;
}

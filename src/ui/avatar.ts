import defaultPicture from "../assets/person.svg";
import { h, httpUrl } from "../dom.ts";

export function avatar(size: number): HTMLImageElement {
  const image = h("img", {
    class: "avatar",
    src: defaultPicture,
    alt: "",
    width: size,
    height: size,
    loading: "lazy",
    referrerPolicy: "no-referrer",
  });
  image.addEventListener("error", () => {
    if (image.src !== defaultPicture) image.src = defaultPicture;
  });
  return image;
}

export function setAvatar(image: HTMLImageElement, picture: string | undefined): void {
  image.src = httpUrl(picture) ?? defaultPicture;
}

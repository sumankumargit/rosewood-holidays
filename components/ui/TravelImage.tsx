import Image, { type ImageProps } from "next/image";
import blurPlaceholders from "@/data/image-blur.json";

const blurDataByPath = new Map<string, string>(Object.entries(blurPlaceholders));
const unsplashPhotoPattern = /^https:\/\/images\.unsplash\.com\/photo-([0-9]+-[a-zA-Z0-9]+)/;

export default function TravelImage(props: ImageProps) {
  const source = typeof props.src === "string" ? props.src : null;
  const photoMatch = source?.match(unsplashPhotoPattern);
  const resolvedSource = photoMatch
    ? `/images/travel/photo-${photoMatch[1]}.jpg`
    : props.src;
  const resolvedPath = typeof resolvedSource === "string" ? resolvedSource : null;
  const blurDataURL = resolvedPath ? blurDataByPath.get(resolvedPath) : undefined;

  if (resolvedPath?.startsWith("/images/travel/") && !blurDataURL) {
    throw new Error(`Missing blur placeholder for travel image: ${resolvedPath}`);
  }

  if (blurDataURL) {
    return (
      <Image
        {...props}
        alt={props.alt}
        src={resolvedSource}
        placeholder="blur"
        blurDataURL={blurDataURL}
      />
    );
  }

  return <Image {...props} alt={props.alt} src={resolvedSource} />;
}

import website from "@/app/config/website";
import { urlFor } from "@/app/utils/sanity-utils";
import Image, { ImageLoaderProps } from "next/image";
import React, { useState } from "react";
import { SanityImageAsset } from "sanity-codegen";

type Props = {
  asset: SanityImageAsset | any;
  width?: number;
  alt?: string | any;
};

const Figure = ({ asset, width = 1000, alt = website.title }: Props) => {
  console.log(asset);
  const [loaded, setLoaded] = useState<boolean>(false);
  const _onLoad = () => {
    setTimeout(() => {
      setLoaded(true);
    }, 150);
  };
  return (
    <figure
      style={{
        aspectRatio: `${asset?.metadata?.dimensions.width} / ${asset?.metadata?.dimensions.height}`,
        width: "100%",
        height: "auto",
      }}>
      <Image
        src={urlFor(asset, width)}
        loader={({ width: w }: ImageLoaderProps) => urlFor(asset, w)}
        width={asset?.metadata?.dimensions.width || width}
        height={asset?.metadata?.dimensions.height || width}
        alt={alt || ""}
        sizes='100vw'
        className={loaded ? "is-loaded" : "is-loading"}
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: `${asset?.metadata?.dimensions.width} / ${asset?.metadata?.dimensions.height}`,
          // objectFit: "cover",
        }}
        blurDataURL={asset?.metadata?.lqip}
        // placeholder='blur'
        placeholder={asset?.metadata?.lqip}
        onLoad={_onLoad}
      />
    </figure>
  );
};

export default Figure;

import React from "react";
import { Image as AntdImage, type ImageProps as AntdImageProps } from "antd";

export type ImageProps = AntdImageProps;

const Image: React.FC<ImageProps> = (props) => {
  return <AntdImage {...props} />;
};

export default Image;

import React from "react";
import { CloseOutlined } from "@ant-design/icons";
import type { IconBaseProps } from "@ant-design/icons/lib/components/Icon";

export type CloseProps = IconBaseProps;

const Close: React.FC<CloseProps> = (props) => {
  return <CloseOutlined {...props} />;
};

export default Close;

import React from "react";
import { Tag as AntdTag, type TagProps as AntdTagProps } from "antd";
import Close from "./Close";

export type TagProps = AntdTagProps;

const Tag: React.FC<TagProps> = ({ closable, ...props }: TagProps) => {
  return (
    <AntdTag
      {...props}
      className={`${props.className} !flex items-center gap-1 !mr-0`}
    >
      {props.children}
      {closable && (
        <Close
          onClick={(event: React.MouseEvent<HTMLSpanElement>) => {
            event.stopPropagation();
            props.onClose?.(event);
          }}
        />
      )}
    </AntdTag>
  );
};

export default Tag;

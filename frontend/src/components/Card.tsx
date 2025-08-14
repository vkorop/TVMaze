import React from "react";
import { Card as AntdCard, type CardProps as AntdCardProps } from "antd";

export type CardProps = AntdCardProps;

const Card: React.FC<CardProps> & { Meta: typeof AntdCard.Meta } = (
  props: CardProps
) => {
  return <AntdCard {...props} />;
};

Card.Meta = AntdCard.Meta;

export default Card;

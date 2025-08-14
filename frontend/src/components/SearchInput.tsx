import React from "react";
import { Input } from "antd";
import type { SearchProps as AntdSearchProps } from "antd/es/input";

const { Search } = Input;

export type SearchProps = AntdSearchProps;

const SearchInput: React.FC<SearchProps> = (props: SearchProps) => {
  return <Search {...props} />;
};

export default SearchInput;

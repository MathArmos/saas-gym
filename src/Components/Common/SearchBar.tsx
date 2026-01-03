import React from 'react';
import { FiSearch } from 'react-icons/fi';
import { SearchContainer, SearchInput, SearchIcon } from '../../uikit';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  value, 
  onChange, 
  placeholder = 'Procurar...' 
}) => {
  return (
    <SearchContainer>
      <SearchIcon>
        <FiSearch />
      </SearchIcon>
      <SearchInput
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </SearchContainer>
  );
};

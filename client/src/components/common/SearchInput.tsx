import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from './Input';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  onSearch: (value: string) => void;
  debounceMs?: number;
}

export const SearchInput = ({ onSearch, debounceMs = 300, ...props }: SearchInputProps) => {
  const [value, setValue] = useState(props.defaultValue?.toString() || props.value?.toString() || '');

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(value);
    }, debounceMs);

    return () => clearTimeout(handler);
  }, [value, debounceMs, onSearch]);

  return (
    <Input
      icon={<Search className="h-4 w-4" />}
      placeholder="Search..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      {...props}
    />
  );
};

'use client'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { SearchIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

const SearchDemo = () => {
	const router = useRouter();
  return (
                        <InputGroup className="w-64" >
                         <InputGroupInput placeholder="Search..."
                          onKeyDown={(e) => { if (e.key === 'Enter')
                           router.push(`/search?receptionName=${e.currentTarget.value}`); }} />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>

)
}

export default SearchDemo
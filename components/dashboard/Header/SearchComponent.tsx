'use client'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import {  SearchIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const SearchComponent = () => {
	
  
  const router = useRouter();


  return (
    <div className="hidden md:block md:w-full md:max-w-/[500px] ">

                        <InputGroup className=" w-lg" >
                         <InputGroupInput placeholder="Search..."
                          onKeyDown={(e) => { 
                            if (e.key === 'Enter' )
                           {
                             if( e.currentTarget?.value.trim() !== '') 
                           router.push(`/courses/search?query=${e.currentTarget.value}`);
                           else toast.error('Please enter a search query');
                           }
                           }} />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
</div>



)
}

export default SearchComponent
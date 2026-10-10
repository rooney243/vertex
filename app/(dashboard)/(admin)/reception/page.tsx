import Reception from '@/components/dashboard/Admin/Reception/Reception'
import { getReception } from '@/actions/admin/reception/get-reception'

const page = async({ searchParams }: { searchParams: Promise<Record<string, string>> })=>{

  const {type} = await searchParams || "all";
  const {status}= await searchParams || "all"
  const {page}=await searchParams || 1



  
  const reception=await getReception(type , status, Number(page ?? 1));





  
  
  return (
    <>
    <Reception reception={reception} />
    </>
  )
}

export default page
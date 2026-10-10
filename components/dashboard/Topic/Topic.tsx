import ContentTopic from './ContentTopic/ContentTopic'
import SortBar from './SortBar/SortBar';
import { getCategories } from '@/actions/admin/category/get-category';
import { getSubcategoryBySlug } from '@/actions/subCategory/get-sub-category-by-slug';


interface TopicPropsType{
   data:{
    image:string
    id:string
    title:string
    instructor_id:string
    subtitle:string
    instructor:{user:{
      name:string
    }}
  }[]
  subCategorySlug:string
} 
const Topic = async({data ,subCategorySlug}:TopicPropsType) => {


const categories= await getCategories();
const activeSubCategory=await getSubcategoryBySlug(subCategorySlug)

console.log(categories);

console.log(activeSubCategory);

  return (


    
<div className='flex mx-10 gap-5 py-20'>
    
    {/* <FilterTopic 
            activeCategory={activeSubCategory?.activeCategory}
            categories={categories}
            activeSub={subCategorySlug}   
    />  
     */}
    <div className='flex-1'>

          <SortBar />

          <ContentTopic data={data}  />

    </div>

</div>
  )
}

export default Topic

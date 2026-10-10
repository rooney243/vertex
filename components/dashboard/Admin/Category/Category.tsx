import { getCategories } from '@/actions/admin/category/get-category'
import ListCategories from './ListCategories/ListCategories';
import CategoryDialog from './CategoryDialog';

const Category = async() => {
    
    const categories=await getCategories()

    
  return (
    <div className='p-6 flex flex-col gap-5 '>
        <h2 > Manage Categories   </h2>
        <span className='text-sm '>
          You can drag and drop categories to arrange them in the desired order.
        </span>
        <ListCategories initaialCategories={categories} />

        <CategoryDialog  />
    </div>
  )
}

export default Category
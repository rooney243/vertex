import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


interface filterTopicPropsType{
  categories:{
    id:string
    title:string
    subCategories:{
      id:string
      title:string
      slug:string
    }[]
  }[]
  activeSub:string
}

export default function FilterTopic({
  categories,
  activeSub,
}:filterTopicPropsType) {
  return (
    <div className="w-64">
      <h3 className="mb-4 text-sm font-semibold text-gray-600">
        Categories
      </h3>

      <Accordion type="single" collapsible className="w-full">
        {categories.map((cat) => (
          <AccordionItem key={cat.id} value={String(cat.id)}>
            <AccordionTrigger>
              {cat.title}
            </AccordionTrigger>

            <AccordionContent>
              <ul className="space-y-1">
                {cat.subCategories?.map((sub) => (
                  <li key={sub.id}>
                    <Link
                      href={`/topic/${sub.slug}`}
                      className={`block rounded px-2 py-1 text-sm ${
                        activeSub === sub.slug
                          ? "bg-gray-100 font-medium"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      {sub.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
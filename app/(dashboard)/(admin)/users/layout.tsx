
import React from 'react'

const layout = ({
  children
}: {
  children: React.ReactNode;
  
}) => {

  
  return (
           <>
                <main className="flex-1 max-w-full  overflow-x-hidden">
                  
                    {children}
                </main>
           </>
  )
}

export default layout
import React from 'react'

import Header from "@/components/dashboard/Header/Header";
import Footer from "@/components/dashboard/Footer/Footer";

const layout = ({
  children,
}: {
  children: React.ReactNode;
}) =>
{
  return (
   
           <div className="flex flex-col relative min-h-screen w-full max-w-full overflow-hidden">
                
                <Header />
                <main className="flex-1 max-w-full  ">
                  {children}
                </main>

                <Footer />
          
            </div>
        
  );
}
export default layout
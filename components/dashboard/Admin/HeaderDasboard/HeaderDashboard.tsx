import { getSession } from "@/actions/session/get-session";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../../Header/ModeToggle";
import { DropDownMenu } from "../../Header/DropDownMenu";
import ReviewsButton from "./ReviewsButton/ReviewsButton";


export default async function   HeaderDashboard() {

        const session = await  getSession()

    return (
        <header className="flex items-center justify-between px-10 py-2 border-b bg-background/60 backdrop-blur sticky top-0 z-40">			
                        
                <div className="flex items-center gap-5">
                    <Link href="/" className="text-lg font-semibold">MyApp</Link>
                </div>
                        


                    

                    <div className="flex gap-5 items-center">
                                                    <ReviewsButton/> 

                        <ModeToggle />

                        {session?.user ? <DropDownMenu/> : 
                            <Button variant={'outline'} asChild >
                                    <Link href='log-in' >Log In</Link>
                            </Button>
                            }

                    </div>

        </header>
    );
}


"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export function NotificationToggle() {

    
  return (

        <Button variant="outline" size="icon" 
                onClick={()=>{console.log('hello world!');}}
                className="relative">      
          <Bell/>
        </Button>

  );
}

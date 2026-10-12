import { getHero } from '@/actions/admin/settings/homePage/heroSection/get-hero-home-page'
import { getPlatform } from '@/actions/admin/settings/platform/get-platform'
import { getSession } from '@/actions/session/get-session'
import Home from '@/components/dashboard/Home/Home'
import { redirect } from 'next/navigation'
import React from 'react'

const page = async () => {
  const platform = await getPlatform();
  const homePage = await getHero();

  let url: string;

  try {
    const session = await getSession();
    url = session ? "/dashboard" : "/log-in";

    if (platform && homePage && session) {
    return <Home />;
  }  
} catch {
    url = "/register";
  }

  

  redirect(url);
};

export default page;
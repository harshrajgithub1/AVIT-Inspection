'use client'
import { useRef } from "react";

import HeaderBanner from "./components/homepage/HeadBanner"
import Whatwedo from "./components/homepage/WhatWeDo";

import Memberships from "./components/homepage/Memberships";
import BannerFooterTop from "./components/homepage/BannerFooterTop";
import ImpactShopping from "./components/homepage/ImpactShopping";
import Whowe from "./components/homepage/WhoWe";

export default function Home() {
  const membershipRef = useRef(null);

  return (
    <div className="">
      <HeaderBanner />
      <Whatwedo />
<Whowe/>
      {/* <Memberships /> */}
      <div >
        <Memberships />
      </div>
      <ImpactShopping />
      <BannerFooterTop />
    </div>
  );
}

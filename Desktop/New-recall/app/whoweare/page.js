"use client"

import Whoare from "../components/whowearepage/WhoAre/WhoAre"
import OurTechnology from "../components/whowearepage/OurTechnology/OurTechnology"
import ThisBeginning from "../components/whowearepage/TheBeginning/TheBeginning"

export default function Whoweare() {
    return (
        <div className="flex flex-col gap-[50px] xl:gap-[100px] 2xl:gap-[120px] whoweare-page">
            <Whoare />
            <OurTechnology />
            <ThisBeginning />
        </div>
    )
};
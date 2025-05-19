

import RecyclingWas from "../components/recyclingpage/recyclingwas/page";
import HowWork from "../components/recyclingpage/howwork/page";
import Technology from "../components/recyclingpage/technology/page";
import Incredible from "../components/recyclingpage/incredible/page";
import ReadyToMake from "../components/recyclingpage/readytomake/page";

export default function Recycling(){
    return(
        <div className="flex flex-col  gap-[50px] xl:gap-[100px] 2xl:gap-[120px] recycling-page">
            <RecyclingWas/>
            <HowWork/>
            <Technology/>
            <Incredible/>
            <ReadyToMake/>
        </div>
    )
};
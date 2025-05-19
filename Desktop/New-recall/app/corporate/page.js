

import Banner from "../components/corporatepage/banner/page";
import Membership from "../components/corporatepage/membership/page";
import WantToJoin from "../components/corporatepage/wanttojoin/page";
import WhyJoin from "../components/corporatepage/whyjoin/page";

export default function Corporate() {
    return (
        <div className="flex flex-col gap-[50px] xl:gap-[100px] 2xl:gap-[120px] corporate-page">
            <Banner />
            <WhyJoin />
            <Membership />
            <WantToJoin />
        </div>
    )
};
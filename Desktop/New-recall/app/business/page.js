
import RecallBusiness from "../components/businesspage/recallBusiness/page";
import HowItWorks from "../components/businesspage/howitworks/page";
import Membership from "../components/businesspage/membership/page";
import Contact from "../components/businesspage/contactus/page";
import Sustainable from "../components/businesspage/sustainable/page";
import WantToJoin2 from "../components/businesspage/WantToJoin2";

export default function Business() {
    return (
        <div className="flex flex-col gap-6 lg:gap-[120px] text-black business-page">
            <RecallBusiness />
            <HowItWorks />
            <Membership />
            <Contact />
            <Sustainable />
            <WantToJoin2 />
        </div>
    )
}
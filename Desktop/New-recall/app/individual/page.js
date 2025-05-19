
import JoinAsIndividual from "../components/individualpage/joinasindividual/page";
import WhatYouGet from "../components/individualpage/whatyouget/page";
import StayInformed from "../components/individualpage/stayinformed/page";
import SmartBin from "../components/individualpage/smartbin/page";
import ShareImpact from "../components/individualpage/shareimpact/page";
import TakeAction from "../components/individualpage/takeaction/page";

export default function Individual() {
    return (
        <div className="relative individual-page">
            <JoinAsIndividual />
            <WhatYouGet />
            <StayInformed />
            <SmartBin />
            <ShareImpact />
            <TakeAction />
        </div>
    )
}
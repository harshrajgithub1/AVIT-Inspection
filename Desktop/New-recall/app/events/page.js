"use client";

import EventsGallery from "../components/eventspage/eventsgallery/page";
import HeaderSlider from "../components/eventspage/headerslider/HeaderSlider";
import JoinRecall from "../components/eventspage/joinrecall/page";
import UpcomingEvents from "../components/eventspage/upcomingevents/page";

export default function Events() {
    return (
        <div className="events-page">
            <HeaderSlider />
            <div className="mt-20"><UpcomingEvents /></div>
            <div className="mt-[134px]"><JoinRecall /></div>
            <div className="mt-[134px]"><EventsGallery /></div>
        </div>
    )
};
"use client";

import Image from "next/image";
// import LineChartComponent from "../../LineChartComponent";
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { useState, useEffect } from 'react';




export default function YourAnalytics() {


  ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);


  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: 'No. of Cans Recycled',
        data: [],
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
  });

  const [impactData, setImpactData] = useState({
    smartphones_charged: 0,
    carbon_captured_by_trees: 0,
    Co2_emissions_distance_covered: 0,
  });
  const [selectedRange, setSelectedRange] = useState("monthly");




  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = sessionStorage.getItem('access_token');
        if (!token) {
          throw new Error('Authentication token is missing');
        }
  
        const response = await fetch(`https://api.recallearth.ae/api/bins/analytics/?type=${selectedRange}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
  
        const data = await response.json();

        if (response.ok) {
          let labels = [];
          let cansRecycled = [];
  
          // Process data based on the selected range
          if (selectedRange === "monthly") {
            labels = data.data.analytics_data.map((item) => item.day);
            cansRecycled = data.data.analytics_data.map((item) => item.total_cans);
          } else if (selectedRange === "6months") {
            // Aggregate data for the last 6 months
            const lastSixMonthsData = data.data.analytics_data.slice(-6);
            labels = lastSixMonthsData.map((item) => item.day);
            cansRecycled = lastSixMonthsData.map((item) => item.total_cans);
          } else if (selectedRange === "yearly") {
            // Aggregate data for the last 1 year
            const lastYearData = data.data.analytics_data.slice(-12); // 12 months
            labels = lastYearData.map((item) => item.day);
            cansRecycled = lastYearData.map((item) => item.total_cans);
          }
          
  
        // if (response.ok) {
        //   const labels = data.data.analytics_data.map((item) => item.day);
        //   const cansRecycled = data.data.analytics_data.map((item) => item.total_cans);
  
          setChartData({
            labels: labels,
            datasets: [
              {
                label: 'No. of Cans Recycled',
                data: cansRecycled,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.1,
              },
            ],
          });
  
          setImpactData({
            smartphones_charged: data.data.smartphones_charged,
            carbon_captured_by_trees: data.data.carbon_captured_by_trees,
            Co2_emissions_distance_covered: data.data.Co2_emissions_distance_covered,
          });
        } else {
          console.error('Error fetching data:', data.errors?.detail);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    };
  
    fetchData();
  }, [selectedRange]); // 👈 add selectedRange here

  

  const handleRangeChange = (range) => {
    setSelectedRange(range);
    // You can now fetch or filter the data based on selected range
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
  };



  return (
    <div className="flex flex-col gap-6 px-3 lg:px-10 py-6 md:py-10 rounded-[30px] bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] mb-6 lg:mb-0">
      <div className="flex items-center gap-[10px]">
        <Image
          src="/assets/img/Frameyouan.svg"
          alt="Frameyouan"
          width={40}
          height={40}
        />
        <h1 className="font-medium text-[20px] lg:text-[40px] text-black">Your analytics</h1>
      </div>

      <div className="flex justify-center lg:justify-end items-end">
     <div className="border border-[#D9D9D9] rounded-[30px] p-3">
          <button  className={`px-5 py-2 rounded-[19px] font-medium text-[14px] ${selectedRange === "monthly" ? "bg-black text-white" : "text-black"}`}
           onClick={() => handleRangeChange("monthly")}
          >
            Month
          </button>
          <button  className={`px-5 py-2 rounded-[19px] font-medium text-[14px] ${selectedRange === "6months" ? "bg-black text-white" : "text-black"}`}
            onClick={() => handleRangeChange("6months")}
          >
            6 months
          </button>
          <button  className={`px-5 py-2 rounded-[19px] font-medium text-[14px] ${selectedRange === "yearly" ? "bg-black text-white" : "text-black"}`}
           onClick={() => handleRangeChange("yearly")}
          >
            Year
          </button>
        </div> 



      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-11 px-2 py-5">
        <div className="w-full lg:w-1/2 p-3 md:p-6 border border-[#D9D9D9] bg-[#F8F8F8] rounded-[20px] shadow-[0px_4px_2px_0px_rgba(0,0,0,0.1)]">
          <div className="flex gap-2 mb-3">
            <Image
              src="/assets/img/Frameyouan.svg"
              alt="Frameyouan"
              width={22}
              height={22}
            />
            <h2 className="text-black text-[20px] font-medium">
              Your impact
            </h2>
          </div>

          <div className="flex justify-center text-center gap-4 lg:gap-10 px-3 lg:px-5 py-6 lg:py-10 bg-white rounded-[20px] border shadow-[0px_4px_2px_0px_rgba(1,1,1,0.2)]">
            <div className="flex flex-col gap-3 ">
              <Image
                src="/assets/img/3 2.svg"
                alt="32"
                width={21}
                height={40}
                className="m-auto"
              />
              <div className="flex flex-col ">
                <span className="text-[#000000CC] font-normal text-[12px]">
                  Full charges for
                </span>
                <span className="font-normal text-[14px] text-black">
                {impactData.smartphones_charged}
                </span>
                <span className="text-[#000000CC] font-normal text-[12px]">
                  phones
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 ">
              <Image
                src="/assets/img/Planting.svg"
                alt="Planting"
                width={42}
                height={40}
                className="m-auto"
              />
              <div className="flex flex-col ">
                <span className="text-[#000000CC] font-normal text-[12px]">
                Planting
                </span>
                <span className="font-normal text-[14px] text-black">
                {impactData.carbon_captured_by_trees}
                </span>
                <span className="text-[#000000CC] font-normal text-[12px]">
                 tree
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 ">
              <Image
                src="/assets/img/5 1.svg"
                alt="5 1"
                width={44}
                height={40}
                className="m-auto"
              />
              <div className="flex flex-col ">
                <span className="text-[#000000CC] font-normal text-[12px]">
                Driving a car
                </span>
                <span className="font-normal text-[14px] text-black">
                {impactData.Co2_emissions_distance_covered}
                </span>
                <span className="text-[#000000CC] font-normal text-[12px]">
                Kilometer
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 p-6 border border-[#D9D9D9] bg-[#F8F8F8] rounded-[20px] shadow-[0px_4px_2px_0px_rgba(0,0,0,0.1)]">
          <div className="flex gap-2">
            <Image
              src="/assets/img/Frameyouan.svg"
              alt="Frameyouan"
              width={22}
              height={22}
            />
            <h2 className="text-black text-[20px] font-medium">
              Your Deposits
            </h2>
          </div>
          <div className="mt-6">
        {/* <LineChartComponent /> */}

        <Line data={chartData} options={options} />
      </div>
        </div>
      </div>
    </div>
  );
}








{/* <div className="border border-[#D9D9D9] rounded-[30px] p-3">
        <button
          className={`px-5 py-2 rounded-[19px] font-medium text-[14px] bg-black text-white${
            selectedRange === "month" ? "text-white bg-black" : "text-black"
          }`}
          onClick={() => handleRangeChange("month")}
        >
          Month
        </button>
        <button
          className={`px-5 py-2 rounded-[19px] font-medium text-[14px] ${
            selectedRange === "6months" ? "text-white bg-black" : "text-black"
          }`}
          onClick={() => handleRangeChange("6months")}
        >
          6 months
        </button>
        <button
          className={`px-5 py-2 rounded-[19px] font-medium text-[14px] ${
            selectedRange === "year" ? "text-white bg-black" : "text-black"
          }`}
          onClick={() => handleRangeChange("yearly")}
        >
          Year
        </button>
      </div> */}
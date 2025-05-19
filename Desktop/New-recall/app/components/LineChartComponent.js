// // components/LineChartComponent.js
// import { Line } from 'react-chartjs-2';
// import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// // Register the components
// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// const LineChartComponent = () => {
//   const data = {
//     labels: "Date",
//     datasets: [
//       {
//         label: 'Deposits',
//         data: "No.of Cans Recycled", 
//         borderColor: 'rgba(75, 192, 192, 1)',
//         backgroundColor: 'rgba(75, 192, 192, 0.2)',
//         tension: 0.1,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       tooltip: {
//         mode: 'index',
//         intersect: false,
//       },
//     },
//   };

//   return <Line data={data} options={options} />;
// };

// export default LineChartComponent;














// import { Line } from 'react-chartjs-2';
// import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
// import { useState, useEffect } from 'react';
// import Cookies from 'js-cookie';

// // Register the components
// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// const LineChartComponent = () => {
//   const [chartData, setChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: 'No. of Cans Recycled',
//         data: [],
//         borderColor: 'rgba(75, 192, 192, 1)',
//         backgroundColor: 'rgba(75, 192, 192, 0.2)',
//         tension: 0.1,
//       },
//     ],
//   });


//   useEffect(() => {
//     // Fetch API data when component mounts
//     const fetchData = async () => {
//       try {
//         const token = sessionStorage.getItem('access_token');
//         if (!token) {
//           throw new Error('Authentication token is missing');
//         }

//         const response = await fetch('https://api.recallearth.ae/api/bins/analytics/?type=monthly', {
//           method: 'GET',
//           headers: {
//             'Authorization': `Bearer ${token}`, // Send the token in the Authorization header
//             'Content-Type': 'application/json',
//           },
//         });

//         const data = await response.json();

//         if (response.ok) {
//           // Process the analytics data
//           const labels = data.data.analytics_data.map((item) => item.day);
//           const cansRecycled = data.data.analytics_data.map((item) => item.total_cans);

//           // Update chart data
//           setChartData({
//             labels: labels,
//             datasets: [
//               {
//                 label: 'No. of Cans Recycled',
//                 data: cansRecycled,
//                 borderColor: 'rgba(75, 192, 192, 1)',
//                 backgroundColor: 'rgba(75, 192, 192, 0.2)',
//                 tension: 0.1,
//               },
//             ],
//           });
//         } else {
//           console.error('Error fetching data:', data.errors?.detail);
//         }
//       } catch (error) {
//         console.error('Error:', error);
//       }
//     };

//     fetchData();
//   }, []);



//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       tooltip: {
//         mode: 'index',
//         intersect: false,
//       },
//     },
//   };

//   return <Line data={chartData} options={options} />;
// };

// export default LineChartComponent;

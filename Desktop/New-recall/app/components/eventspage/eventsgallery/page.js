






// "use client";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import Image from "next/image";

// const API_ENDPOINT = "https://api.recallearth.ae/api/events/gallery/get_event_gallery/";

// export default function EventsGallery() {
//   const [eventGallery, setEventGallery] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchGallery = async () => {
//       try {
//         const res = await fetch(API_ENDPOINT);
//         const json = await res.json();

//         if (json.status === "success" && json.data) {
//           setEventGallery(json.data);
//         } else {
//           setError("Failed to load gallery.");
//         }
//       } catch (err) {
//         setError("An error occurred while fetching gallery.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGallery();
//   }, []);

//   const sliderSettings = {
//     dots: false,
//     infinite: eventGallery.length > 9, // Infinite if more than 9 images (3 rows of 3)
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 3, // Scroll per row
//     rows: 3, // Display 3 rows
//     autoplay: eventGallery.length > 9,
//     autoplaySpeed: 3000,
//     arrows: false,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 2,
//           rows: 3,
//         },
//       },
//       {
//         breakpoint: 640,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//           rows: 3,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="bg-blue-50">
//       <div className="gallery_slider py-6">
//         <div className="container mx-auto">
//           <h1 className="font-bold text-[40px] text-[#625F5F]">Events Gallery</h1>

//           <div className="slider-section mt-6">
//             {loading ? (
//               <p className="text-center py-10 text-gray-500">Loading gallery...</p>
//             ) : error ? (
//               <p className="text-center py-10 text-red-500">{error}</p>
//             ) : (
//               <Slider {...sliderSettings}>
//                 {eventGallery.map((item, index) => (
//                   <div key={index} className="p-3">
//                     <Image
//                       src={item.image}
//                       alt={`Event ${item.id}`}
//                       width={360}
//                       height={200}
//                       className="w-full h-[200px] md:h-[250px] lg:h-[300px] object-cover rounded-lg mb-[30px]"
//                     />
//                   </div>
//                 ))}
//               </Slider>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// isko  hatake   apna  api likho  < ye wala const API_ENDPOINT = "https://api.recallearth.ae/api/events/gallery/get_event_gallery/";>



// 'use client';
// import React, { useRef, useEffect, useState } from 'react';
// import Image from "next/image";


// const EventsGallery = () => {
//   const [loading, setLoading] = useState(true);
//   const rowRefs = useRef([]);
//   const scrollIntervals = useRef([]);

//   const galleryObject = {
//     images: Array(13).fill('/assets/img/Frame 29.png'),
//   };    





  
//   const splitIntoRows = (images, rows) => {
//     const perRow = Math.ceil(images.length / rows);
//     return Array.from({ length: rows }, (_, i) =>
//       images.slice(i * perRow, (i + 1) * perRow)
//     );
//   };

//   const imageRows = splitIntoRows(galleryObject.images, 3);

//   useEffect(() => {
//     const timer = setTimeout(() => setLoading(false), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const startScroll = (rowIndex, direction = 'right') => {
//     stopScroll(rowIndex); // Clear any existing scroll
//     const row = rowRefs.current[rowIndex];
//     if (row) {
//       scrollIntervals.current[rowIndex] = setInterval(() => {
//         row.scrollLeft += direction === 'left' ? -2 : 2;
//       }, 16); // smoother scroll
//     }
//   };

//   const stopScroll = (rowIndex) => {
//     clearInterval(scrollIntervals.current[rowIndex]);
//   };

//   const handleMouseMove = (e, rowIndex) => {
//     const row = rowRefs.current[rowIndex];
//     if (row) {
//       const bounds = row.getBoundingClientRect();
//       const middle = bounds.left + bounds.width / 2;
//       const direction = e.clientX < middle ? 'right' : 'left';
//       startScroll(rowIndex, direction);
//     }
//   };

//   return (
//     <div className="bg-blue-50 py-6">
//       <div className="container mx-auto px-4">
//         <h1 className="font-bold text-[40px] text-[#625F5F] mb-6">Events Gallery</h1>

//         {loading ? (
//           <p className="text-center py-10 text-gray-500">Loading gallery...</p>
//         ) : (
//           <div className="space-y-8">
//             {imageRows.map((row, rowIndex) => (
//               <div
//                 key={rowIndex}
//                 ref={(el) => (rowRefs.current[rowIndex] = el)}
//                 className="overflow-x-auto "
//                 style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//                 onMouseMove={(e) => handleMouseMove(e, rowIndex)}
//                 onMouseLeave={() => stopScroll(rowIndex)}
//               >
//                 <div className="flex gap-4 w-max">
//                   {row.map((url, index) => (
//                     <Image
//                       key={index}
//                       src={url}
//                       alt={`Event ${index + 1}`}
//                       width={360}
//                       height={200}
//                       className="object-cover rounded-lg"
//                     />
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default EventsGallery;







'use client';
import React, { useRef, useEffect, useState } from 'react';
import Image from "next/image";

const EventsGallery = () => {
  const [loading, setLoading] = useState(true);
  const [images, setImages] = useState([]);
  const rowRefs = useRef([]);
  const scrollIntervals = useRef([]);

  // Split into 3 rows
  const splitIntoRows = (images, rows) => {
    const perRow = Math.ceil(images.length / rows);
    return Array.from({ length: rows }, (_, i) =>
      images.slice(i * perRow, (i + 1) * perRow)
    );
  };

  const imageRows = splitIntoRows(images, 3);


  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const res = await fetch("https://api.recallearth.ae/api/events/gallery/get_event_gallery/");
        const data = await res.json();
        if (data.status === "success") {
          const imageUrls = data.data.map((item) => item.image);
          setImages(imageUrls);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryImages();
  }, []);

  // Auto-scroll rows
  useEffect(() => {
    if (!loading && images.length) {
      imageRows.forEach((_, rowIndex) => {
        const interval = setInterval(() => {
          const row = rowRefs.current[rowIndex];
          if (row) {
            row.scrollLeft += 1;
            if (row.scrollLeft + row.clientWidth >= row.scrollWidth) {
              row.scrollLeft = 0;
            }
          }
        }, 15);
        scrollIntervals.current[rowIndex] = interval;
      });

      return () => {
        scrollIntervals.current.forEach((interval) => clearInterval(interval));
      };
    }
  }, [loading, images]);

  return (
    <div className="bg-blue-50 py-6">
      <div className="container_custom mx-auto px-4">
        <h1 className="font-bold text-[40px] text-[#625F5F] mb-6">Events Gallery</h1>

        {loading ? (
          <p className="text-center py-10 text-gray-500">Loading gallery...</p>
        ) : (
          <div className="space-y-8">
            {imageRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                ref={(el) => (rowRefs.current[rowIndex] = el)}
                className="overflow-x-auto w-full"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex justify-center gap-4 w-[2000px]">
                  {row.map((url, index) => (
                    <div
                      key={index}
                      className="relative w-[360px] h-[200px] rounded-lg overflow-hidden shrink-0"
                    >
                      <Image
                        src={url}
                        alt={`Event ${index + 1}`}
                        fill
                        unoptimized={true}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsGallery;

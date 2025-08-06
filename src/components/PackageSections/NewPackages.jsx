import React, { useEffect, useState, useRef } from 'react';
import { packageSections } from '../../services/api';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';
import Price from "../../Price";

const NewPackages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [total, setTotal] = useState(0);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const fetchNew = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await packageSections.getNew({ page, limit });
        setPackages(res.data || []);
        setTotal(res.total || 0);
      } catch (err) {
        setError('Failed to load new packages.');
      } finally {
        setLoading(false);
      }
    };
    fetchNew();
  }, [page, limit]);

  const totalPages = limit === 0 ? 1 : Math.ceil(total / limit);

  if (loading) return null;
  if (error) return <div className="py-10 text-center text-red-500">{error}</div>;
  if (!packages.length) return <div className="py-10 text-center text-gray-500">No new packages found.</div>;

  return (
    <div className="w-full flex flex-col items-start py-7 mb-6 px-4 sm:px-5 lg:px-24 relative bg-white rounded-xl shadow-lg">
      <div className="flex justify-between items-center w-full mb-6">
        <div>
          <p className="text-md text-[#0E2D33] font-medium mb-1">NEW</p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">New Packages</h2>
        </div>
        <Link 
          to="/packages" 
          className="hidden md:block px-4 py-2 bg-white border border-[#0E2D33] text-[#0E2D33] rounded-md hover:bg-[#0E2D33] hover:text-white transition-colors duration-300"
        >
          View All
        </Link>
      </div>
      <div className="relative w-full max-w-7xl mx-auto">
        <button
          ref={prevRef}
          className="absolute z-10 top-1/2 -left-3 md:left-2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors border border-gray-200"
          aria-label="Previous slide"
        >
          <span className="text-gray-600 text-base">&#8592;</span>
        </button>
        <button
          ref={nextRef}
          className="absolute z-10 top-1/2 -right-3 md:right-2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors border border-gray-200"
          aria-label="Next slide"
        >
          <span className="text-gray-600 text-base">&#8594;</span>
        </button>
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            320: { slidesPerView: 1.1, spaceBetween: 15 },
            480: { slidesPerView: 1.5, spaceBetween: 15 },
            640: { slidesPerView: 2.1, spaceBetween: 20 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: { slidesPerView: 3.1, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="w-full py-4"
        >
          {packages.map((pkg) => (
            <SwiperSlide key={pkg._id}>
              <Link to={`/packages/${pkg.slug}`} className="block group">
                <div className="relative h-[260px] md:h-[320px] rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300">
                  <img
                    src={pkg.images?.cardImage || pkg.images?.gallery?.[0] || 'https://via.placeholder.com/400x300'}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0E2D33] text-white px-3 py-1 text-xs rounded shadow">New</div>
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                    <h3 className="text-lg font-semibold mb-1 line-clamp-1">{pkg.name}</h3>
                    <p className="text-sm text-gray-200 line-clamp-1">{pkg.location}</p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-b-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{pkg.duration}</span>
                    <span className="text-sm text-gray-600">{pkg.category?.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <Price amountINR={pkg.offerPrice} />
                 
                      <span className="text-sm text-gray-500 line-through">
                        <Price amountINR={pkg.originalPrice} />
                      </span>
                 
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Pagination Controls */}
      <div className="flex flex-wrap justify-center items-center gap-2 mt-6">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1 || limit === 0}
          className="px-3 py-1 rounded border bg-white text-[#0E2D33] border-[#0E2D33] disabled:opacity-50"
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            disabled={page === p || limit === 0}
            className={`px-3 py-1 rounded border ${page === p ? 'bg-[#0E2D33] text-white' : 'bg-white text-[#0E2D33] border-[#0E2D33]'} disabled:opacity-50`}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages || limit === 0}
          className="px-3 py-1 rounded border bg-white text-[#0E2D33] border-[#0E2D33] disabled:opacity-50"
        >
          Next
        </button>
        <button
          onClick={() => { setLimit(0); setPage(1); }}
          disabled={limit === 0}
          className="ml-4 px-4 py-1 rounded border bg-[#0E2D33] text-white border-[#0E2D33] disabled:opacity-50"
        >
          Show All
        </button>
        {limit === 0 && (
          <button
            onClick={() => { setLimit(8); setPage(1); }}
            className="ml-2 px-4 py-1 rounded border bg-white text-[#0E2D33] border-[#0E2D33]"
          >
            Paginate
          </button>
        )}
      </div>
       <div className="pt-8 px-3">
                         <Link to="/packages">
                           <button className="px-3 py-1 text-sm bg-[#0E2D33] hidden md:block font-medium rounded-md shadow-lg hover:bg-[#e55600] text-white transition-all duration-300">
                             View All
                           </button>
                         </Link>
                       </div>
    </div>
  );
};

export default NewPackages; 
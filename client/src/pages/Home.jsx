import React from 'react'
import banner3 from '../assets/banner3.png'
import banner4 from '../assets/banner4.jpeg'
import banner5 from '../assets/banner5.png'

import { useSelector } from 'react-redux'
import { valideURLConvert } from '../utils/valideURLConvert'
import { useNavigate } from 'react-router-dom'
import CategoryWiseProductDisplay from '../components/CategoryWiseProductDisplay'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const Home = () => {

  const loadingCategory = useSelector(
    state => state.product.loadingCategory
  )

  const categoryData = useSelector(
    state => state.product.allCategory
  )

  const subCategoryData = useSelector(
    state => state.product.allSubCategory
  )

  const navigate = useNavigate()

  const handleRedirectProductListpage = (id, cat) => {

    const subcategory = subCategoryData.find(sub => {

      const filterData = sub.category.some(c => {
        return c._id === id
      })

      return filterData
    })

    if (!subcategory) return

    const url = `/${valideURLConvert(cat)}-${id}/${valideURLConvert(subcategory.name)}-${subcategory._id}`

    navigate(url)
  }

  return (
    <section className='bg-white'>

      {/* BANNER */}
      <div className='container mx-auto mt-2'>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          className='rounded-lg overflow-hidden shadow-lg'
        >

          

<SwiperSlide>
  <img
    src={banner3}
    alt='banner3'
    className='w-full h-[400px] object-cover'
  />
</SwiperSlide>


          <SwiperSlide>
  <img
    src={banner4}
    alt='banner4'
    className='w-full h-[450px] object-cover'
  />
</SwiperSlide>


          <SwiperSlide>
  <img
    src={banner5}
    alt='banner5'
    className='w-full h-[450px] object-cover'
  />
</SwiperSlide>

        </Swiper>

      </div>

      {/* CATEGORY */}
<div className='container mx-auto px-4 my-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4'>

  {
    loadingCategory ? (

      new Array(12).fill(null).map((c, index) => {
        return (
          <div
            key={index}
            className='bg-white rounded-lg p-3 shadow animate-pulse'
          >
            <div className='bg-gray-200 h-28 rounded-lg'></div>
            <div className='bg-gray-200 h-4 mt-3 rounded'></div>
          </div>
        )
      })

    ) : (

      categoryData.map((cat) => {
        return (
          <div
            key={cat._id + "displayCategory"}
            className='cursor-pointer'
            onClick={() =>
              handleRedirectProductListpage(
                cat._id,
                cat.name
              )
            }
          >

            <div className='bg-white rounded-xl p-2 shadow-sm hover:shadow-lg transition-all duration-300'>

              <img
                src={cat.image}
                alt={cat.name}
                className='w-full h-28 object-cover rounded-lg'
              />

              <p className='text-center text-sm font-medium mt-2 text-gray-700'>
                {cat.name}
              </p>

            </div>

          </div>
        )
      })

    )
  }

</div>

      {/* CATEGORY WISE PRODUCTS */}
      {
        categoryData.map((c) => {
          return (
            <CategoryWiseProductDisplay
              key={c?._id + "CategorywiseProduct"}
              id={c?._id}
              name={c?.name}
            />
          )
        })
      }

    </section>
  )
}

export default Home
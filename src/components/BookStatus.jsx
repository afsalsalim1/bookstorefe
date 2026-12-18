import React, { useEffect, useState } from 'react'
import { DeleteBooks, getUserSellBooks } from '../../services/AllApi'
import { Card } from 'flowbite-react'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const BookStatus = () => {
   const [sell,setSell]=useState([])
      const getSellBook = async()=>{
        try {
          let apiResponse = await getUserSellBooks()
          console.log(apiResponse)
          if (apiResponse.status==200){
                    setSell(apiResponse.data)
        }else{
          toast.error("Something went wrong while fecthing data");
        }}
         catch (error) {
          console.log(error)
          toast.error("Something went wrong while fecthing data");
        }
      }
       useEffect(()=>{
              getSellBook()
          },[])

const onDeleteClick = async(id)=>{
  try {
    let apiResponse = await DeleteBooks(id)
    if(apiResponse.status==200){
      toast.success('book deleted')
      getSellBook()
    }else{
      toast.error(apiResponse.response.data.message)
    }
  } catch (error) {
    console.log(error)
          toast.error("Something went wrong while fecthing data");
    
  }
}

  return (
    <>
      
    {
      sell.map((eachData) => (
        <Card
          
          className="w-full bg-white dark:bg-white shadow-2xl border-0 rounded-xl overflow-hidden hover:shadow-2xl transition-shadow"
        >

          <div className='h-64 w-full flex justify-center items-center bg-gray-50 p-2'>
            <img
              src={eachData.imgURL}
              alt={eachData.title}
              className="h-full w-full object-contain"
            />
          </div>

        
          <div className="text-center p-4 bg-white">

            <h5 className="text-lg font-bold text-gray-900 line-clamp-1">
              {eachData.title}
            </h5>

            <p className="text-sm text-gray-500 mt-1">
              {eachData.author}
            </p>

            <p className="text-sm text-gray-600 mt-3 line-clamp-3 min-h-15">
              {eachData.abstract}
            </p>

            <p className="mt-3 text-lg font-semibold text-blue-900">
              ₹{eachData.discountedPrice || eachData.price}
            </p>
           {
            eachData ?.buyerMail==""? <button onClick={()=>onDeleteClick(eachData._id)} className='bg-red-900 text-amber-50 p-2 rounded-xl'>Delete</button> : <h4 className='font-bold text-xl text-red-900'>Sold</h4>

           }

          </div>
         
        </Card>
      ))
    }

    </>
  )
}

export default BookStatus
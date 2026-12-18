import React, { useEffect, useState } from 'react'
import { getUserBroughtBooks } from '../../services/AllApi'
import { Card } from 'flowbite-react'

const PurchaseHistory = () => {
  const [purchase,setPurchase]=useState([])
    const getUSerBook = async()=>{
      try {
        let apiResponse = await getUserBroughtBooks()
        console.log(apiResponse)
        if (apiResponse.status==200){
                  setPurchase(apiResponse.data)
      }else{
        toast.error("Something went wrong while fecthing data");
      }}
       catch (error) {
        console.log(error)
        toast.error("Something went wrong while fecthing data");
      }
    }
     useEffect(()=>{
            getUSerBook()
        },[])
  return (
    <div>
       <div className="flex mt-6 max-w-5xl mx-auto gap-3 m-5">
      
          {purchase.map((eachItem) => (
            <Card
              key={eachItem.id}
              className="w-70 h-99 mx-auto mt-8 bg-white dark:bg-white shadow-2xl border-0"
            >
      
              <img
                src={eachItem.imgURL}
                alt={eachItem.title}
                className="h-60  w-60 mt-2"
              />
      
              <div className="text-center p-2">
                <h5 className="text-md font-bold text-gray-900 line-clamp-1">
                  {eachItem.title}
                </h5>
      
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                  {eachItem.abstract}
                </p>
      
                <p className="mt-1 mb-2 text-lg font-bold text-blue-800">
                  ₹{eachItem.price}
                </p>
              </div>
      
            </Card>
          ))}
      
        </div>
    </div>
  )
}

export default PurchaseHistory
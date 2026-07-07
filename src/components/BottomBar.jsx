import React from 'react'
import { useState } from 'react';
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack  } from "react-icons/io";



const BottomBar = ({ pageCount , setPageCount }) => {


    return (
        <div className='flex gap-6 justify-center items-center'>
            <button className='p-2 m-2 bg-rose-500 rounded-full active:scale-95 duration-200 transition-all hover:text-rose-500 hover:bg-white' onClick={() => setPageCount((prev) => Math.max(prev - 1, 1))}>
                <IoIosArrowBack />
            </button>
            <span className='text-2xl font-medium text-gray-200'>
                Page {pageCount}
            </span>
            <button className='p-2 m-2 bg-rose-500 rounded-full active:scale-95 duration-200 transition-all hover:text-rose-500 hover:bg-white' onClick={() => setPageCount((prev) => prev + 1)} >
                <IoIosArrowForward />
            </button>
        </div>
    )
}

export default BottomBar
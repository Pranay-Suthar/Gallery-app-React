import React, { useEffect, useState } from 'react'
import ImageCard from './ImageCard'
import axios from 'axios'
import BottomBar from './BottomBar'

const ImagesGrid = () => {

    const [Images, setImages] = useState([])
    const [loading, setLoading] = useState(true);
    const [pageCount, setPageCount] = useState(1);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        getData();
    }, [pageCount])
    

    const getData = async () => {

        const limit = 24

        const API = `https://picsum.photos/v2/list?page=${pageCount}&limit=${limit}`

        try {
        const response = await axios.get(
            API
        );

        setImages(response.data);
            } catch (err) {
        console.error(err);
        } finally {
        setLoading(false);
        }

    }

        if (loading) {
        return (
        <div className="flex justify-center items-center h-screen text-3xl font-semibold">
            Loading...
        </div>
        );
    }

    
    return (
        <div>
            
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 animate-fade"
                    onClick={() => setSelectedImage(null)}
                >
                    <img
                    src={`https://picsum.photos/id/${selectedImage.id}/1200/800`}
                    alt={selectedImage.author}
                    className="max-w-[90%] max-h-[90%] rounded-xl"
                    onClick={(e) => e.stopPropagation()}
                    />
        
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-6 right-6 text-white text-4xl"
                    >
                        ✕
                    </button>
                </div>
                
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 p-6">
                
                {Images.map((image) => (
                        <ImageCard key={image.id} image={image} onOpen={setSelectedImage}/>
                    ))}

            </div>
                    <BottomBar
                        pageCount = {pageCount}
                        setPageCount = {setPageCount}
                        loading = {loading}
                        setLoading = {setLoading}
                        />
            </div>

    )
}

export default ImagesGrid
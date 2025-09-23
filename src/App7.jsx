import { useState } from "react";
import "./index.css";

const IMAGE_URLS = [
    {
        name: "Image 1",
        randNumber: Math.random(),
        breed: "Golden Retriever",
        imageUrl: "https://images.pexels.com/photos/5157752/pexels-photo-5157752.jpeg"
    },
    {
        name: "Image 2",
        randNumber: Math.random(),
        breed: "Labrador Retriever",
        imageUrl: "https://images.pexels.com/photos/4738081/pexels-photo-4738081.jpeg"
    },
    {
        name: "Image 3",
        randNumber: Math.random(),
        breed: "German Shepherd",
        imageUrl: "https://images.pexels.com/photos/28141259/pexels-photo-28141259/free-photo-of-people-sitting-on-a-pier-in-the-ocean.jpeg"
    },
    {
        name: "Image 4",
        randNumber: Math.random(),
        breed: "French Bulldog",
        imageUrl: "https://images.pexels.com/photos/32888315/pexels-photo-32888315/free-photo-of-mont-saint-michel-abbey-spire-against-blue-sky.jpeg"
    }
]

const App7 = () => {

    const [imageIndex, setImageIndex] = useState(0);

    const Button = (props) => {
        const { label, next } = props;
        return (
            <button 
                className="w-8 h-8 rounded-sm bg-purple-600 font-bold text-base text-white hover:bg-purple-400 hover:text-stone-600"
                onClick={() => {
                    if (next) {
                        if (imageIndex < IMAGE_URLS.length - 1) {
                            setImageIndex(imageIndex + 1)
                        }
                    } else {
                        if (imageIndex > 0) {
                            setImageIndex(imageIndex - 1)
                        }
                    }
                }}
            >
                {label}
            </button>
        );
    };

    const ImageCard = (props) => {
        const {imageIndex} = props;
        return (
            <div className="flex flex-col gap-2 border border-stone-400 rounded-md">
                <img className="w-80 h-64 object-cover rounded-t-md" src={imageIndex.imageUrl} alt="" />
                <div className="px-4 py-2">
                    <div className="flex">
                        <div className="mr-3 font-semibold w-18">name</div>
                        <div>{imageIndex.name}</div>
                    </div>
                    <div className="flex">
                        <div className="mr-3 font-semibold w-18">breed</div>
                        <div>{imageIndex.breed}</div>
                    </div>
                    <div className="flex">
                        <div className="mr-3 font-semibold w-18">random</div>
                        <div>{(imageIndex.randNumber * 10).toFixed(0)}</div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center h-screen gap-5">
            {
                (imageIndex > 0) && <Button label={<i className="fa-solid fa-chevron-left"></i>} />
            }
            <ImageCard imageIndex={IMAGE_URLS[imageIndex]} />
            {
                (imageIndex < IMAGE_URLS.length - 1) && <Button label={<i className="fa-solid fa-chevron-right"></i>} next />
            }
        </div>
    );
};

export default App7;

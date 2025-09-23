import { useState } from "react";
import "./index.css";

const IMAGE_URLS = [
    "https://images.pexels.com/photos/5157752/pexels-photo-5157752.jpeg",
    "https://images.pexels.com/photos/4738081/pexels-photo-4738081.jpeg",
    "https://images.pexels.com/photos/28141259/pexels-photo-28141259/free-photo-of-people-sitting-on-a-pier-in-the-ocean.jpeg",
    "https://images.pexels.com/photos/32888315/pexels-photo-32888315/free-photo-of-mont-saint-michel-abbey-spire-against-blue-sky.jpeg"
]

const App6 = () => {

    const [imageIndex, setImageIndex] = useState(0);

    const Button = (props) => {
        const { label, next } = props;
        return (
            <button 
                className="w-8 h-8 rounded-full bg-blue-200 font-bold text-base"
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

    return (
        <div className="flex items-center justify-center h-screen gap-3">
            <Button label={<i className="fa-solid fa-chevron-left"></i>}/>
            <div className="flex flex-col items-center justify-center gap-3">
                <p className="text-2xl font-semibold text-stone-700">Image {imageIndex + 1}</p>
                <img className="w-[400px] h-[400px] object-cover rounded-xl" src={IMAGE_URLS[imageIndex]} alt="" />
            </div>
            <Button label={<i className="fa-solid fa-chevron-right"></i>} next />
        </div>
    );
};

export default App6;

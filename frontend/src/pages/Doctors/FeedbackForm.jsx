import { useState } from 'react';
import { AiFillStar } from 'react-icons/ai';
import { useParams } from 'react-router-dom';
import { BASE_URL, token } from '../../config';
import {toast} from 'react-toastify'
import HashLoader from 'react-spinners/HashLoader';

const FeedbackForm = () => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [reviewText, setReviewText] = useState("")
    const [loading,setLoading] = useState(false)

    const {id} = useParams()

    // const handleSubmitReview = async e => {
    //     e.preventDefault()
    //     setLoading(true)

    //     try {
    //         if(!rating || !setReviewText){
    //             setLoading(false)
    //            return  toast.error('Rating & Review Fields are required')
    //         }
    //         const res = await fetch(`${BASE_URL}/doctors/${id}/reviews`,{
    //             method:'post',
    //             headers:{
    //                 'Content-Type':'application/json',
    //                 Authorization:`Bearer ${token}`
    //             },
    //             // body: JSON.stringify({rating, setReviewText})
    //             body: JSON.stringify({ rating, review })

    //             })
    //             const result = await res.json()

    //             if(!res.ok){
    //                 throw new Error(result.message)
                    
    //             }
    //             setLoading(false)
    //                 toast.success(result.message)

    //             } catch (err) {
    //         setLoading(false)
    //         toast.success(err.message)
    //     }
    // }

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        setLoading(true);
    
        try {
            if (!rating || !reviewText) {
                setLoading(false);
                return toast.error('Rating and Review fields are required');
            }
    
            const res = await fetch(`${BASE_URL}/doctors/${id}/reviews`, {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ rating, reviewText })
            });
    
            if (!res.ok) {
                throw new Error('Failed to submit review');
            }
    
            const result = await res.json();
            toast.success(result.message);

            // Reset loading state after successful submission
        setLoading(false);
        } catch (err) {
            setLoading(false);
            toast.error(err.message || 'An error occurred');
        }
    };
    


    return (
        <form action="">
            <div>
                <h3 className='text-headingColor-[16px] leading-6 font-semiBold mb-4'>How would you rate the overall experience?*</h3>
                <div>
                    {[...Array(5).keys()].map((_, index) => {
                        const ratingValue = index + 1;
                        return (
                            <button
                                key={index}
                                type='button'
                                className={`${ratingValue <= (hover || rating) ? 'text-yellowColor' : 'text-gray-400'} bg-transparent border-none outline-none text-[22px] cursor-pointer`}
                                onClick={() => setRating(ratingValue)}
                                onMouseEnter={() => setHover(ratingValue)} // Corrected spelling of onMouseEnter
                                onMouseLeave={() => setHover(0)} // Set hover to 0 when mouse leaves
                                onDoubleClick={() => {
                                    setHover(0);
                                    setRating(0);
                                }}
                            >
                                <span>
                                    <AiFillStar />
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>


            <div className='mt-[30px]'>
                <h3 className='text-headingColor-[16px] leading-6 font-semiBold mb-4'>Share your feedback or suggestions</h3>
                <textarea
                    className='border border-solid border-[#0066ff34] focus:outline ooutline-primaryColor w-full px-4 py-3 rounded-md '
                    rows="10"
                    placeholder="Write your Message"
                    // Use the value prop to set the content of the textarea
                    onChange={e => setReviewText(e.target.value)}
                ></textarea>

            </div>
            <button type="submit" onClick={handleSubmitReview} className='btn'>
               { loading ? <HashLoader size={25} color="#fff" /> : 'Submit Feedback'}
            </button>
        </form>
    );
};

export default FeedbackForm;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "@/API/api";
import "./CoursePage.css";

interface Content {
    id: number;
    title: string;
    videoUrl: string;
}

export default function CoursePage() {

    const { id } = useParams();

    const [contents, setContents] = useState<Content[]>([]);
    const [selectedVideo, setSelectedVideo] = useState<Content | null>(null);
    const [message, setMessage] = useState("");
    async function getCourseContent() {
        try {

            const response = await api.post(
                `/user/course/content/${id}`
            );


            if(response.data.success){

                setContents(response.data.contents);

                setSelectedVideo(response.data.contents[0]);

            }
            else{

                setMessage(response.data.message);

            }


        } catch(error){

            console.log(error);
            setMessage("Unable to load course content");

        }
    }



    useEffect(()=>{

        getCourseContent();

    },[]);



    return (

        <div className="course-page">


            {message && 
                <h2 className="message">
                    {message}
                </h2>
            }



            <div className="video-section">


                {
                    selectedVideo && (

                        <>
                        <video
                            className="main-video"
                            controls
                            src={selectedVideo.videoUrl}
                        />

                        <h2>
                            {selectedVideo.title}
                        </h2>

                        </>

                    )
                }


            </div>




            <div className="playlist">


                <h2>
                    Course Content
                </h2>


                {
                    contents.map((item)=>(

                        <div
                            key={item.id}
                            className={
                                selectedVideo?.id === item.id
                                ?
                                "playlist-item active"
                                :
                                "playlist-item"
                            }

                            onClick={()=>setSelectedVideo(item)}
                        >

                            <p>
                                {item.title}
                            </p>

                        </div>

                    ))
                }


            </div>


        </div>

    );
}
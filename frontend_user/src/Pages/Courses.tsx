import React, { useEffect, useState } from "react";
import api from "@/API/api";
import "./Courses.css";
import './spinning_loader.css'
import { useNavigate } from 'react-router-dom';
interface Course {
    id: number;
    title: string;
    description: string;
    thumbnail: string;
}

export default function Courses() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate()
    async function getCourses() {
        setLoading(true);

        try {
            const response = await api.get("/user/courses");

            if (response.data.success) {
                setCourses(response.data.message);
            } else {
                setMessage(response.data.message);
            }

        } catch (error) {
            console.log(error);
            setMessage("Unable to load courses");

        } finally {
            setLoading(false);
        }
    }
    async function handleViewCourse(id: number) {
        navigate(`/coursecontent/${id}`)
    }
    async function handleEnroll(id: number) {
        setLoading(true);
        try {
            const data = {
                courseid: id.toString()
            };
            const response = await api.post("/user/enroll", data)

            if (response.data.success) {
                setMessage(response.data.message);
            } else {
                setMessage(response.data.message);
            }
        } catch (error) {
            console.log(error);
            setMessage("Unable to enroll for this course");
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getCourses();
    }, []);

    if (loading) {
        return <h2 className="loading">Loading courses...</h2>;
    }

    return (
        <div className="courses-page">

            <h1 className="courses-title">
                Available Courses
            </h1>

            {message && <p className="message">{message}</p>}

            <div className="course-container">

                {
                    courses.map((course) => (

                        <div
                            key={course.id}
                            className="course-card"
                        >

                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="course-image"
                            />

                            <div className="course-content">

                                <h2>
                                    {course.title}
                                </h2>

                                <p>
                                    {course.description}
                                </p>


                                <div className="course-buttons">
                                    {loading ? (
                                        <div className="loader-container">
                                            <div className="loader"></div>
                                        </div>
                                    ) : <button onClick={() => handleEnroll(course.id)} className="enroll-btn" disabled={loading}>
                                        {loading ? "Checkng Access..." : "Enroll"}
                                    </button>}


                                    <button className="view-btn" onClick={() => handleViewCourse(course.id)}>
                                        View Course
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>
    );
}
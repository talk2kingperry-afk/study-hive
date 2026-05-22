"use client"
import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaRegPaperPlane } from "react-icons/fa";
import { FiLoader } from "react-icons/fi";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaRegThumbsUp } from "react-icons/fa";

//import { collection, addDoc } from "firebase/firestore";
//import { db } from '@/config/firebase';
const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
};

export default function UploadClient({ session }) {
    const [processing, setProcessing] = useState(false)
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const iv = {
        tip: "",
        desc: "",
        sub: ""
    };

    const valSchema = Yup.object({
        tip: Yup.string().required("Study tip is required"),
        desc: Yup.string().required("Provide a valid description"),
        sub: Yup.string().required("Select a valid subject")
    });

    // Reuseable Input Styles
    const inputStyle = "w-full px-4 py-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 border-gray-300 bg-white text-gray-800";

    return (
        <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <header className="mb-8 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Upload Study Tip</h2>
                    <p className="text-gray-500 mt-2">Share your knowledge with the community</p>
                </header>

                <Formik
                    initialValues={iv}
                    validationSchema={valSchema}
                    onSubmit={async (values, { resetForm }) => {
                        setProcessing(true);
                        try {
                            const dbObject = {
                                ...values,
                                author: session?.user?.name || "Anonymous",
                                authorImg: session?.user?.image || "",
                                refId: session?.user?.id || "",
                                timestamp: new Date().toLocaleDateString()
                            };

                            // Simulated API Call
                            console.log("Submitting:", dbObject);
                            await new Promise(resolve => setTimeout(resolve, 1500)); 
                            
                            resetForm();
                            alert("Tip uploaded successfully!");
                        } catch (error) {
                            console.error("An error occurred", error);
                            alert("Something went wrong");
                        } finally {
                            setProcessing(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="space-y-6">
                            {/* Study Tip Title */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700">Study Tip Title</label>
                                <Field
                                    name="tip"
                                    placeholder="e.g. Active Recall Technique"
                                    className={inputStyle}
                                />
                                <ErrorMessage component="p" className="text-red-500 text-xs mt-1 font-medium" name='tip' />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700">Description</label>
                                <Field
                                    name="desc"
                                    as="textarea"
                                    rows="4"
                                    placeholder="Explain how this tip works..."
                                    className={`${inputStyle} resize-none`}
                                />
                                <ErrorMessage component="p" className="text-red-500 text-xs mt-1 font-medium" name='desc' />
                            </div>

                            {/* Subject Dropdown */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700">Subject Category</label>
                                <Field
                                    name="sub"
                                    as="select"
                                    className={inputStyle}
                                >
                                    <option value="">Select a subject</option>
                                    <option value="english-language">English-Language</option>
                                    <option value="mathematics">Mathematics</option>
                                    <option value="physics">Physics</option>
                                    <option value="chemistry">Chemistry</option>
                                    <option value="biology">Biology</option>
                                    <option value="economics">Economics</option>
                                    <option value="civic-education">Civic-Education</option>
                                    <option value="other">Other</option>
                                </Field>
                                <ErrorMessage component="p" className="text-red-500 text-xs mt-1 font-medium" name='sub' />
                            </div>

                                {/* Submit Button */}
                                <button
                                    disabled={processing}
                                    type="submit"
                                    className="w-full md:w-max md:self-end flex items-center justify-center gap-3 py-4 px-10 rounded-full text-white font-black text-lg transition-transform active:scale-95 shadow-lg"
                                    style={{ backgroundColor: Theme.primaryGreen }}
                                >
                                    {
                                        processing ? <FiLoader className='text-2xl animate-spin' /> :
                                            <span className='flex items-center gap-2'>
                                                Post Tip <FaRegPaperPlane className="text-sm" />
                                            </span>
                                    }
                                </button>
                        </Form>
                    )}
                </Formik>
            </div>

            {/* confirmation modal */}
            <div>
                {/* <button onClick={handleOpen}>Open modal</button> */}
                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box sx={style}>
                        <Typography id="modal-modal-title" variant="h6" component="h2" className='flex items-center justify-center'>
                            <FaRegThumbsUp className='text-6xl text-green-600' />
                        </Typography>
                        <Typography id="modal-modal-description" sx={{ mt: 2 }} className='text-center'>
                            Study Tip was sucessfully submitted
                        </Typography>
                    </Box>
                </Modal>
            </div>
        </main>
    );
}
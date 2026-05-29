import React from "react";
import { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import Select2Dropdown from "../../components/Select2Dropdown";
import toast from "react-hot-toast";

const SignupSchema = Yup.object().shape({
    firstName: Yup.string()
    .min(2, 'Too short!')
    .max(50, 'Too long!')
    .required('Required'),

    lastName: Yup.string()
    .min(2, 'Too short!')
    .max(50, 'Too long!')
    .required('Required'),

    email: Yup.string()
    .email('Invalid email')
    .required('Required')
});

export default function SignupForm() {
    const [city, setCity] = useState("")
    const [skills, setSkills] = useState([])

    const cityOptions = [
        {
            value: 'Bhavnagar',
            label: 'Bhavnagar'
        },
        {
            value: 'Ahmedabad',
            label: 'Ahmedabad'
        },
        {
            value: 'Surat',
            label: 'Surat'
        },
        {
            value: 'Vadodara',
            label: 'Vadodara'
        },
        {
            value: 'Rajkot',
            label: 'Rajkot'
        },
        {
            value: 'Junagadh',
            label: 'Junagadh'
        },
        {
            value: 'Porbandar',
            label: 'Porbandar'
        }
    ]

    const skillOptions = [
        {
            value: 'React',
            label: 'React'
        },
        {
            value: 'Node',
            label: 'Node'
        },
        {
            value: 'MongoDB',
            label: 'MongoDB'
        },
        {
            value: 'Express',
            label: 'Express'
        }
    ]

    const handleSubmit = (e) => {
        e.preventDefault()

        console.log(city)
        console.log(skills)

        if(!city){
            toast.error("please select city")
            return
        }
        if(skills.length === 0){
            toast.error("please select skills")
            return
        }

        // alert("form submitted")
        toast.success("form submitted")
    }
    return (
        <div className="mx-40 ">
            <h1 className="text-3xl font-bold mb-6">Signup Form</h1>

            <Formik
                initialValues = {{
                    firstName: '',
                    lastName: '',
                    email: ''
                }}

                validationSchema = {SignupSchema}

                onSubmit = {values => {
                    console.log(values)
                }}>
                    {({errors, touched}) => (
                        <Form>
                            <Field name='firstName' className='border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition border-gray-300 focus:ring-blue-400 focus:border-blue-400 my-2' placeholder = 'firstname'/>

                            {errors.firstName && touched.firstName ? (
                                <div>{errors.firstName}</div>
                            ) : null}

                            <br />

                            <Field name='lastName' className='border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition border-gray-300 focus:ring-blue-400 focus:border-blue-400 my-2' placeholder = 'lastname' />
                            {errors.lastName && touched.lastName ? (
                                <div>{errors.lastName}</div>
                            ) : null}

                            <br />

                            <Field name='email' type='email' className='border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition border-gray-300 focus:ring-blue-400 focus:border-blue-400 my-2' placeholder = 'email' />
                            {errors.email && touched.email ? (
                                <div>{errors.email}</div>
                            ) : null}

                            <br />

                            <button type="submit" className="bg-blue-600 uppercase text-white font-bold rounded-lg px-3 py-2 cursor-pointer my-2">Submit</button>
                        </Form>
                    )}
            </Formik>

            <h1 className="text-3xl font-bold mb-6">Select Dropdown</h1>

            <form onSubmit={handleSubmit}>
                <div className="mb-6">
                    <label className="block mb-2 font-semibold">Select City</label>

                    <Select2Dropdown
                        options={cityOptions}
                        placeholder="Choose city"
                        value = {city}
                        onChange={setCity}
                        />
                </div>

                <div className="mb-6">
                    <label className="block mb-2 font-semibold">Select Skills</label>

                    <Select2Dropdown
                        options={skillOptions}
                        placeholder="Choose skills"
                        multiple= {true}
                        value={skills}
                        onChange={setSkills}
                    />
                </div>

                <button type="submit" className="bg-black text-white px-5 py-2 rounded">Submit</button>

                <div className="mt-8">
                    <h2 className="text-xl font-bold mb-3">Selected Values</h2>

                    <p className="mb-2"><strong>City:</strong> {city}</p>

                    <p>
                        <strong>Skills:</strong>{" "}
                        {skills?.length > 0
                        ? skills.join(", ")
                        : "No Skills Selected"}
                    </p>
                </div>
        
            </form>
        </div>
    )
}
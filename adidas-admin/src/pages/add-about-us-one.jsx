import { useEffect, useState } from 'react';
import Layout from '../../components/layout';
import { useRouter } from 'next/router';
import api from '../../utils/api';

export default function AddAboutUsOne() {
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [heading, setHeading] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState('');

  const router = useRouter();
  const { id } = router.query;

  const validate = () => {
    const errs = {};
    if (!heading.trim()) errs.heading = 'Heading is required.';
    if (!link.trim()) errs.link = 'Link is required.';
    if (!description.trim()) errs.description = 'Description is required.';
    if (!image && !previewImage) {
      errs.image = 'Image is required.';
    }
    return errs;
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/login");
      return;
    }
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const userId = localStorage.getItem("user_id");
      setAdminId(userId);
    }

    if (id) {
      getEditData(id)
    }
  }, [id])

  // const getEditData = async (id) => {
  //   const data = await api.get(`/backend/about_one/${id}`)
  //   console.log(data.data)

  //   setHeading(data.data.data.heading)
  //   setDescription(data.data.data.description)
  //   setLink(data.data.data.link)
  //   setPreviewImage(data.data.data.image)
  // }

  const getEditData = async (id) => {
  try {
    const data = await api.get(`/backend/about_one/${id}`);

    console.log("about data",data.data);

    setHeading(data.data.result.heading);
    setDescription(data.data.result.description);
    setLink(data.data.result.btn_text);
    setPreviewImage(data.data.result.file);

  } catch (error) {
    console.log("GET ERROR:", error.response.data);
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      return
      // proceed with API call
    }

    try{
      const formdata = new FormData();
      formdata.append('file', image);
      formdata.append('heading', heading);
      formdata.append('btn_text', link);
      formdata.append('description', description);
      formdata.append('entry_by', adminId);
      formdata.append('updated_by', adminId);

      if (id) {
        await api.put(`/backend/about_one/${id}`,formdata)
        alert("About Us One Updated Successfully")
        router.push('/about-us-section-one')
      } else {
        const res = await api.post(`/backend/about_one`,formdata)
        console.log("response from about one",res.data)
        alert("About Us One Added Successfully")
        router.push('/about-us-section-one')
      }
    }catch(error){
      console.log(error.response.data)
    }
  };

  return (
    <div className="md:ml-52 mt-15 pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">Add About Us Section One</h1>
        <button
          onClick={() => window.history.back()}
          className="bg-white hover:bg-gray-2 b00 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer"
        >
          BACK
        </button>
      </div>

      {/* Form card */}
      <div className="bg-white rounded-b-lg border border-gray-200 shadow-sm p-5 sm:p-6">

        <p className="text-xs font-extrabold text-gray-600 uppercase tracking-widest mb-5">
          About Us Information
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          {/* Row 1: Name | Image | Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-5">

            {/* Admin Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Heading <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="heading"
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                placeholder="Enter Heading"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.heading ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.heading && <p className="text-xs text-red-500">{errors.heading}</p>}
            </div>

            {/* Admin Image */}
            <div className="flex flex-col gap-1.5">

              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Image <span className="text-red-500">*</span>
              </label>

              <label
                className={`border rounded px-3 py-2 text-sm cursor-pointer outline-none focus:ring-1 transition
                ${errors.image
                  ? 'border-red-400'
                  : 'border-gray-300'
                }`}
              >

                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setImage(e.target.files[0])}
                />

                <span className="text-gray-500">
                  {image?.name || previewImage || "No file chosen"}
                </span>

              </label>

              {errors.image && (
                <p className="text-xs text-red-500">
                  {errors.image}
                </p>
              )}

            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Link <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="link"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="Enter Link"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.link ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.link && <p className="text-xs text-red-500">{errors.link}</p>}
            </div>

            {/* Mobile No */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter Description"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.description ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
            </div>

            
          </div>

          {/* Divider */}
          <hr className="border-gray-200" />

          {/* Submit */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-8 py-2 rounded transition-colors"
            >
              SUBMIT
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

AddAboutUsOne.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}
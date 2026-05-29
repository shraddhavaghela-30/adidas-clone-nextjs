import { useState, useEffect } from 'react';
import api from '../../utils/api';
import Layout from '../../components/layout';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import Select2Dropdown from '../../components/Select2Dropdown';

export default function AddProducts() {

  const router = useRouter();
  // const [errors, setErrors] = useState({});
  // const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState('');
  const [adminId, setAdminId] = useState('');
  // const [category, setCategory] = useState('');
  // const [name, setName] = useState('');
  // const [price, setPrice] = useState('');
  // const [color, setColor] = useState('');
  // const [discount, setDiscount] = useState('');
  // const [description, setDescription] = useState(['']);
  const [categories, setCategories] = useState([]);
  const {id} = router.query;

  const validationSchema = Yup.object({
    category: Yup.string().required('categoty is required'),
    name: Yup.string().required('name is required'),
    price: Yup.number().required('price is required').min(1, 'price must be greater than 0'),
    color: Yup.string().required('color is required'),
    discount: Yup.number().required('discount is required').min(0, 'discount can not be negative'),
    description: Yup.array().of(Yup.string().required('description is required')).min(1, 'atleast one description is required'),
    image: Yup.mixed().test('image-required', 'image is required',
      function (value) {
        if(id && previewImage){
          return true
        }
        return value
      }
    )
  })

  const validate = () => {
    const errs = {};
    if (!category.trim()) errs.category = 'Category name is required.';
    if (!name.trim()) errs.name = 'Product name is required.';
    if (String(price).trim() === '0' || String(price).trim() === '') errs.price = 'Price is required.';
    if (String(color).trim() === '') errs.color = 'Color is required.';
    if (String(discount).trim() === '0' || String(discount).trim() === '') errs.discount = 'Discount is required.';
    if (description.length === 0) errs.description = 'Description is required.';
    if (!image) {
      errs.image = 'Product image is required.';
    }
    return errs;
  };

  const formik = useFormik({
    initialValues: {
      category: '',
      name: '',
      price: '',
      color: '',
      discount: '',
      image: null,
      description: ['']
    },
    validationSchema,
    onSubmit: async(values) => {
        try{
        const formdata = new FormData();
        formdata.append('file', image);
        formdata.append('category_id', values.category);
        formdata.append('name', values.name);
        formdata.append('price', values.price);
        formdata.append('color', values.color);
        formdata.append('discount', values.discount);
        formdata.append('description', JSON.stringify(values.description));
        formdata.append('entry_by', adminId);
        formdata.append('updated_by', adminId);

        if(id){
          await api.put(`/backend/product/${id}`, formdata);
          // alert("Product Updated Successfully");
          toast.success("Product Updated Successfully")
          router.push('/display-products');
        }else{
          const res = await api.post(`/backend/product`, formdata);
          console.log("res.data.data", res.data.data);
          // alert("Product Added Successfully");
          toast.success("Product Added Successfully");
          router.push('/display-products');
        }
      }catch(error){
        console.log(error.response);
        toast.error("Error while adding product");
      }
    }
  })

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userId = localStorage.getItem("user_id");
      setAdminId(userId);
    }
    if(id){
      getEditData(id);
    }
    getCategories();
  }, [id]);

    useEffect(() => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        router.push("/login");
        return;
      }
    }, []);

  const getCategories = async () => {
  try {
    const res = await api.get(`/backend/category`);

    setCategories(res.data.data);

  } catch (error) {
    console.log(error);
  }
};

  const getEditData = async (id)=>{
    const res = await api.get(`/backend/product/${id}`);
    formik.setValues({
      category: res.data.data.category_id?._id || '',
      name: res.data.data.name || '',
      price: res.data.data.price ?? '',
      color: res.data.data.color || '',
      discount: res.data.data.discount ?? '',
      image: res.data.data.image || '',
      description: res.data.data.description || ['']
    })
    setPreviewImage(res.data.data.image || '');
  }
  // const handleSubmit = async(e) => {
  //   e.preventDefault();
  //   setSubmitted(true);
  //   const errs = validate();
  //   setErrors(errs);
  //   if (Object.keys(errs).length === 0) {
  //     // proceed with API call
  //   }

  //   try{

  //     const formdata = new FormData();
  //     formdata.append('file', image);
  //     formdata.append('category_id', category);
  //     formdata.append('name', name);
  //     formdata.append('price', price);
  //     formdata.append('color', color);
  //     formdata.append('discount', discount);
  //     formdata.append('description', JSON.stringify(description));
  //     formdata.append('entry_by', adminId);
  //     formdata.append('updated_by', adminId);

  //     if(id){
  //       await api.put(`/backend/product/${id}`, formdata);
  //       alert("Product Updated Successfully");
  //       router.push('/display-products');
  //     }else{
  //       const res = await api.post(`/backend/product`, formdata);
  //       console.log("res.data.data", res.data.data);
  //       alert("Product Added Successfully");
  //       router.push('/display-products');
  //     }
  //   }catch(error){
  //     console.log(error.response);
  //   }
  // };

  const filteredCategories = categories.filter((category) => Number(category.status === 1))
  console.log("filteredCategories", filteredCategories)

  const handleDescriptionChange = (index, value) => {
    const updateDescriptions = [...formik.values.description]
    updateDescriptions[index] = value
    formik.setFieldValue('description', updateDescriptions)
  }

  const addMoreDescription = () => {
    const updatedDescriptions = [...formik.values.description, ""]
    formik.setFieldValue('description', updatedDescriptions)
  }

  const removeDescription = (index) => {
    const updatedDescriptions = formik.values.description.filter((_  , i) => i !== index)
    formik.setFieldValue('description', updatedDescriptions)
  }
  return (
    <div className="md:ml-52 mt-15 pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">Add Product</h1>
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
          Product Information
        </p>

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-6">

          {/* Row 1: Name | Image | Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            {/* Category name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Category <span className="text-red-500">*</span>
              </label>
              {/* <select
                name="category"
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${formik.touched.category && formik.errors.category ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              >
                <option value="">Select Category</option>

                {filteredCategories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.category_name}
                  </option>
                ))}
              </select> */}
              <Select2Dropdown
                options={filteredCategories.map((cat) => ({
                  value: cat._id,
                  label: cat.category_name
                }))}
                value={formik.values.category}
                onChange={(selectedValue) => formik.setFieldValue('category', selectedValue)}
                placeholder='Select category'
                onBlur={() => formik.setFieldTouched('category', true)}
              />
                {formik.touched.category && formik.errors.category && (<p className="text-xs text-red-500">{formik.errors.category}</p>)}
            </div>
                
            {/* Admin Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter Product Name"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${formik.touched.name && formik.errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {formik.touched.name && formik.errors.name && <p className="text-xs text-red-500">{formik.errors.name}</p>}
            </div>

            {/* Admin Image */}
            <div className="flex flex-col gap-1.5">

              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Product Image
              </label>

              <label
                className={`border rounded px-3 py-2 text-sm cursor-pointer outline-none focus:ring-1 transition
                ${formik.touched.image && formik.errors.image
                  ? 'border-red-400'
                  : 'border-gray-300'
                }`}
              >

                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setImage(file)
                    formik.setFieldValue('image', file)
                  }}
                  onBlur={() => formik.setFieldTouched('image', true)}
                />

                <span className="text-gray-500">
                  {image?.name || previewImage || "No file chosen"}
                </span>

              </label>

              {formik.touched.image && formik.errors.image && (
                <p className="text-xs text-red-500">
                  {formik.errors.image}
                </p>
              )}

            </div>

            {/* Price */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Price <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formik.values.price}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter Price"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${formik.touched.price && formik.errors.price ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {formik.touched.price && formik.errors.price && <p className="text-xs text-red-500">{formik.errors.price}</p>}
            </div>

            {/* color */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Product Color <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="color"
                value={formik.values.color}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter Product Color"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${formik.touched.color && formik.errors.color ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {formik.touched.color && formik.errors.color && <p className="text-xs text-red-500">{formik.errors.color}</p>}
            </div>

            {/* Discount */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Discount <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="discount"
                value={formik.values.discount}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter Discount"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${formik.touched.discount && formik.errors.discount ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {formik.touched.discount && formik.errors.discount && <p className="text-xs text-red-500">{formik.errors.discount}</p>}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Description <span className="text-red-500">*</span>
              </label>
              {formik.values.description.map((desc, index) => (
                <div key={index} className='flex gap-2'>
                  <input
                  type="text"
                  name="description"
                  value={desc}
                  onChange={(e)=>handleDescriptionChange(index,e.target.value)}
                  placeholder={`Enter Description ${index + 1}`}
                  className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${formik.touched.description && formik.errors.description ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                  />

                  {formik.values.description.length > 1 && (
                    <button type="button" onClick={() => removeDescription(index)} className="bg-red-500 text-white px-3 py-0.5 rounded cursor-pointer">X</button>
                  )}
                
                </div>
              ))}
              <button type="button" onClick={addMoreDescription} className="bg-blue-500 text-white px-2 py-0.5 rounded w-fit cursor-pointer">+</button>
              {formik.touched.description && formik.errors.description && <p className="text-xs text-red-500 ">{formik.errors.description}</p>}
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

AddProducts.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}
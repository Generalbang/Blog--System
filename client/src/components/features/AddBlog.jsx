import { useEffect, useState } from "react";
import { GlobalState } from "../../context/Context";
import FormInput from "../ui/FormInput";
import SelectOption from "../ui/SelectOption";
import Button from "../ui/Button";
import axios from "axios";
import { useNavigate } from "react-router";

function AddBlog() {
  const { createBlog, setCreateBlog, fetchBlog, authToken, authorID } =
    GlobalState();
  const navigate = useNavigate();

  const categories = [
    "technology",
    "cryptocurrency",
    "fashion",
    "automobile",
    "politics",
    "food",
    "nature",
    "others",
  ];
  const [selectedCategory, setSelectedCategory] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    console.log(createBlog);
  }, [createBlog]);

  if (!createBlog) return <div>Loading form...</div>;
  const inputChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      const file = files[0];
      setCreateBlog((prev) => ({
        ...prev,
        [name]: file,
      }));
      setPreviewImage(URL.createObjectURL(file));
    } else {
      setCreateBlog((prev) => ({
        ...prev,
        [name]: value,
        category: selectedCategory,
        author: authorID,
      }));
    }
    // setCreateBlog({
    //   ...createBlog,
    //   category: selectedCategory,
    //   [name]: value,
    //   author: authorID,
    // });
    // if (files) setCreateBlog({ ...createBlog, photo: files[0] });
    // // setCreateBlog({ ...createBlog });
    // console.log(authorID);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", createBlog.title);
    formData.append("email", createBlog.category);
    // formData.append("photo", createBlog.thumbnail);
    formData.append("description", createBlog.description);
    formData.append("author", createBlog.author);
    if (createBlog.thumbnail) {
      formData.append("thumbnail", createBlog.thumbnail);
    }

    console.log(authorID);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/blog/",
        createBlog,
        {
          headers: {
            auth_token: authToken,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response);
      const data = response.data.data.docs;
      console.log(data);
      navigate("/");
      fetchBlog();
    } catch (error) {
      console.log(error);
      console.error("Error creating blog:", error);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center  p-8'>
      <div className='sm:w-[95%] md:w-[350px] text-2xl capitalize flex-start'>
        add a new content
      </div>
      <form
        action=''
        method=''
        onSubmit={handleSubmit}
        className='sm:w-[95%] md:w-[350px] bg-gray-200 p-4 grid gap-4 rounded'
      >
        <FormInput
          label={"Title"}
          name={"title"}
          onChange={inputChange}
          value={createBlog.title}
          type={"text"}
        />
        <SelectOption
          label={"category"}
          name={"category"}
          onChange={inputChange}
          value={selectedCategory}
          category={categories}
          setSelectedCategory={setSelectedCategory}
        />
        <FormInput
          label={"Image"}
          onChange={inputChange}
          // value={createBlog.thumbnail}
          name={"thumbnail"}
          type={"file"}
        />
        {previewImage && (
          <div className='w-full mt-2'>
            <img
              src={previewImage}
              alt='Preview'
              className='rounded shadow-md max-h-48 object-cover'
            />
          </div>
        )}

        <FormInput
          label={"Content"}
          onChange={inputChange}
          value={createBlog.description}
          name={"description"}
          type={"textarea"}
        />

        <Button
          name={"Create"}
          color={"black"}
          width={"90%"}
          bgcolor={"white"}
          classes={"hover:bg-gray-300 hover:text-white"}
          handleSubmit={handleSubmit}
        />
      </form>
    </div>
  );
}

export default AddBlog;

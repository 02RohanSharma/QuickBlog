const addblog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(
      req.body.blog
    );
    const imageFile = req.file;

    if (!title || !description || !category || !imageFile) {
      return req.JSON({ success: false, message: "Missing required fields" });
    }
  } catch (error) {
    console.log({ success: false, message: error.message });
  }
};
